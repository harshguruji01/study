package online.webguruji.gurustudy.security

import android.app.AlarmManager
import android.content.Context
import android.net.ConnectivityManager
import android.os.Build
import android.os.PowerManager

data class GovernanceFlags(
    val aiTutorEnabled: Boolean = true,
    val preferredAiProvider: String = "gemini",
    val leaderboardExamLocked: Boolean = false,
    val maintenanceBanner: String = "",
    val minRequiredVersionCode: Int = 1,
    val moderationState: String = "ACTIVE" // "ACTIVE", "LEADERBOARD_BANNED", "SUSPENDED"
)

data class AlarmHealthStatus(
    val canScheduleExactAlarms: Boolean,
    val isBatteryOptimizationIgnored: Boolean
) {
    val isFullyHealthy: Boolean get() = canScheduleExactAlarms && isBatteryOptimizationIgnored
}

/**
 * Vol 2 Module 18 & 19 (Prompts 86, 87, 88, 92, 95):
 * Remote Config Governance, Force-Update Gatekeeper, Alarm Health Diagnostic & Low-Bandwidth Data Saver.
 */
object RemoteGovernanceManager {

    fun getCachedFlags(context: Context): GovernanceFlags {
        val prefs = context.getSharedPreferences("gurustudy_cms", Context.MODE_PRIVATE)
        return GovernanceFlags(
            aiTutorEnabled = prefs.getBoolean("ai_enabled", true),
            preferredAiProvider = prefs.getString("ai_provider", "gemini") ?: "gemini",
            leaderboardExamLocked = prefs.getBoolean("leaderboard_locked", false),
            maintenanceBanner = prefs.getString("announcement", "") ?: "",
            minRequiredVersionCode = prefs.getInt("min_required_ver", 1),
            moderationState = prefs.getString("moderation_state", "ACTIVE") ?: "ACTIVE"
        )
    }

    fun isUpdateRequired(context: Context, currentVersionCode: Int): Boolean {
        return currentVersionCode < getCachedFlags(context).minRequiredVersionCode
    }

    /** Prompt 92: OEM Battery-Optimization & Doze-Mode Alarm Health Diagnostic. */
    fun checkAlarmHealth(context: Context): AlarmHealthStatus {
        val alarmMgr = context.getSystemService(Context.ALARM_SERVICE) as AlarmManager
        val canExact = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            alarmMgr.canScheduleExactAlarms()
        } else true

        val powerMgr = context.getSystemService(Context.POWER_SERVICE) as PowerManager
        val ignoringBattery = powerMgr.isIgnoringBatteryOptimizations(context.packageName)

        return AlarmHealthStatus(canExact, ignoringBattery)
    }

    /** Prompt 95: Adaptive Low-Bandwidth Mode for Rural & Metered Student Networks. */
    fun isMeteredOrLowBandwidth(context: Context): Boolean {
        val cm = context.getSystemService(Context.CONNECTIVITY_SERVICE) as ConnectivityManager
        return cm.isActiveNetworkMetered
    }
}
