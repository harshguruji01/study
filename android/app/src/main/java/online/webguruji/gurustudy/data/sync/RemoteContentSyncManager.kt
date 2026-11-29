package online.webguruji.gurustudy.data.sync

import android.content.Context
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONObject
import java.io.BufferedReader
import java.io.InputStreamReader
import java.net.HttpURLConnection
import java.net.URL
import java.security.MessageDigest

data class RemoteManifest(
    val versionCode: Int,
    val syllabusVersion: Int,
    val minRequiredVersion: Int,
    val announcement: String,
    val sha256Checksum: String
)

/**
 * Vol 1 Prompts 05, 42, 44 & Vol 2 Prompt 90:
 * Remote JSON Content CMS + SHA-256 Integrity Verification + Version Gatekeeper.
 */
object RemoteContentSyncManager {

    private const val MANIFEST_URL = "https://study.webguruji.online/data/manifest.json"

    suspend fun fetchRemoteManifest(context: Context): RemoteManifest? = withContext(Dispatchers.IO) {
        try {
            val conn = (URL(MANIFEST_URL).openConnection() as HttpURLConnection).apply {
                requestMethod = "GET"
                connectTimeout = 8000
                readTimeout = 8000
            }
            if (conn.responseCode == HttpURLConnection.HTTP_OK) {
                val body = BufferedReader(InputStreamReader(conn.inputStream, "UTF-8")).use { it.readText() }
                val json = JSONObject(body)
                val manifest = RemoteManifest(
                    versionCode = json.optInt("versionCode", 4),
                    syllabusVersion = json.optInt("syllabusVersion", 1),
                    minRequiredVersion = json.optInt("minRequiredVersion", 1),
                    announcement = json.optString("announcement", ""),
                    sha256Checksum = json.optString("sha256", "")
                )
                context.getSharedPreferences("gurustudy_cms", Context.MODE_PRIVATE)
                    .edit()
                    .putInt("last_syllabus_ver", manifest.syllabusVersion)
                    .putInt("min_required_ver", manifest.minRequiredVersion)
                    .putString("announcement", manifest.announcement)
                    .apply()
                manifest
            } else null
        } catch (_: Exception) {
            null
        }
    }

    fun verifySha256(payload: String, expectedHex: String): Boolean {
        if (expectedHex.isBlank()) return true
        val digest = MessageDigest.getInstance("SHA-256").digest(payload.toByteArray(Charsets.UTF_8))
        val computed = digest.joinToString("") { "%02x".format(it) }
        return computed.equals(expectedHex.trim(), ignoreCase = true)
    }
}
