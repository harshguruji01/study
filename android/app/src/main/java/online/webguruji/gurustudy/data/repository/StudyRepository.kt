package online.webguruji.gurustudy.data.repository

import android.content.Context
import com.google.gson.Gson
import com.google.gson.reflect.TypeToken
import online.webguruji.gurustudy.data.local.PreferencesManager
import online.webguruji.gurustudy.data.local.ScheduleDatabaseHelper
import online.webguruji.gurustudy.data.model.BackupPayload
import online.webguruji.gurustudy.data.model.FocusSessionItem
import online.webguruji.gurustudy.data.model.MistakeItem
import online.webguruji.gurustudy.data.model.NcertSubject
import online.webguruji.gurustudy.data.model.PlanStatusInfo
import online.webguruji.gurustudy.data.model.StudyScheduleItem
import online.webguruji.gurustudy.data.model.StudySlotItem
import online.webguruji.gurustudy.data.model.UserProfile
import java.io.InputStreamReader
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

class StudyRepository(private val context: Context) {
    private val dbHelper = ScheduleDatabaseHelper(context)
    private val prefs = PreferencesManager(context)
    private val gson = Gson()

    private var cachedSubjects: List<NcertSubject>? = null

    fun getSubjects(): List<NcertSubject> {
        if (cachedSubjects != null) return cachedSubjects!!
        return try {
            val inputStream = context.assets.open("ncert_class10_data.json")
            val reader = InputStreamReader(inputStream, "UTF-8")
            val type = object : TypeToken<List<NcertSubject>>() {}.type
            val list: List<NcertSubject> = gson.fromJson(reader, type)
            reader.close()
            // Defensive normalization: Guarantee non-null progressStatus on all chapters
            list.forEach { subject ->
                subject.books.forEach { book ->
                    book.chapters.forEach { chapter ->
                        if (chapter.progressStatus.isNullOrBlank()) {
                            chapter.progressStatus = "Not Started"
                        }
                    }
                }
            }
            cachedSubjects = list
            list
        } catch (e: Exception) {
            e.printStackTrace()
            emptyList()
        }
    }

    @Synchronized
    fun initializeRoadmapIfEmpty() {
        val existing = dbHelper.getAllSchedules()
        if (existing.isEmpty() || existing.size < online.webguruji.gurustudy.data.model.MissionConstants.TOTAL_MISSION_DAYS) {
            try {
                val inputStream = try {
                    context.assets.open("default_roadmap_88days.json")
                } catch (e: Exception) {
                    context.assets.open("default_roadmap_93days.json")
                }
                val reader = InputStreamReader(inputStream, "UTF-8")
                val type = object : TypeToken<List<StudyScheduleItem>>() {}.type
                val defaultList: List<StudyScheduleItem> = gson.fromJson(reader, type)
                reader.close()
                dbHelper.insertOrUpdateSchedules(defaultList)
            } catch (e: Exception) {
                e.printStackTrace()
            }
        }
    }

    fun getAllSchedules(): List<StudyScheduleItem> {
        initializeRoadmapIfEmpty()
        return dbHelper.getAllSchedules()
    }

    fun getScheduleForDate(dateStr: String): StudyScheduleItem? {
        initializeRoadmapIfEmpty()
        return dbHelper.getScheduleForDate(dateStr)
    }

    fun getScheduleForDay(dayIndex: Int): StudyScheduleItem? {
        val all = getAllSchedules()
        return all.find { it.dayIndex == dayIndex } ?: all.firstOrNull()
    }

    fun calculateMissionStreak(userStreak: Int? = null): online.webguruji.gurustudy.data.model.MissionStreakInfo {
        val streak = userStreak ?: prefs.getProfile().studyStreak
        return online.webguruji.gurustudy.data.model.MissionEngine.calculateMissionStreak(streak)
    }

    fun getPlanStatus(): PlanStatusInfo {
        val sdf = SimpleDateFormat("yyyy-MM-dd", Locale.US)
        val todayStr = sdf.format(Date())
        val startStr = online.webguruji.gurustudy.data.model.MissionConstants.MISSION_START_DATE
        val endStr = online.webguruji.gurustudy.data.model.MissionConstants.MISSION_END_DATE

        val todayDate = sdf.parse(todayStr) ?: Date()
        val startDate = sdf.parse(startStr) ?: Date()
        val endDate = sdf.parse(endStr) ?: Date()

        return when {
            todayDate.before(startDate) -> {
                val diffMs = startDate.time - todayDate.time
                val diffDays = ((diffMs + 1000 * 60 * 60 * 12) / (1000 * 60 * 60 * 24)).toInt().coerceAtLeast(1)
                val msg = if (diffDays <= 1) "Revision mission starts tomorrow! (20 Nov 2026)" else "Revision mission starts in $diffDays days (20 Nov 2026)"
                PlanStatusInfo(
                    dayIndex = 1,
                    status = "Upcoming",
                    message = msg,
                    phase = 1,
                    phaseName = "Phase 1: Deep NCERT Concepts & Mastery",
                    isPreview = true
                )
            }
            todayDate.after(endDate) -> {
                PlanStatusInfo(
                    dayIndex = 88,
                    status = "Completed",
                    message = "88-Day Revision Plan Finished! Best of luck for CBSE Board Exams 2027!",
                    phase = 3,
                    phaseName = "Phase 3: High-Yield Revision & Pre-Board Mocks",
                    isPreview = false
                )
            }
            else -> {
                val diffDays = ((todayDate.time - startDate.time) / (1000 * 60 * 60 * 24)).toInt()
                val currentDay = (diffDays + 1).coerceIn(1, 88)
                val phase = when {
                    currentDay <= 50 -> 1
                    currentDay <= 75 -> 2
                    else -> 3
                }
                val phaseName = when (phase) {
                    1 -> "Phase 1: Deep NCERT Concepts & Mastery"
                    2 -> "Phase 2: Question Bank & Exemplar Revision"
                    else -> "Phase 3: High-Yield Revision & Pre-Board Mocks"
                }
                PlanStatusInfo(
                    dayIndex = currentDay,
                    status = "Active",
                    message = "Active Revision Day $currentDay of 88",
                    phase = phase,
                    phaseName = phaseName,
                    isPreview = false
                )
            }
        }
    }

    fun getTodaySchedule(): StudyScheduleItem? {
        val planStatus = getPlanStatus()
        val schedule = getScheduleForDay(planStatus.dayIndex)
        return schedule ?: getAllSchedules().firstOrNull()
    }

    fun getBacklogItemsForSunday(sundayDayIndex: Int): List<StudyScheduleItem> {
        val all = getAllSchedules()
        val startDay = (sundayDayIndex - 6).coerceAtLeast(1)
        return all.filter { it.dayIndex in startDay until sundayDayIndex && it.status != "Completed" }
    }

    fun updateScheduleStatus(dayIndex: Int, newStatus: String) {
        dbHelper.updateStatus(dayIndex, newStatus)
        if (newStatus == "Completed") {
            prefs.recordStudySessionCompleted()
        }
    }

    fun updateScheduleTime(dayIndex: Int, time: String, alarmEnabled: Boolean) {
        dbHelper.updateScheduledTimeAndAlarm(dayIndex, time, alarmEnabled)
    }

    fun updateScheduleItem(item: StudyScheduleItem) {
        dbHelper.insertOrUpdateSchedule(item)
    }

    fun getUserProfile(): UserProfile = prefs.getProfile()

    fun saveUserProfile(profile: UserProfile) = prefs.saveProfile(profile)

    fun isOnboarded(): Boolean = prefs.isOnboarded()

    fun isDarkMode(): Boolean = prefs.isDarkMode()
    fun setDarkMode(enabled: Boolean) = prefs.setDarkMode(enabled)

    fun getLanguage(): String = prefs.getLanguage()
    fun setLanguage(lang: String) = prefs.setLanguage(lang)

    fun addMistake(item: MistakeItem) = dbHelper.addMistake(item)

    fun getAllMistakes(): List<MistakeItem> = dbHelper.getAllMistakes()

    fun isFloatingReminderEnabled(): Boolean = prefs.isFloatingReminderEnabled()
    fun setFloatingReminderEnabled(enabled: Boolean) = prefs.setFloatingReminderEnabled(enabled)

    fun isVoiceAnnouncementEnabled(): Boolean = prefs.isVoiceAnnouncementEnabled()
    fun setVoiceAnnouncementEnabled(enabled: Boolean) = prefs.setVoiceAnnouncementEnabled(enabled)

    fun getSlotAlarmTime(slotIndex: Int): String = prefs.getSlotAlarmTime(slotIndex)
    fun setSlotAlarmTime(slotIndex: Int, time: String) = prefs.setSlotAlarmTime(slotIndex, time)

    fun isSlotAlarmEnabled(slotIndex: Int): Boolean = prefs.isSlotAlarmEnabled(slotIndex)
    fun setSlotAlarmEnabled(slotIndex: Int, enabled: Boolean) = prefs.setSlotAlarmEnabled(slotIndex, enabled)

    fun addFocusSession(session: FocusSessionItem) = dbHelper.addFocusSession(session)
    fun getAllFocusSessions(): List<FocusSessionItem> = dbHelper.getAllFocusSessions()
    fun getTotalFocusMinutes(): Int = dbHelper.getTotalFocusMinutes()

    fun getGeminiApiKey(): String = prefs.getGeminiApiKey()
    fun setGeminiApiKey(key: String) = prefs.setGeminiApiKey(key)
    fun hasGeminiApiKey(): Boolean = prefs.hasGeminiApiKey()

    fun isAdaptivePlannerEnabled(): Boolean = prefs.isAdaptivePlannerEnabled()
    fun setAdaptivePlannerEnabled(enabled: Boolean) = prefs.setAdaptivePlannerEnabled(enabled)

    fun exportBackupJson(): String = gson.toJson(dbHelper.exportBackup(getUserProfile()))
    fun importBackupJson(jsonString: String): Boolean {
        return try {
            val payload = gson.fromJson(jsonString, BackupPayload::class.java)
            if (payload != null && (payload.schedules.isNotEmpty() || payload.profile != null)) {
                if (payload.profile != null) saveUserProfile(payload.profile)
                dbHelper.importBackup(payload)
            } else false
        } catch (e: Exception) {
            e.printStackTrace()
            false
        }
    }

    fun getPendingOverdueSlots(): List<Pair<StudyScheduleItem, StudySlotItem>> {
        val planStat = getPlanStatus()
        val overdue = mutableListOf<Pair<StudyScheduleItem, StudySlotItem>>()
        getAllSchedules().filter { it.dayIndex < planStat.dayIndex && it.status != "Completed" }.forEach { day ->
            day.slots.filter { !it.completed }.forEach { slot ->
                overdue.add(Pair(day, slot))
            }
        }
        return overdue
    }

    // Appearance
    fun getThemeMode(): String = prefs.getThemeMode()
    fun setThemeMode(mode: String) = prefs.setThemeMode(mode)
    fun getAccentColor(): String = prefs.getAccentColor()
    fun setAccentColor(color: String) = prefs.setAccentColor(color)
    fun getFontSizeScale(): String = prefs.getFontSizeScale()
    fun setFontSizeScale(scale: String) = prefs.setFontSizeScale(scale)
    fun isReducedMotion(): Boolean = prefs.isReducedMotion()
    fun setReducedMotion(reduced: Boolean) = prefs.setReducedMotion(reduced)
    fun isCompactDensity(): Boolean = prefs.isCompactDensity()
    fun setCompactDensity(compact: Boolean) = prefs.setCompactDensity(compact)

    // Study & Timer
    fun getBreakDuration(): Int = prefs.getBreakDuration()
    fun setBreakDuration(minutes: Int) = prefs.setBreakDuration(minutes)
    fun getWorkDuration(): Int = prefs.getWorkDuration()
    fun setWorkDuration(minutes: Int) = prefs.setWorkDuration(minutes)
    fun isTimerSoundEnabled(): Boolean = prefs.isTimerSoundEnabled()
    fun setTimerSoundEnabled(enabled: Boolean) = prefs.setTimerSoundEnabled(enabled)
    fun isTimerVibrateEnabled(): Boolean = prefs.isTimerVibrateEnabled()
    fun setTimerVibrateEnabled(enabled: Boolean) = prefs.setTimerVibrateEnabled(enabled)
    fun isAutoScheduleSundayEnabled(): Boolean = prefs.isAutoScheduleSundayEnabled()
    fun setAutoScheduleSundayEnabled(enabled: Boolean) = prefs.setAutoScheduleSundayEnabled(enabled)

    // Reader Preferences
    fun getReaderTheme(): String = prefs.getReaderTheme()
    fun setReaderTheme(theme: String) = prefs.setReaderTheme(theme)
    fun getReaderFontSize(): Int = prefs.getReaderFontSize()
    fun setReaderFontSize(size: Int) = prefs.setReaderFontSize(size)
    fun getReaderLineSpacing(): Float = prefs.getReaderLineSpacing()
    fun setReaderLineSpacing(spacing: Float) = prefs.setReaderLineSpacing(spacing)
    fun getLastReadSubject(): String = prefs.getLastReadSubject()
    fun getLastReadChapter(): String = prefs.getLastReadChapter()
    fun setLastRead(subject: String, chapter: String) = prefs.setLastRead(subject, chapter)

    // Dashboard Customization
    fun isDashAlarmsVisible(): Boolean = prefs.isDashAlarmsVisible()
    fun setDashAlarmsVisible(visible: Boolean) = prefs.setDashAlarmsVisible(visible)
    fun isDashWeeklyVisible(): Boolean = prefs.isDashWeeklyVisible()
    fun setDashWeeklyVisible(visible: Boolean) = prefs.setDashWeeklyVisible(visible)
    fun isDashWeakChVisible(): Boolean = prefs.isDashWeakChVisible()
    fun setDashWeakChVisible(visible: Boolean) = prefs.setDashWeakChVisible(visible)
    fun isDashAchieveVisible(): Boolean = prefs.isDashAchieveVisible()
    fun setDashAchieveVisible(visible: Boolean) = prefs.setDashAchieveVisible(visible)
    fun isDashContinueVisible(): Boolean = prefs.isDashContinueVisible()
    fun setDashContinueVisible(visible: Boolean) = prefs.setDashContinueVisible(visible)

    // Daily Alarm Prompt & Sequential Schedule
    fun getLastDailyAlarmPromptDate(): String = prefs.getLastDailyAlarmPromptDate()
    fun setLastDailyAlarmPromptDate(dateStr: String) = prefs.setLastDailyAlarmPromptDate(dateStr)
    fun getDefaultStudyStartTime(): String = prefs.getDefaultStudyStartTime()
    fun setDefaultStudyStartTime(time: String) = prefs.setDefaultStudyStartTime(time)
    fun getInterSubjectBreakMins(): Int = prefs.getInterSubjectBreakMins()
    fun setInterSubjectBreakMins(mins: Int) = prefs.setInterSubjectBreakMins(mins)

    // Vol 1 Prompt 26 & 27: Spaced Repetition (1d, 3d, 7d, 15d) & Mistake Reason Tags
    fun updateMistakeReasonTag(id: String, reasonTag: String) = dbHelper.updateMistakeReasonTag(id, reasonTag)

    fun getDueMistakesForReview(): List<MistakeItem> {
        val now = System.currentTimeMillis()
        return dbHelper.getAllMistakes().filter { !it.isConquered && it.nextReviewAtMillis <= now }
    }

    fun recordMistakeReviewResult(mistake: MistakeItem, answeredCorrectly: Boolean) {
        if (answeredCorrectly) {
            val nextRep = mistake.repetitionCount + 1
            val nextInterval = when (nextRep) {
                1 -> 3
                2 -> 7
                3 -> 15
                else -> 15
            }
            val conquered = nextRep >= 3
            val nextReview = System.currentTimeMillis() + nextInterval * 86_400_000L
            dbHelper.updateMistakeReview(mistake.id, nextRep, nextInterval, nextReview, conquered)
            if (conquered) {
                prefs.addXp(50)
            } else {
                prefs.addXp(15)
            }
        } else {
            // Reset interval to 1 day on miss
            val nextReview = System.currentTimeMillis() + 86_400_000L
            dbHelper.updateMistakeReview(mistake.id, 0, 1, nextReview, false)
        }
    }

    // Vol 1 Prompt 13 & 15: Video Timestamp Notes & Watch Progress
    fun addTimestampNote(note: online.webguruji.gurustudy.data.model.TimestampNote) = dbHelper.addTimestampNote(note)
    fun getTimestampNotesForVideo(videoId: String): List<online.webguruji.gurustudy.data.model.TimestampNote> =
        dbHelper.getTimestampNotesForVideo(videoId)
    fun saveVideoProgress(videoId: String, positionSec: Int, percent: Int) =
        prefs.saveVideoProgress(videoId, positionSec, percent)
    fun getVideoPositionSec(videoId: String): Int = prefs.getVideoPositionSec(videoId)
    fun getVideoWatchPercent(videoId: String): Int = prefs.getVideoWatchPercent(videoId)

    // Vol 1 Prompt 20 & 30: Mock Test Records & Projected Board Score
    fun addMockTestRecord(record: online.webguruji.gurustudy.data.model.MockTestRecord) {
        dbHelper.addMockTestRecord(record)
        val bonusXp = if (record.accuracyPercent >= 80) 100 else 40
        prefs.addXp(bonusXp)
        enqueueSync("mock_result", gson.toJson(record))
    }

    fun getAllMockTestRecords(): List<online.webguruji.gurustudy.data.model.MockTestRecord> =
        dbHelper.getAllMockTestRecords()

    fun calculateProjectedBoardScore(): Int {
        val schedules = getAllSchedules()
        val completedDays = schedules.count { it.status == "Completed" }
        val completionRatio = (completedDays.toFloat() / schedules.size.coerceAtLeast(1)).coerceIn(0f, 1f)

        val mocks = getAllMockTestRecords()
        val mockAvg = if (mocks.isNotEmpty()) {
            mocks.map { (it.scoreObtained / it.totalMarks.coerceAtLeast(1.0)) * 100.0 }.average().toFloat()
        } else {
            65f
        }

        val mistakes = dbHelper.getAllMistakes()
        val conqueredRatio = if (mistakes.isNotEmpty()) {
            mistakes.count { it.isConquered }.toFloat() / mistakes.size
        } else 0.8f

        val projected = (completionRatio * 25f) + (mockAvg * 0.60f) + (conqueredRatio * 15f)
        return projected.toInt().coerceIn(45, 99)
    }

    // Vol 1 Prompt 28: Smart Reschedule overdue slots into upcoming days
    fun smartRescheduleOverdueSlots(): Int {
        val planStat = getPlanStatus()
        val all = getAllSchedules().toMutableList()
        val overdueDays = all.filter { it.dayIndex < planStat.dayIndex && it.status != "Completed" }
        if (overdueDays.isEmpty()) return 0

        val upcomingDays = all.filter { it.dayIndex >= planStat.dayIndex && it.status != "Completed" }
        if (upcomingDays.isEmpty()) return 0

        var movedCount = 0
        val slotsToDistribute = mutableListOf<StudySlotItem>()
        overdueDays.forEach { day ->
            val pending = day.slots.filter { !it.completed }
            slotsToDistribute.addAll(pending)
            if (pending.isNotEmpty()) {
                val updatedOld = day.copy(status = "Rescheduled")
                dbHelper.insertOrUpdateSchedule(updatedOld)
            }
        }

        slotsToDistribute.forEachIndexed { idx, slot ->
            val targetDay = upcomingDays[idx % upcomingDays.size]
            val mergedSlots = targetDay.slots.toMutableList()
            if (mergedSlots.none { it.subject == slot.subject && it.chapter == slot.chapter }) {
                mergedSlots.add(slot.copy(topic = "[Rescheduled] ${slot.topic}"))
                dbHelper.insertOrUpdateSchedule(targetDay.copy(slots = mergedSlots))
                movedCount++
            }
        }
        return movedCount
    }

    // Vol 1 Prompt 36 & 21: XP, Streak Shields & AI Quota
    fun addXp(points: Int): Int = prefs.addXp(points)
    fun getXp(): Int = prefs.getXp()
    fun getStreakShields(): Int = prefs.getStreakShields()
    fun useStreakShield(): Boolean = prefs.useStreakShield()
    fun isPro(): Boolean = prefs.isPro()
    fun setPro(enabled: Boolean) = prefs.setPro(enabled)
    fun getDailyAiUsageCount(): Int = prefs.getDailyAiUsageCount()
    fun incrementDailyAiUsage(): Int = prefs.incrementDailyAiUsage()

    // Vol 1 Prompt 05: Offline Sync Queue
    fun enqueueSync(entityType: String, payloadJson: String) {
        dbHelper.enqueueSyncItem(java.util.UUID.randomUUID().toString(), entityType, payloadJson)
    }
    fun getPendingSyncCount(): Int = dbHelper.getPendingSyncCount()
    fun clearSyncQueue() = dbHelper.clearSyncQueue()

    fun resetAllData() {
        prefs.clearAllData()
        dbHelper.clearAllData()
        initializeRoadmapIfEmpty()
    }
}
