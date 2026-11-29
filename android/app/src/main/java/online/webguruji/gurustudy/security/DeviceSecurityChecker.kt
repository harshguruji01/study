package online.webguruji.gurustudy.security

import android.content.Context
import android.content.pm.ApplicationInfo
import android.content.pm.PackageManager
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import android.os.Build
import android.os.Debug
import java.io.BufferedReader
import java.io.File
import java.io.FileReader
import java.security.MessageDigest

data class DeviceIntegrityReport(
    val isRooted: Boolean,
    val isEmulator: Boolean,
    val isHooked: Boolean,
    val isDebuggerAttached: Boolean,
    val isVpnOrProxyActive: Boolean,
    val signingCertSha256: String,
    val reasons: List<String>
) {
    val isSafeForRankedExam: Boolean
        get() = !isRooted && !isHooked && !isDebuggerAttached && !isVpnOrProxyActive
}

/**
 * Vol 2 Module 14 & 15 (Prompts 67, 68, 69, 75):
 * Root/Magisk Guard, Emulator/Cloner/Frida/Xposed Blocker,
 * APK Signature Verification, Anti-Debugger & VPN/Proxy Detection.
 */
object DeviceSecurityChecker {

    fun runFullCheck(context: Context): DeviceIntegrityReport {
        val reasons = mutableListOf<String>()

        val rooted = detectRoot(context, reasons)
        val emulator = detectEmulator(reasons)
        val hooked = detectRuntimeHooking(context, reasons)
        val debugged = detectDebugger(context, reasons)
        val vpnProxy = detectVpnOrProxy(context, reasons)
        val sigHash = getSigningCertSha256(context)

        return DeviceIntegrityReport(
            isRooted = rooted,
            isEmulator = emulator,
            isHooked = hooked,
            isDebuggerAttached = debugged,
            isVpnOrProxyActive = vpnProxy,
            signingCertSha256 = sigHash,
            reasons = reasons
        )
    }

    private fun detectRoot(context: Context, reasons: MutableList<String>): Boolean {
        val suPaths = listOf(
            "/system/bin/su", "/system/xbin/su", "/sbin/su",
            "/system/app/Superuser.apk", "/data/local/xbin/su",
            "/data/local/bin/su", "/system/sd/xbin/su"
        )
        if (suPaths.any { File(it).exists() }) {
            reasons.add("Root su binary detected")
            return true
        }
        val tags = Build.TAGS
        if (tags != null && tags.contains("test-keys")) {
            reasons.add("Unsigned test-keys ROM detected")
            return true
        }
        val rootPkgs = listOf("com.topjohnwu.magisk", "eu.chainfire.supersu", "me.weishu.kernelsu")
        val pm = context.packageManager
        for (pkg in rootPkgs) {
            try {
                pm.getPackageInfo(pkg, 0)
                reasons.add("Root manager package detected: $pkg")
                return true
            } catch (_: PackageManager.NameNotFoundException) {
            }
        }
        return false
    }

    private fun detectEmulator(reasons: MutableList<String>): Boolean {
        val isEmu = (Build.FINGERPRINT.startsWith("generic")
            || Build.FINGERPRINT.startsWith("unknown")
            || Build.MODEL.contains("google_sdk")
            || Build.MODEL.contains("Emulator")
            || Build.MODEL.contains("Android SDK built for x86")
            || Build.MANUFACTURER.contains("Genymotion")
            || Build.HARDWARE.contains("goldfish")
            || Build.HARDWARE.contains("ranchu"))
        if (isEmu) reasons.add("Emulator environment detected")
        return isEmu
    }

    private fun detectRuntimeHooking(context: Context, reasons: MutableList<String>): Boolean {
        // Check abnormal cloner data path
        val dataDir = context.filesDir.absolutePath
        if (dataDir.contains("parallel", true) || dataDir.contains("virtual", true) || dataDir.contains("dual", true)) {
            reasons.add("App-cloner sandbox path detected")
            return true
        }
        // Check /proc/self/maps for Frida or Xposed/LSPosed
        try {
            BufferedReader(FileReader("/proc/self/maps")).use { reader ->
                var line: String?
                while (reader.readLine().also { line = it } != null) {
                    val l = line!!.lowercase()
                    if (l.contains("frida") || l.contains("xposed") || l.contains("lsposed") || l.contains("substrate")) {
                        reasons.add("Runtime instrumentation library detected")
                        return true
                    }
                }
            }
        } catch (_: Exception) {
        }
        return false
    }

    private fun detectDebugger(context: Context, reasons: MutableList<String>): Boolean {
        val isDebuggable = (context.applicationInfo.flags and ApplicationInfo.FLAG_DEBUGGABLE) != 0
        if (!isDebuggable && Debug.isDebuggerConnected()) {
            reasons.add("Debugger attached to release build")
            return true
        }
        return false
    }

    private fun detectVpnOrProxy(context: Context, reasons: MutableList<String>): Boolean {
        val proxyHost = System.getProperty("http.proxyHost")
        val proxyPort = System.getProperty("http.proxyPort")
        if (!proxyHost.isNullOrBlank() && !proxyPort.isNullOrBlank()) {
            reasons.add("Active HTTP proxy detected ($proxyHost:$proxyPort)")
            return true
        }
        val cm = context.getSystemService(Context.CONNECTIVITY_SERVICE) as ConnectivityManager
        val activeNetwork = cm.activeNetwork ?: return false
        val caps = cm.getNetworkCapabilities(activeNetwork) ?: return false
        if (caps.hasTransport(NetworkCapabilities.TRANSPORT_VPN)) {
            reasons.add("Active VPN transport detected")
            return true
        }
        return false
    }

    @Suppress("DEPRECATION")
    fun getSigningCertSha256(context: Context): String {
        return try {
            val pkgInfo = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                context.packageManager.getPackageInfo(
                    context.packageName,
                    PackageManager.GET_SIGNING_CERTIFICATES
                )
            } else {
                context.packageManager.getPackageInfo(context.packageName, PackageManager.GET_SIGNATURES)
            }
            val signatures = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                pkgInfo.signingInfo?.apkContentsSigners
            } else {
                pkgInfo.signatures
            }
            val certBytes = signatures?.firstOrNull()?.toByteArray() ?: return ""
            val digest = MessageDigest.getInstance("SHA-256").digest(certBytes)
            digest.joinToString(":") { "%02X".format(it) }
        } catch (_: Exception) {
            ""
        }
    }
}
