package online.webguruji.gurustudy.security

import android.app.Activity
import android.content.Context
import android.hardware.display.DisplayManager
import android.os.Build
import android.view.Display
import android.view.View
import android.view.WindowManager
import androidx.compose.foundation.layout.*
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay
import java.security.MessageDigest
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

/**
 * Vol 2 Module 11 (Prompts 51–55):
 * Global FLAG_SECURE, Android 14/15 Screen Capture & Recording Callbacks,
 * External/Virtual Display Blocker, Dynamic Forensic Watermark & Assist/Circle-to-Search Guard.
 */
object SecureWindowManager {

    /** Prompt 51: Apply FLAG_SECURE to block screenshots, screen recording, recents preview & Circle to Search. */
    fun enforceFlagSecure(activity: Activity, enable: Boolean = true) {
        if (enable) {
            activity.window.setFlags(
                WindowManager.LayoutParams.FLAG_SECURE,
                WindowManager.LayoutParams.FLAG_SECURE
            )
        } else {
            activity.window.clearFlags(WindowManager.LayoutParams.FLAG_SECURE)
        }
    }

    /** Prompt 55: Block Android ContentCaptureService & Assist/Gemini screen scraping on sensitive views. */
    fun hardenRootViewAgainstScreenScraping(rootView: View) {
        rootView.filterTouchesWhenObscured = true
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            rootView.importantForAutofill = View.IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            rootView.importantForContentCapture = View.IMPORTANT_FOR_CONTENT_CAPTURE_NO_EXCLUDE_DESCENDANTS
        }
    }

    /** Prompt 58: Suppress non-system floating overlays on Android 12+ (requires HIDE_OVERLAY_WINDOWS). */
    fun hideNonSystemOverlays(activity: Activity, hide: Boolean) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            try {
                activity.window.setHideOverlayWindows(hide)
            } catch (_: SecurityException) {
                // Gracefully ignore if permission not granted by system/OEM
            }
        }
    }
}

/**
 * Prompt 53: Virtual Display, Chromecast, Miracast & USB Screen-Mirroring Blocker.
 */
class DisplayIntegrityMonitor(
    private val context: Context,
    private val onExternalDisplayChanged: (Boolean) -> Unit
) {
    private val displayManager = context.getSystemService(Context.DISPLAY_SERVICE) as DisplayManager

    private val listener = object : DisplayManager.DisplayListener {
        override fun onDisplayAdded(displayId: Int) = checkDisplays()
        override fun onDisplayRemoved(displayId: Int) = checkDisplays()
        override fun onDisplayChanged(displayId: Int) = checkDisplays()
    }

    fun start() {
        checkDisplays()
        displayManager.registerDisplayListener(listener, null)
    }

    fun stop() {
        try {
            displayManager.unregisterDisplayListener(listener)
        } catch (_: Exception) {
        }
    }

    fun hasExternalOrVirtualDisplay(): Boolean {
        val displays = displayManager.displays
        return displays.any { display ->
            display.displayId != Display.DEFAULT_DISPLAY &&
                (display.flags and Display.FLAG_PRESENTATION != 0 ||
                    display.flags and Display.FLAG_PRIVATE == 0)
        }
    }

    private fun checkDisplays() {
        onExternalDisplayChanged(hasExternalOrVirtualDisplay())
    }
}

/**
 * Prompt 54: Dynamic Forensic Watermarking Overlay (shifts subtly every 30 seconds).
 */
@Composable
fun ForensicWatermarkOverlay(
    studentIdentifier: String,
    modifier: Modifier = Modifier
) {
    var shiftStep by remember { mutableIntStateOf(0) }
    var timeLabel by remember { mutableStateOf(SimpleDateFormat("HH:mm:ss", Locale.US).format(Date())) }

    LaunchedEffect(Unit) {
        while (true) {
            delay(30_000L)
            shiftStep = (shiftStep + 1) % 4
            timeLabel = SimpleDateFormat("HH:mm:ss", Locale.US).format(Date())
        }
    }

    val hashedId = remember(studentIdentifier) {
        val bytes = MessageDigest.getInstance("SHA-256")
            .digest(studentIdentifier.ifBlank { "GURUSTUDY_USER" }.toByteArray())
        bytes.take(4).joinToString("") { "%02X".format(it) }
    }

    val offsetY = (shiftStep * 24).dp
    Box(
        modifier = modifier
            .fillMaxSize()
            .alpha(0.11f)
            .padding(top = offsetY + 40.dp, start = 16.dp, end = 16.dp)
    ) {
        Column(verticalArrangement = Arrangement.spacedBy(90.dp)) {
            repeat(3) {
                Text(
                    text = "GURUSTUDY • ID:$hashedId • $timeLabel",
                    fontSize = 13.sp,
                    color = Color.Gray,
                    modifier = Modifier.graphicsLayer { rotationZ = -18f }
                )
            }
        }
    }
}
