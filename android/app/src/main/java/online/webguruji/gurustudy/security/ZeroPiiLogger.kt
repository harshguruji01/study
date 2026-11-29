package online.webguruji.gurustudy.security

import android.util.Log

/**
 * Vol 2 Prompt 83: Zero-PII Crash & Diagnostic Logger.
 * Strips emails, Indian mobile numbers, Bearer/JWT tokens, and API keys before logging.
 */
object ZeroPiiLogger {

    private val emailRegex = Regex("[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}")
    private val phoneRegex = Regex("\\b[6-9]\\d{9}\\b")
    private val jwtRegex = Regex("eyJ[A-Za-z0-9_-]+\\.[A-Za-z0-9_-]+\\.[A-Za-z0-9_-]+")
    private val apiKeyRegex = Regex("AIza[0-9A-Za-z\\-_]{20,}")

    fun sanitize(raw: String): String {
        return raw
            .replace(emailRegex, "[REDACTED_EMAIL]")
            .replace(phoneRegex, "[REDACTED_PHONE]")
            .replace(jwtRegex, "[REDACTED_JWT]")
            .replace(apiKeyRegex, "[REDACTED_API_KEY]")
    }

    fun d(tag: String, message: String) {
        Log.d(tag, sanitize(message))
    }

    fun w(tag: String, message: String) {
        Log.w(tag, sanitize(message))
    }

    fun e(tag: String, message: String, throwable: Throwable? = null) {
        Log.e(tag, sanitize(message), throwable)
    }
}
