package online.webguruji.gurustudy.security

import android.app.Activity
import android.app.ActivityManager
import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.os.Build

enum class StrikeAction {
    NONE,
    STRIKE_1_WARNING,
    STRIKE_2_FINAL_WARNING,
    STRIKE_3_AUTO_SUBMIT
}

data class ExamAuditEvent(
    val eventType: String,
    val detail: String,
    val monotonicTimeMs: Long = System.nanoTime() / 1_000_000L,
    val wallTimeMs: Long = System.currentTimeMillis()
)

/**
 * Vol 2 Module 12 & 13 (Prompts 56–65):
 * Anti-AI-Chatbot Focus Guard, Strike Engine, Clipboard Lockdown,
 * Lock Task (Screen Pinning), Deterministic Seed Shuffle & Monotonic Clock.
 */
class ExamFocusGuard(
    private val maxStrikes: Int = 3
) {
    var strikeCount: Int = 0
        private set

    private var lastLeaveElapsedMs: Long = 0L
    val auditLogs = mutableListOf<ExamAuditEvent>()

    fun recordExamStart(attemptId: String) {
        auditLogs.add(ExamAuditEvent("exam_started", "Attempt=$attemptId"))
    }

    fun onAppLeftOrFocusLost(reason: String = "focus_lost"): StrikeAction {
        if (lastLeaveElapsedMs == 0L) {
            lastLeaveElapsedMs = System.nanoTime() / 1_000_000L
        }
        strikeCount += 1
        auditLogs.add(ExamAuditEvent(reason, "Strike #$strikeCount"))
        return when {
            strikeCount == 1 -> StrikeAction.STRIKE_1_WARNING
            strikeCount == 2 -> StrikeAction.STRIKE_2_FINAL_WARNING
            strikeCount >= maxStrikes -> StrikeAction.STRIKE_3_AUTO_SUBMIT
            else -> StrikeAction.NONE
        }
    }

    fun onAppResumed(): Long {
        val awayMs = if (lastLeaveElapsedMs > 0L) {
            (System.nanoTime() / 1_000_000L) - lastLeaveElapsedMs
        } else 0L
        lastLeaveElapsedMs = 0L
        if (awayMs > 0L) {
            auditLogs.add(ExamAuditEvent("focus_resumed", "Away ${awayMs}ms"))
        }
        return awayMs
    }

    fun isVerifiedFairPlay(): Boolean = strikeCount == 0

    companion object {
        /** Prompt 60: Clear system clipboard so questions cannot be pasted into ChatGPT/Gemini. */
        fun clearClipboard(context: Context) {
            try {
                val cm = context.getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                    cm.clearPrimaryClip()
                } else {
                    cm.setPrimaryClip(ClipData.newPlainText("", ""))
                }
            } catch (_: Exception) {
            }
        }

        /** Prompt 59: Check Lock Task (Screen Pinning) state. */
        fun isLockTaskActive(context: Context): Boolean {
            val am = context.getSystemService(Context.ACTIVITY_SERVICE) as ActivityManager
            return am.lockTaskModeState != ActivityManager.LOCK_TASK_MODE_NONE
        }

        fun tryStartLockTask(activity: Activity) {
            try {
                activity.startLockTask()
            } catch (_: Exception) {
            }
        }

        fun tryStopLockTask(activity: Activity) {
            try {
                activity.stopLockTask()
            } catch (_: Exception) {
            }
        }

        /** Prompt 63: Deterministic Per-Student Question & Option Shuffling. */
        fun <T> deterministicShuffle(items: List<T>, attemptSeed: String): List<T> {
            val seedLong = attemptSeed.hashCode().toLong()
            return items.shuffled(java.util.Random(seedLong))
        }
    }
}
