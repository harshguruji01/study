package online.webguruji.gurustudy.update

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.provider.Settings
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.content.FileProvider
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import online.webguruji.gurustudy.ui.theme.EmeraldGreen
import online.webguruji.gurustudy.ui.theme.RoyalBlue
import org.json.JSONObject
import java.io.BufferedReader
import java.io.File
import java.io.FileOutputStream
import java.io.InputStreamReader
import java.net.HttpURLConnection
import java.net.URL
import java.security.MessageDigest

data class AppUpdateInfo(
    val versionCode: Int,
    val versionName: String,
    val apkUrl: String,
    val sha256: String,
    val releaseNotes: String,
    val forceUpdate: Boolean
)

/**
 * Automatic OTA Update Manager:
 * Checks study.webguruji.online/data/manifest.json (with GitHub raw fallback).
 * Downloads new APK and launches Android Package Installer automatically.
 */
object AutoUpdateManager {

    private val MANIFEST_URLS = listOf(
        "https://study.webguruji.online/data/manifest.json",
        "https://raw.githubusercontent.com/harshguruji01/study/main/data/manifest.json"
    )

    fun getCurrentVersionCode(context: Context): Long {
        return try {
            val pInfo = context.packageManager.getPackageInfo(context.packageName, 0)
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) pInfo.longVersionCode else @Suppress("DEPRECATION") pInfo.versionCode.toLong()
        } catch (_: Exception) {
            4L
        }
    }

    suspend fun checkForUpdate(context: Context): AppUpdateInfo? = withContext(Dispatchers.IO) {
        val currentCode = getCurrentVersionCode(context)
        for (baseUrl in MANIFEST_URLS) {
            try {
                val conn = (URL("$baseUrl?t=${System.currentTimeMillis()}").openConnection() as HttpURLConnection).apply {
                    requestMethod = "GET"
                    connectTimeout = 6000
                    readTimeout = 6000
                    useCaches = false
                }
                if (conn.responseCode == HttpURLConnection.HTTP_OK) {
                    val body = BufferedReader(InputStreamReader(conn.inputStream, "UTF-8")).use { it.readText() }
                    val json = JSONObject(body)
                    val remoteCode = json.optInt("versionCode", 0)
                    val apkUrl = json.optString("apkUrl", "")
                    if (remoteCode > currentCode && apkUrl.startsWith("https://")) {
                        return@withContext AppUpdateInfo(
                            versionCode = remoteCode,
                            versionName = json.optString("versionName", "2.2.$remoteCode"),
                            apkUrl = apkUrl,
                            sha256 = json.optString("sha256", ""),
                            releaseNotes = json.optString("announcement", "New features, bug fixes & security updates ready!"),
                            forceUpdate = json.optBoolean("forceUpdate", false)
                        )
                    }
                    return@withContext null
                }
            } catch (_: Exception) {
            }
        }
        null
    }

    suspend fun downloadAndInstallApk(
        context: Context,
        update: AppUpdateInfo,
        onProgress: (Float) -> Unit
    ): Result<Unit> = withContext(Dispatchers.IO) {
        try {
            val updatesDir = File(context.cacheDir, "updates").apply { mkdirs() }
            val apkFile = File(updatesDir, "GuruStudy-update-v${update.versionName}.apk")
            if (apkFile.exists()) apkFile.delete()

            val conn = (URL(update.apkUrl).openConnection() as HttpURLConnection).apply {
                instanceFollowRedirects = true
                connectTimeout = 15000
                readTimeout = 30000
            }
            if (conn.responseCode != HttpURLConnection.HTTP_OK) {
                return@withContext Result.failure(IllegalStateException("Download failed: HTTP ${conn.responseCode}"))
            }

            val totalBytes = conn.contentLength.toLong().coerceAtLeast(1L)
            var downloaded = 0L
            val digest = MessageDigest.getInstance("SHA-256")

            conn.inputStream.use { input ->
                FileOutputStream(apkFile).use { output ->
                    val buffer = ByteArray(8192)
                    var read: Int
                    while (input.read(buffer).also { read = it } != -1) {
                        output.write(buffer, 0, read)
                        digest.update(buffer, 0, read)
                        downloaded += read
                        onProgress((downloaded.toFloat() / totalBytes.toFloat()).coerceIn(0f, 1f))
                    }
                }
            }

            if (update.sha256.isNotBlank()) {
                val actualHex = digest.digest().joinToString("") { "%02x".format(it) }
                if (!actualHex.equals(update.sha256.trim(), ignoreCase = true)) {
                    apkFile.delete()
                    return@withContext Result.failure(SecurityException("APK SHA-256 checksum mismatch"))
                }
            }

            withContext(Dispatchers.Main) {
                launchApkInstaller(context, apkFile)
            }
            Result.success(Unit)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    private fun launchApkInstaller(context: Context, apkFile: File) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !context.packageManager.canRequestPackageInstalls()) {
            val permIntent = Intent(
                Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                Uri.parse("package:${context.packageName}")
            ).apply { addFlags(Intent.FLAG_ACTIVITY_NEW_TASK) }
            context.startActivity(permIntent)
            return
        }

        val uri = FileProvider.getUriForFile(context, "${context.packageName}.fileprovider", apkFile)
        val installIntent = Intent(Intent.ACTION_VIEW).apply {
            setDataAndType(uri, "application/vnd.android.package-archive")
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_GRANT_READ_URI_PERMISSION)
        }
        context.startActivity(installIntent)
    }
    fun restartApplication(context: Context) {
        val launchIntent = context.packageManager.getLaunchIntentForPackage(context.packageName)?.apply {
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TASK)
        }
        if (launchIntent != null) {
            context.startActivity(launchIntent)
        }
    }
}

@Composable
fun AutoUpdatePopupDialog(
    context: Context,
    updateInfo: AppUpdateInfo,
    onDismiss: () -> Unit
) {
    val scope = rememberCoroutineScope()
    var isDownloading by remember { mutableStateOf(false) }
    var installLaunched by remember { mutableStateOf(false) }
    var progress by remember { mutableFloatStateOf(0f) }
    var errorMsg by remember { mutableStateOf<String?>(null) }

    AlertDialog(
        onDismissRequest = { if (!updateInfo.forceUpdate && !isDownloading) onDismiss() },
        shape = RoundedCornerShape(18.dp),
        title = {
            Text(
                text = if (installLaunched) "✅ Update Ready (v${updateInfo.versionName})" else "🚀 New Update Available (v${updateInfo.versionName})",
                fontWeight = FontWeight.Bold,
                fontSize = 16.sp,
                maxLines = 2,
                overflow = TextOverflow.Ellipsis
            )
        },
        text = {
            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                Text(
                    text = if (installLaunched) "Update downloaded & installer launched. Tap 'Use Now' once installation finishes to restart into the new version." else updateInfo.releaseNotes,
                    fontSize = 13.5.sp
                )
                if (isDownloading) {
                    LinearProgressIndicator(
                        progress = { progress },
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(8.dp),
                        color = EmeraldGreen
                    )
                    Text(
                        text = "Downloading update... ${(progress * 100).toInt()}%",
                        fontSize = 12.sp,
                        color = RoyalBlue
                    )
                }
                if (errorMsg != null) {
                    Text(
                        text = errorMsg!!,
                        fontSize = 12.sp,
                        color = Color(0xFFDC2626)
                    )
                }
            }
        },
        confirmButton = {
            if (installLaunched) {
                Button(
                    onClick = {
                        AutoUpdateManager.restartApplication(context)
                    },
                    colors = ButtonDefaults.buttonColors(containerColor = EmeraldGreen)
                ) {
                    Text("Use Now (Restart)", color = Color.White, maxLines = 1)
                }
            } else {
                Button(
                    onClick = {
                        if (!isDownloading) {
                            isDownloading = true
                            errorMsg = null
                            scope.launch {
                                val res = AutoUpdateManager.downloadAndInstallApk(context, updateInfo) { p ->
                                    progress = p
                                }
                                isDownloading = false
                                res.onSuccess {
                                    installLaunched = true
                                }.onFailure { err ->
                                    errorMsg = "Update failed: ${err.localizedMessage ?: "Network error"}"
                                }
                            }
                        }
                    },
                    enabled = !isDownloading,
                    colors = ButtonDefaults.buttonColors(containerColor = EmeraldGreen)
                ) {
                    Text(
                        text = if (isDownloading) "Updating..." else "Update Now",
                        color = Color.White,
                        maxLines = 1
                    )
                }
            }
        },
        dismissButton = {
            if (!updateInfo.forceUpdate && !isDownloading) {
                TextButton(onClick = onDismiss) {
                    Text("Later")
                }
            }
        }
    )
}
