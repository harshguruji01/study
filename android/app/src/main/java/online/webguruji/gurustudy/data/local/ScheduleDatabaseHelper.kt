package online.webguruji.gurustudy.data.local

import android.content.ContentValues
import android.content.Context
import android.database.sqlite.SQLiteDatabase
import android.database.sqlite.SQLiteOpenHelper
import com.google.gson.Gson
import com.google.gson.reflect.TypeToken
import online.webguruji.gurustudy.data.model.BackupPayload
import online.webguruji.gurustudy.data.model.FocusSessionItem
import online.webguruji.gurustudy.data.model.MistakeItem
import online.webguruji.gurustudy.data.model.StudyScheduleItem
import online.webguruji.gurustudy.data.model.StudySlotItem
import online.webguruji.gurustudy.data.model.UserProfile
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

class ScheduleDatabaseHelper(context: Context) : SQLiteOpenHelper(context, DATABASE_NAME, null, DATABASE_VERSION) {

    private val gson = Gson()
    private val slotsType = object : TypeToken<List<StudySlotItem>>() {}.type

    companion object {
        const val DATABASE_NAME = "gurustudy_database.db"
        const val DATABASE_VERSION = 5

        // Table Schedules (88-Day Roadmap)
        const val TABLE_SCHEDULE = "study_schedule"
        const val COL_DAY_INDEX = "day_index"
        const val COL_DATE = "date_str"
        const val COL_DAY_OF_WEEK = "day_of_week"
        const val COL_PHASE = "phase"
        const val COL_IS_SUNDAY = "is_sunday"
        const val COL_SUBJECT = "subject"
        const val COL_BOOK = "book"
        const val COL_CHAPTER_NUM = "chapter_num"
        const val COL_CHAPTER_TITLE = "chapter_title"
        const val COL_CHAPTER_TITLE_HI = "chapter_title_hi"
        const val COL_TOPIC = "topic"
        const val COL_LEARNING_TARGET = "learning_target"
        const val COL_EST_MINUTES = "est_minutes"
        const val COL_REVISION_TARGET = "revision_target"
        const val COL_TYPE = "session_type"
        const val COL_STATUS = "status"
        const val COL_SCHEDULED_TIME = "scheduled_time"
        const val COL_ALARM_ENABLED = "alarm_enabled"
        const val COL_SLOTS_JSON = "slots_json"

        // Table Mistakes
        const val TABLE_MISTAKES = "mistake_notebook"
        const val COL_MISTAKE_ID = "id"
        const val COL_MISTAKE_SUBJ = "subject_name"
        const val COL_MISTAKE_CHAPTER = "chapter_title"
        const val COL_MISTAKE_QUESTION = "question_text"
        const val COL_MISTAKE_WRONG = "wrong_answer"
        const val COL_MISTAKE_CORRECT = "correct_answer"
        const val COL_MISTAKE_EXP = "explanation"
        const val COL_MISTAKE_DATE = "date_added"
        const val COL_MISTAKE_REASON = "reason_tag"
        const val COL_MISTAKE_REP_COUNT = "repetition_count"
        const val COL_MISTAKE_INTERVAL = "interval_days"
        const val COL_MISTAKE_NEXT_REVIEW = "next_review_at"
        const val COL_MISTAKE_CONQUERED = "is_conquered"

        // Table Timestamp Notes (Prompt 13)
        const val TABLE_TIMESTAMP_NOTES = "timestamp_notes"
        const val COL_TNOTE_ID = "id"
        const val COL_TNOTE_VIDEO_ID = "video_id"
        const val COL_TNOTE_CHAPTER_KEY = "chapter_key"
        const val COL_TNOTE_SEC = "timestamp_sec"
        const val COL_TNOTE_FMT = "timestamp_fmt"
        const val COL_TNOTE_TEXT = "note_text"
        const val COL_TNOTE_CREATED = "created_at"

        // Table Mock Test Records (Prompts 20, 30, 37)
        const val TABLE_MOCK_RECORDS = "mock_test_records"
        const val COL_MOCK_ID = "id"
        const val COL_MOCK_TITLE = "title"
        const val COL_MOCK_SUBJ = "subject_name"
        const val COL_MOCK_SCORE = "score_obtained"
        const val COL_MOCK_TOTAL = "total_marks"
        const val COL_MOCK_ACC = "accuracy_pct"
        const val COL_MOCK_AVG_SEC = "avg_sec_per_q"
        const val COL_MOCK_TS = "timestamp_ms"
        const val COL_MOCK_FLAGGED = "is_flagged"
        const val COL_MOCK_FAIR = "verified_fair_play"

        // Table Offline Sync Queue (Prompt 05)
        const val TABLE_SYNC_QUEUE = "sync_queue"
        const val COL_SYNC_ID = "id"
        const val COL_SYNC_ENTITY_TYPE = "entity_type"
        const val COL_SYNC_PAYLOAD = "payload_json"
        const val COL_SYNC_CREATED = "created_at"
        const val COL_SYNC_RETRIES = "retry_count"

        // Table Focus Sessions
        const val TABLE_FOCUS_SESSIONS = "focus_sessions"
        const val COL_FOCUS_ID = "id"
        const val COL_FOCUS_SUBJECT = "subject"
        const val COL_FOCUS_CHAPTER = "chapter"
        const val COL_FOCUS_DURATION = "duration_minutes"
        const val COL_FOCUS_TIMESTAMP = "timestamp"
        const val COL_FOCUS_MODE = "mode"
        const val COL_FOCUS_COMPLETED = "completed"
    }

    override fun onCreate(db: SQLiteDatabase) {
        val createScheduleTable = """
            CREATE TABLE $TABLE_SCHEDULE (
                $COL_DAY_INDEX INTEGER PRIMARY KEY,
                $COL_DATE TEXT UNIQUE,
                $COL_DAY_OF_WEEK TEXT,
                $COL_PHASE TEXT,
                $COL_IS_SUNDAY INTEGER DEFAULT 0,
                $COL_SUBJECT TEXT,
                $COL_BOOK TEXT,
                $COL_CHAPTER_NUM INTEGER,
                $COL_CHAPTER_TITLE TEXT,
                $COL_CHAPTER_TITLE_HI TEXT,
                $COL_TOPIC TEXT,
                $COL_LEARNING_TARGET TEXT,
                $COL_EST_MINUTES INTEGER,
                $COL_REVISION_TARGET TEXT,
                $COL_TYPE TEXT,
                $COL_STATUS TEXT,
                $COL_SCHEDULED_TIME TEXT,
                $COL_ALARM_ENABLED INTEGER,
                $COL_SLOTS_JSON TEXT
            )
        """.trimIndent()

        val createMistakesTable = """
            CREATE TABLE $TABLE_MISTAKES (
                $COL_MISTAKE_ID TEXT PRIMARY KEY,
                $COL_MISTAKE_SUBJ TEXT,
                $COL_MISTAKE_CHAPTER TEXT,
                $COL_MISTAKE_QUESTION TEXT,
                $COL_MISTAKE_WRONG TEXT,
                $COL_MISTAKE_CORRECT TEXT,
                $COL_MISTAKE_EXP TEXT,
                $COL_MISTAKE_DATE TEXT,
                $COL_MISTAKE_REASON TEXT DEFAULT '',
                $COL_MISTAKE_REP_COUNT INTEGER DEFAULT 0,
                $COL_MISTAKE_INTERVAL INTEGER DEFAULT 1,
                $COL_MISTAKE_NEXT_REVIEW INTEGER DEFAULT 0,
                $COL_MISTAKE_CONQUERED INTEGER DEFAULT 0
            )
        """.trimIndent()

        val createTimestampNotesTable = """
            CREATE TABLE IF NOT EXISTS $TABLE_TIMESTAMP_NOTES (
                $COL_TNOTE_ID TEXT PRIMARY KEY,
                $COL_TNOTE_VIDEO_ID TEXT,
                $COL_TNOTE_CHAPTER_KEY TEXT,
                $COL_TNOTE_SEC INTEGER,
                $COL_TNOTE_FMT TEXT,
                $COL_TNOTE_TEXT TEXT,
                $COL_TNOTE_CREATED INTEGER
            )
        """.trimIndent()

        val createMockRecordsTable = """
            CREATE TABLE IF NOT EXISTS $TABLE_MOCK_RECORDS (
                $COL_MOCK_ID TEXT PRIMARY KEY,
                $COL_MOCK_TITLE TEXT,
                $COL_MOCK_SUBJ TEXT,
                $COL_MOCK_SCORE REAL,
                $COL_MOCK_TOTAL REAL,
                $COL_MOCK_ACC INTEGER,
                $COL_MOCK_AVG_SEC INTEGER,
                $COL_MOCK_TS INTEGER,
                $COL_MOCK_FLAGGED INTEGER DEFAULT 0,
                $COL_MOCK_FAIR INTEGER DEFAULT 1
            )
        """.trimIndent()

        val createSyncQueueTable = """
            CREATE TABLE IF NOT EXISTS $TABLE_SYNC_QUEUE (
                $COL_SYNC_ID TEXT PRIMARY KEY,
                $COL_SYNC_ENTITY_TYPE TEXT,
                $COL_SYNC_PAYLOAD TEXT,
                $COL_SYNC_CREATED INTEGER,
                $COL_SYNC_RETRIES INTEGER DEFAULT 0
            )
        """.trimIndent()

        val createFocusTable = """
            CREATE TABLE $TABLE_FOCUS_SESSIONS (
                $COL_FOCUS_ID TEXT PRIMARY KEY,
                $COL_FOCUS_SUBJECT TEXT,
                $COL_FOCUS_CHAPTER TEXT,
                $COL_FOCUS_DURATION INTEGER,
                $COL_FOCUS_TIMESTAMP INTEGER,
                $COL_FOCUS_MODE TEXT,
                $COL_FOCUS_COMPLETED INTEGER
            )
        """.trimIndent()

        db.execSQL(createScheduleTable)
        db.execSQL(createMistakesTable)
        db.execSQL(createFocusTable)
        db.execSQL(createTimestampNotesTable)
        db.execSQL(createMockRecordsTable)
        db.execSQL(createSyncQueueTable)
    }

    override fun onUpgrade(db: SQLiteDatabase, oldVersion: Int, newVersion: Int) {
        if (oldVersion < 2) {
            val createMistakesTable = """
                CREATE TABLE IF NOT EXISTS $TABLE_MISTAKES (
                    $COL_MISTAKE_ID TEXT PRIMARY KEY,
                    $COL_MISTAKE_SUBJ TEXT,
                    $COL_MISTAKE_CHAPTER TEXT,
                    $COL_MISTAKE_QUESTION TEXT,
                    $COL_MISTAKE_WRONG TEXT,
                    $COL_MISTAKE_CORRECT TEXT,
                    $COL_MISTAKE_EXP TEXT,
                    $COL_MISTAKE_DATE TEXT
                )
            """.trimIndent()
            db.execSQL(createMistakesTable)
        }
        if (oldVersion < 3) {
            val createFocusTable = """
                CREATE TABLE IF NOT EXISTS $TABLE_FOCUS_SESSIONS (
                    $COL_FOCUS_ID TEXT PRIMARY KEY,
                    $COL_FOCUS_SUBJECT TEXT,
                    $COL_FOCUS_CHAPTER TEXT,
                    $COL_FOCUS_DURATION INTEGER,
                    $COL_FOCUS_TIMESTAMP INTEGER,
                    $COL_FOCUS_MODE TEXT,
                    $COL_FOCUS_COMPLETED INTEGER
                )
            """.trimIndent()
            db.execSQL(createFocusTable)
        }
        if (oldVersion < 4) {
            ensureColumnExists(db, TABLE_SCHEDULE, COL_SLOTS_JSON, "TEXT")
            ensureColumnExists(db, TABLE_SCHEDULE, COL_CHAPTER_TITLE_HI, "TEXT")
            ensureColumnExists(db, TABLE_SCHEDULE, COL_PHASE, "TEXT")
            ensureColumnExists(db, TABLE_SCHEDULE, COL_SCHEDULED_TIME, "TEXT")
            ensureColumnExists(db, TABLE_SCHEDULE, COL_ALARM_ENABLED, "INTEGER DEFAULT 0")
        }
        if (oldVersion < 5) {
            ensureColumnExists(db, TABLE_MISTAKES, COL_MISTAKE_REASON, "TEXT DEFAULT ''")
            ensureColumnExists(db, TABLE_MISTAKES, COL_MISTAKE_REP_COUNT, "INTEGER DEFAULT 0")
            ensureColumnExists(db, TABLE_MISTAKES, COL_MISTAKE_INTERVAL, "INTEGER DEFAULT 1")
            ensureColumnExists(db, TABLE_MISTAKES, COL_MISTAKE_NEXT_REVIEW, "INTEGER DEFAULT 0")
            ensureColumnExists(db, TABLE_MISTAKES, COL_MISTAKE_CONQUERED, "INTEGER DEFAULT 0")
            db.execSQL("""
                CREATE TABLE IF NOT EXISTS $TABLE_TIMESTAMP_NOTES (
                    $COL_TNOTE_ID TEXT PRIMARY KEY,
                    $COL_TNOTE_VIDEO_ID TEXT,
                    $COL_TNOTE_CHAPTER_KEY TEXT,
                    $COL_TNOTE_SEC INTEGER,
                    $COL_TNOTE_FMT TEXT,
                    $COL_TNOTE_TEXT TEXT,
                    $COL_TNOTE_CREATED INTEGER
                )
            """.trimIndent())
            db.execSQL("""
                CREATE TABLE IF NOT EXISTS $TABLE_MOCK_RECORDS (
                    $COL_MOCK_ID TEXT PRIMARY KEY,
                    $COL_MOCK_TITLE TEXT,
                    $COL_MOCK_SUBJ TEXT,
                    $COL_MOCK_SCORE REAL,
                    $COL_MOCK_TOTAL REAL,
                    $COL_MOCK_ACC INTEGER,
                    $COL_MOCK_AVG_SEC INTEGER,
                    $COL_MOCK_TS INTEGER,
                    $COL_MOCK_FLAGGED INTEGER DEFAULT 0,
                    $COL_MOCK_FAIR INTEGER DEFAULT 1
                )
            """.trimIndent())
            db.execSQL("""
                CREATE TABLE IF NOT EXISTS $TABLE_SYNC_QUEUE (
                    $COL_SYNC_ID TEXT PRIMARY KEY,
                    $COL_SYNC_ENTITY_TYPE TEXT,
                    $COL_SYNC_PAYLOAD TEXT,
                    $COL_SYNC_CREATED INTEGER,
                    $COL_SYNC_RETRIES INTEGER DEFAULT 0
                )
            """.trimIndent())
        }
    }

    private fun ensureColumnExists(db: SQLiteDatabase, tableName: String, columnName: String, columnType: String) {
        try {
            val cursor = db.rawQuery("PRAGMA table_info($tableName)", null)
            var exists = false
            cursor.use {
                val nameIdx = it.getColumnIndex("name")
                while (it.moveToNext()) {
                    if (nameIdx != -1 && it.getString(nameIdx).equals(columnName, ignoreCase = true)) {
                        exists = true
                        break
                    }
                }
            }
            if (!exists) {
                db.execSQL("ALTER TABLE $tableName ADD COLUMN $columnName $columnType")
            }
        } catch (e: Exception) {
            e.printStackTrace()
        }
    }

    private fun android.database.Cursor.getStringSafe(columnName: String, defaultValue: String = ""): String {
        val index = getColumnIndex(columnName)
        return if (index != -1 && !isNull(index)) getString(index) ?: defaultValue else defaultValue
    }

    private fun android.database.Cursor.getIntSafe(columnName: String, defaultValue: Int = 0): Int {
        val index = getColumnIndex(columnName)
        return if (index != -1 && !isNull(index)) getInt(index) else defaultValue
    }

    private fun android.database.Cursor.getLongSafe(columnName: String, defaultValue: Long = 0L): Long {
        val index = getColumnIndex(columnName)
        return if (index != -1 && !isNull(index)) getLong(index) else defaultValue
    }

    private fun android.database.Cursor.getDoubleSafe(columnName: String, defaultValue: Double = 0.0): Double {
        val index = getColumnIndex(columnName)
        return if (index != -1 && !isNull(index)) getDouble(index) else defaultValue
    }

    @Synchronized
    fun insertOrUpdateSchedules(items: List<StudyScheduleItem>) {
        val db = writableDatabase
        db.beginTransaction()
        try {
            for (item in items) {
                val values = ContentValues().apply {
                    put(COL_DAY_INDEX, item.dayIndex)
                    put(COL_DATE, item.date)
                    put(COL_DAY_OF_WEEK, item.dayOfWeek)
                    put(COL_PHASE, item.phase)
                    put(COL_IS_SUNDAY, if (item.isSunday) 1 else 0)
                    put(COL_SUBJECT, item.subject)
                    put(COL_BOOK, item.book)
                    put(COL_CHAPTER_NUM, item.chapterNumber)
                    put(COL_CHAPTER_TITLE, item.chapterTitle)
                    put(COL_CHAPTER_TITLE_HI, item.chapterTitleHi)
                    put(COL_TOPIC, item.topic)
                    put(COL_LEARNING_TARGET, item.learningTarget)
                    put(COL_EST_MINUTES, item.estimatedMinutes)
                    put(COL_REVISION_TARGET, item.revisionTarget)
                    put(COL_TYPE, item.type)
                    put(COL_STATUS, item.status)
                    put(COL_SCHEDULED_TIME, item.scheduledTime)
                    put(COL_ALARM_ENABLED, if (item.alarmEnabled) 1 else 0)
                    put(COL_SLOTS_JSON, gson.toJson(item.slots))
                }
                db.insertWithOnConflict(TABLE_SCHEDULE, null, values, SQLiteDatabase.CONFLICT_REPLACE)
            }
            db.setTransactionSuccessful()
        } finally {
            db.endTransaction()
        }
    }

    @Synchronized
    fun insertOrUpdateSchedule(item: StudyScheduleItem) {
        val db = writableDatabase
        val values = ContentValues().apply {
            put(COL_DAY_INDEX, item.dayIndex)
            put(COL_DATE, item.date)
            put(COL_DAY_OF_WEEK, item.dayOfWeek)
            put(COL_PHASE, item.phase)
            put(COL_IS_SUNDAY, if (item.isSunday) 1 else 0)
            put(COL_SUBJECT, item.subject)
            put(COL_BOOK, item.book)
            put(COL_CHAPTER_NUM, item.chapterNumber)
            put(COL_CHAPTER_TITLE, item.chapterTitle)
            put(COL_CHAPTER_TITLE_HI, item.chapterTitleHi)
            put(COL_TOPIC, item.topic)
            put(COL_LEARNING_TARGET, item.learningTarget)
            put(COL_EST_MINUTES, item.estimatedMinutes)
            put(COL_REVISION_TARGET, item.revisionTarget)
            put(COL_TYPE, item.type)
            put(COL_STATUS, item.status)
            put(COL_SCHEDULED_TIME, item.scheduledTime)
            put(COL_ALARM_ENABLED, if (item.alarmEnabled) 1 else 0)
            put(COL_SLOTS_JSON, gson.toJson(item.slots))
        }
        db.insertWithOnConflict(TABLE_SCHEDULE, null, values, SQLiteDatabase.CONFLICT_REPLACE)
    }

    @Synchronized
    fun getAllSchedules(): List<StudyScheduleItem> {
        val list = mutableListOf<StudyScheduleItem>()
        val db = readableDatabase
        val cursor = db.query(TABLE_SCHEDULE, null, null, null, null, null, "$COL_DAY_INDEX ASC")
        cursor.use {
            while (it.moveToNext()) {
                val slotsJson = it.getStringSafe(COL_SLOTS_JSON)
                val slots: List<StudySlotItem> = if (slotsJson.isNotBlank()) {
                    try { gson.fromJson(slotsJson, slotsType) ?: emptyList() } catch (e: Exception) { emptyList() }
                } else emptyList()

                val phaseStr = it.getStringSafe(COL_PHASE, "Phase 1: Foundation Building")

                val item = StudyScheduleItem(
                    dayIndex = it.getIntSafe(COL_DAY_INDEX),
                    date = it.getStringSafe(COL_DATE),
                    dayOfWeek = it.getStringSafe(COL_DAY_OF_WEEK),
                    phase = phaseStr,
                    isSunday = it.getIntSafe(COL_IS_SUNDAY) == 1,
                    subject = it.getStringSafe(COL_SUBJECT),
                    book = it.getStringSafe(COL_BOOK),
                    chapterNumber = it.getIntSafe(COL_CHAPTER_NUM),
                    chapterTitle = it.getStringSafe(COL_CHAPTER_TITLE),
                    chapterTitleHi = it.getStringSafe(COL_CHAPTER_TITLE_HI),
                    topic = it.getStringSafe(COL_TOPIC),
                    learningTarget = it.getStringSafe(COL_LEARNING_TARGET),
                    estimatedMinutes = it.getIntSafe(COL_EST_MINUTES),
                    revisionTarget = it.getStringSafe(COL_REVISION_TARGET),
                    type = it.getStringSafe(COL_TYPE),
                    status = it.getStringSafe(COL_STATUS),
                    scheduledTime = it.getStringSafe(COL_SCHEDULED_TIME),
                    alarmEnabled = it.getIntSafe(COL_ALARM_ENABLED) == 1,
                    slots = slots
                )
                list.add(item)
            }
        }
        return list
    }

    @Synchronized
    fun getScheduleForDate(dateStr: String): StudyScheduleItem? {
        val db = readableDatabase
        val cursor = db.query(
            TABLE_SCHEDULE,
            null,
            "$COL_DATE = ?",
            arrayOf(dateStr),
            null,
            null,
            null
        )
        cursor.use {
            if (it.moveToFirst()) {
                val slotsJson = it.getStringSafe(COL_SLOTS_JSON)
                val slots: List<StudySlotItem> = if (slotsJson.isNotBlank()) {
                    try { gson.fromJson(slotsJson, slotsType) ?: emptyList() } catch (e: Exception) { emptyList() }
                } else emptyList()

                val phaseStr = it.getStringSafe(COL_PHASE, "Phase 1: Foundation Building")

                return StudyScheduleItem(
                    dayIndex = it.getIntSafe(COL_DAY_INDEX),
                    date = it.getStringSafe(COL_DATE),
                    dayOfWeek = it.getStringSafe(COL_DAY_OF_WEEK),
                    phase = phaseStr,
                    isSunday = it.getIntSafe(COL_IS_SUNDAY) == 1,
                    subject = it.getStringSafe(COL_SUBJECT),
                    book = it.getStringSafe(COL_BOOK),
                    chapterNumber = it.getIntSafe(COL_CHAPTER_NUM),
                    chapterTitle = it.getStringSafe(COL_CHAPTER_TITLE),
                    chapterTitleHi = it.getStringSafe(COL_CHAPTER_TITLE_HI),
                    topic = it.getStringSafe(COL_TOPIC),
                    learningTarget = it.getStringSafe(COL_LEARNING_TARGET),
                    estimatedMinutes = it.getIntSafe(COL_EST_MINUTES),
                    revisionTarget = it.getStringSafe(COL_REVISION_TARGET),
                    type = it.getStringSafe(COL_TYPE),
                    status = it.getStringSafe(COL_STATUS),
                    scheduledTime = it.getStringSafe(COL_SCHEDULED_TIME),
                    alarmEnabled = it.getIntSafe(COL_ALARM_ENABLED) == 1,
                    slots = slots
                )
            }
        }
        return null
    }

    fun updateStatus(dayIndex: Int, newStatus: String) {
        val db = writableDatabase
        val values = ContentValues().apply {
            put(COL_STATUS, newStatus)
        }
        db.update(TABLE_SCHEDULE, values, "$COL_DAY_INDEX = ?", arrayOf(dayIndex.toString()))
    }

    fun updateScheduledTimeAndAlarm(dayIndex: Int, time: String, enabled: Boolean) {
        val db = writableDatabase
        val values = ContentValues().apply {
            put(COL_SCHEDULED_TIME, time)
            put(COL_ALARM_ENABLED, if (enabled) 1 else 0)
        }
        db.update(TABLE_SCHEDULE, values, "$COL_DAY_INDEX = ?", arrayOf(dayIndex.toString()))
    }

    fun addMistake(item: MistakeItem) {
        val db = writableDatabase
        val values = ContentValues().apply {
            put(COL_MISTAKE_ID, item.id)
            put(COL_MISTAKE_SUBJ, item.subjectName)
            put(COL_MISTAKE_CHAPTER, item.chapterTitle)
            put(COL_MISTAKE_QUESTION, item.questionText)
            put(COL_MISTAKE_WRONG, item.selectedWrongAnswer)
            put(COL_MISTAKE_CORRECT, item.correctAnswer)
            put(COL_MISTAKE_EXP, item.explanation)
            put(COL_MISTAKE_DATE, item.dateAdded)
            put(COL_MISTAKE_REASON, item.reasonTag)
            put(COL_MISTAKE_REP_COUNT, item.repetitionCount)
            put(COL_MISTAKE_INTERVAL, item.intervalDays)
            put(COL_MISTAKE_NEXT_REVIEW, if (item.nextReviewAtMillis == 0L) System.currentTimeMillis() + 86_400_000L else item.nextReviewAtMillis)
            put(COL_MISTAKE_CONQUERED, if (item.isConquered) 1 else 0)
        }
        db.insertWithOnConflict(TABLE_MISTAKES, null, values, SQLiteDatabase.CONFLICT_REPLACE)
    }

    fun getAllMistakes(): List<MistakeItem> {
        val list = mutableListOf<MistakeItem>()
        val db = readableDatabase
        val cursor = db.query(TABLE_MISTAKES, null, null, null, null, null, "$COL_MISTAKE_DATE DESC")
        cursor.use {
            while (it.moveToNext()) {
                list.add(
                    MistakeItem(
                        id = it.getStringSafe(COL_MISTAKE_ID),
                        subjectName = it.getStringSafe(COL_MISTAKE_SUBJ),
                        chapterTitle = it.getStringSafe(COL_MISTAKE_CHAPTER),
                        questionText = it.getStringSafe(COL_MISTAKE_QUESTION),
                        selectedWrongAnswer = it.getStringSafe(COL_MISTAKE_WRONG),
                        correctAnswer = it.getStringSafe(COL_MISTAKE_CORRECT),
                        explanation = it.getStringSafe(COL_MISTAKE_EXP),
                        dateAdded = it.getStringSafe(COL_MISTAKE_DATE),
                        reasonTag = it.getStringSafe(COL_MISTAKE_REASON),
                        repetitionCount = it.getIntSafe(COL_MISTAKE_REP_COUNT, 0),
                        intervalDays = it.getIntSafe(COL_MISTAKE_INTERVAL, 1),
                        nextReviewAtMillis = it.getLongSafe(COL_MISTAKE_NEXT_REVIEW, 0L),
                        isConquered = it.getIntSafe(COL_MISTAKE_CONQUERED, 0) == 1
                    )
                )
            }
        }
        return list
    }

    fun updateMistakeReasonTag(id: String, reasonTag: String) {
        val db = writableDatabase
        val values = ContentValues().apply { put(COL_MISTAKE_REASON, reasonTag) }
        db.update(TABLE_MISTAKES, values, "$COL_MISTAKE_ID = ?", arrayOf(id))
    }

    fun updateMistakeReview(id: String, repetitionCount: Int, intervalDays: Int, nextReviewAtMillis: Long, isConquered: Boolean) {
        val db = writableDatabase
        val values = ContentValues().apply {
            put(COL_MISTAKE_REP_COUNT, repetitionCount)
            put(COL_MISTAKE_INTERVAL, intervalDays)
            put(COL_MISTAKE_NEXT_REVIEW, nextReviewAtMillis)
            put(COL_MISTAKE_CONQUERED, if (isConquered) 1 else 0)
        }
        db.update(TABLE_MISTAKES, values, "$COL_MISTAKE_ID = ?", arrayOf(id))
    }

    // Timestamp Notes (Prompt 13)
    fun addTimestampNote(note: online.webguruji.gurustudy.data.model.TimestampNote) {
        val db = writableDatabase
        val values = ContentValues().apply {
            put(COL_TNOTE_ID, note.id)
            put(COL_TNOTE_VIDEO_ID, note.videoId)
            put(COL_TNOTE_CHAPTER_KEY, note.chapterKey)
            put(COL_TNOTE_SEC, note.timestampSeconds)
            put(COL_TNOTE_FMT, note.timestampFormatted)
            put(COL_TNOTE_TEXT, note.noteText)
            put(COL_TNOTE_CREATED, note.createdAtMillis)
        }
        db.insertWithOnConflict(TABLE_TIMESTAMP_NOTES, null, values, SQLiteDatabase.CONFLICT_REPLACE)
    }

    fun getTimestampNotesForVideo(videoId: String): List<online.webguruji.gurustudy.data.model.TimestampNote> {
        val list = mutableListOf<online.webguruji.gurustudy.data.model.TimestampNote>()
        val db = readableDatabase
        val cursor = db.query(TABLE_TIMESTAMP_NOTES, null, "$COL_TNOTE_VIDEO_ID = ?", arrayOf(videoId), null, null, "$COL_TNOTE_SEC ASC")
        cursor.use {
            while (it.moveToNext()) {
                list.add(
                    online.webguruji.gurustudy.data.model.TimestampNote(
                        id = it.getStringSafe(COL_TNOTE_ID),
                        videoId = it.getStringSafe(COL_TNOTE_VIDEO_ID),
                        chapterKey = it.getStringSafe(COL_TNOTE_CHAPTER_KEY),
                        timestampSeconds = it.getIntSafe(COL_TNOTE_SEC),
                        timestampFormatted = it.getStringSafe(COL_TNOTE_FMT),
                        noteText = it.getStringSafe(COL_TNOTE_TEXT),
                        createdAtMillis = it.getLongSafe(COL_TNOTE_CREATED)
                    )
                )
            }
        }
        return list
    }

    // Mock Test Records (Prompts 20, 30, 37)
    fun addMockTestRecord(record: online.webguruji.gurustudy.data.model.MockTestRecord) {
        val db = writableDatabase
        val values = ContentValues().apply {
            put(COL_MOCK_ID, record.id)
            put(COL_MOCK_TITLE, record.title)
            put(COL_MOCK_SUBJ, record.subjectName)
            put(COL_MOCK_SCORE, record.scoreObtained)
            put(COL_MOCK_TOTAL, record.totalMarks)
            put(COL_MOCK_ACC, record.accuracyPercent)
            put(COL_MOCK_AVG_SEC, record.avgSecondsPerQuestion)
            put(COL_MOCK_TS, record.timestampMillis)
            put(COL_MOCK_FLAGGED, if (record.isFlagged) 1 else 0)
            put(COL_MOCK_FAIR, if (record.verifiedFairPlay) 1 else 0)
        }
        db.insertWithOnConflict(TABLE_MOCK_RECORDS, null, values, SQLiteDatabase.CONFLICT_REPLACE)
    }

    fun getAllMockTestRecords(): List<online.webguruji.gurustudy.data.model.MockTestRecord> {
        val list = mutableListOf<online.webguruji.gurustudy.data.model.MockTestRecord>()
        val db = readableDatabase
        val cursor = db.query(TABLE_MOCK_RECORDS, null, null, null, null, null, "$COL_MOCK_TS DESC")
        cursor.use {
            while (it.moveToNext()) {
                list.add(
                    online.webguruji.gurustudy.data.model.MockTestRecord(
                        id = it.getStringSafe(COL_MOCK_ID),
                        title = it.getStringSafe(COL_MOCK_TITLE),
                        subjectName = it.getStringSafe(COL_MOCK_SUBJ),
                        scoreObtained = it.getDoubleSafe(COL_MOCK_SCORE),
                        totalMarks = it.getDoubleSafe(COL_MOCK_TOTAL),
                        accuracyPercent = it.getIntSafe(COL_MOCK_ACC),
                        avgSecondsPerQuestion = it.getIntSafe(COL_MOCK_AVG_SEC),
                        timestampMillis = it.getLongSafe(COL_MOCK_TS),
                        isFlagged = it.getIntSafe(COL_MOCK_FLAGGED) == 1,
                        verifiedFairPlay = it.getIntSafe(COL_MOCK_FAIR, 1) == 1
                    )
                )
            }
        }
        return list
    }

    // Offline Sync Queue (Prompt 05)
    fun enqueueSyncItem(id: String, entityType: String, payloadJson: String) {
        val db = writableDatabase
        val values = ContentValues().apply {
            put(COL_SYNC_ID, id)
            put(COL_SYNC_ENTITY_TYPE, entityType)
            put(COL_SYNC_PAYLOAD, payloadJson)
            put(COL_SYNC_CREATED, System.currentTimeMillis())
            put(COL_SYNC_RETRIES, 0)
        }
        db.insertWithOnConflict(TABLE_SYNC_QUEUE, null, values, SQLiteDatabase.CONFLICT_REPLACE)
    }

    fun getPendingSyncCount(): Int {
        val db = readableDatabase
        val cursor = db.rawQuery("SELECT COUNT(*) FROM $TABLE_SYNC_QUEUE", null)
        return cursor.use { if (it.moveToFirst()) it.getInt(0) else 0 }
    }

    fun clearSyncQueue() {
        writableDatabase.delete(TABLE_SYNC_QUEUE, null, null)
    }

    fun addFocusSession(session: FocusSessionItem) {
        val db = writableDatabase
        val values = ContentValues().apply {
            put(COL_FOCUS_ID, session.id)
            put(COL_FOCUS_SUBJECT, session.subject)
            put(COL_FOCUS_CHAPTER, session.chapter)
            put(COL_FOCUS_DURATION, session.durationMinutes)
            put(COL_FOCUS_TIMESTAMP, session.timestamp)
            put(COL_FOCUS_MODE, session.mode)
            put(COL_FOCUS_COMPLETED, if (session.completed) 1 else 0)
        }
        db.insertWithOnConflict(TABLE_FOCUS_SESSIONS, null, values, SQLiteDatabase.CONFLICT_REPLACE)
    }

    fun getAllFocusSessions(): List<FocusSessionItem> {
        val list = mutableListOf<FocusSessionItem>()
        val db = readableDatabase
        val cursor = db.query(TABLE_FOCUS_SESSIONS, null, null, null, null, null, "$COL_FOCUS_TIMESTAMP DESC")
        cursor.use {
            while (it.moveToNext()) {
                list.add(
                    FocusSessionItem(
                        id = it.getString(it.getColumnIndexOrThrow(COL_FOCUS_ID)),
                        subject = it.getString(it.getColumnIndexOrThrow(COL_FOCUS_SUBJECT)),
                        chapter = it.getString(it.getColumnIndexOrThrow(COL_FOCUS_CHAPTER)),
                        durationMinutes = it.getInt(it.getColumnIndexOrThrow(COL_FOCUS_DURATION)),
                        timestamp = it.getLong(it.getColumnIndexOrThrow(COL_FOCUS_TIMESTAMP)),
                        mode = it.getString(it.getColumnIndexOrThrow(COL_FOCUS_MODE)),
                        completed = it.getInt(it.getColumnIndexOrThrow(COL_FOCUS_COMPLETED)) == 1
                    )
                )
            }
        }
        return list
    }

    fun getTotalFocusMinutes(): Int {
        val db = readableDatabase
        val cursor = db.rawQuery("SELECT SUM($COL_FOCUS_DURATION) FROM $TABLE_FOCUS_SESSIONS WHERE $COL_FOCUS_COMPLETED = 1", null)
        var total = 0
        cursor.use {
            if (it.moveToFirst() && !it.isNull(0)) {
                total = it.getInt(0)
            }
        }
        return total
    }

    fun exportBackup(profile: UserProfile): BackupPayload {
        val sdf = SimpleDateFormat("yyyy-MM-dd HH:mm:ss", Locale.getDefault())
        return BackupPayload(
            appVersion = "2.0.0",
            exportDate = sdf.format(Date()),
            profile = profile,
            schedules = getAllSchedules(),
            mistakes = getAllMistakes(),
            focusSessions = getAllFocusSessions()
        )
    }

    fun importBackup(payload: BackupPayload): Boolean {
        val db = writableDatabase
        db.beginTransaction()
        return try {
            if (payload.schedules.isNotEmpty()) {
                for (item in payload.schedules) {
                    insertOrUpdateSchedule(item)
                }
            }
            if (payload.mistakes.isNotEmpty()) {
                for (mistake in payload.mistakes) {
                    addMistake(mistake)
                }
            }
            if (payload.focusSessions.isNotEmpty()) {
                for (focus in payload.focusSessions) {
                    addFocusSession(focus)
                }
            }
            db.setTransactionSuccessful()
            true
        } catch (e: Exception) {
            e.printStackTrace()
            false
        } finally {
            db.endTransaction()
        }
    }

    fun clearAllData() {
        val db = writableDatabase
        db.delete(TABLE_SCHEDULE, null, null)
        db.delete(TABLE_MISTAKES, null, null)
        db.delete(TABLE_FOCUS_SESSIONS, null, null)
    }
}
