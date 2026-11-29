package online.webguruji.gurustudy.data.model

data class NcertSubject(
    val id: String,
    val name: String,
    val nameHi: String,
    val code: String,
    val icon: String,
    val color: String,
    val books: List<NcertBook>
)

data class NcertBook(
    val id: String,
    val title: String,
    val titleHi: String,
    val chapters: List<NcertChapter>
)

data class NcertChapter(
    val number: Int = 1,
    val title: String = "",
    val titleHi: String = "",
    val summary: String = "",
    val summaryHi: String = "",
    val keyConcepts: List<String> = emptyList(),
    val formulas: List<String> = emptyList(),
    val importantQuestions: List<ImportantQuestion> = emptyList(),
    val mcqs: List<McqQuestion> = emptyList(),
    var progressStatus: String? = "Not Started", // "Not Started", "In Progress", "Completed", "Needs Revision"
    var isBookmarked: Boolean = false,
    // Vol 1 Prompt 06 & 15 metadata
    val unitWeightage: Int = 8,
    val difficultyTag: String = "Medium", // "Easy", "Medium", "High Yield"
    val estimatedReadTimeMins: Int = 25,
    val notesUrl: String = "",
    var videoWatchPercent: Int = 0,
    var lastWatchedSec: Int = 0
) {
    val safeStatus: String
        get() = if (progressStatus.isNullOrBlank()) "Not Started" else progressStatus!!
}

data class ImportantQuestion(
    val question: String,
    val questionHi: String = "",
    val solution: String,
    val marks: Int,
    val year: Int = 2024,
    val isExemplar: Boolean = false
)

data class McqQuestion(
    val question: String,
    val options: List<String>,
    val correctIndex: Int,
    val explanation: String
)

data class MistakeItem(
    val id: String,
    val subjectName: String,
    val chapterTitle: String,
    val questionText: String,
    val selectedWrongAnswer: String,
    val correctAnswer: String,
    val explanation: String,
    val dateAdded: String,
    // Vol 1 Prompt 26 & 27 Spaced Repetition extensions
    val reasonTag: String = "", // "Silly Calculation", "Forgot Formula", "Misread Question"
    val repetitionCount: Int = 0,
    val intervalDays: Int = 1,
    val nextReviewAtMillis: Long = 0L,
    val isConquered: Boolean = false
)

data class VideoLecture(
    val id: String,
    val videoId: String,
    val subjectId: String,
    val chapterNumber: Int,
    val title: String,
    val teacherName: String,
    val durationLabel: String,
    val durationSeconds: Int,
    val languageTag: String = "Hinglish",
    val lectureType: String = "One-Shot", // "One-Shot", "NCERT Line-by-Line", "Numerical Marathon"
    val topicTimestamps: List<Pair<String, Int>> = emptyList()
)

data class TimestampNote(
    val id: String,
    val videoId: String,
    val chapterKey: String,
    val timestampSeconds: Int,
    val timestampFormatted: String,
    val noteText: String,
    val createdAtMillis: Long = System.currentTimeMillis()
)

data class FlashcardItem(
    val id: String,
    val frontTitle: String,
    val frontPrompt: String,
    val backAnswer: String,
    val subjectName: String,
    val chapterTitle: String,
    var masteryLevel: Int = 0 // 0 = New, 1 = Revise Again, 2 = Mastered
)

enum class CbtQuestionType {
    MCQ,
    ASSERTION_REASON,
    CASE_STUDY,
    SUBJECTIVE_2M,
    SUBJECTIVE_3M,
    SUBJECTIVE_5M
}

enum class QuestionPaletteState {
    NOT_VISITED,
    VISITED_UNANSWERED,
    ANSWERED,
    MARKED_FOR_REVIEW,
    ANSWERED_AND_MARKED
}

data class RubricStep(
    val label: String,
    val marks: Double
)

data class CbtQuestion(
    val id: String,
    val section: String, // "A", "B", "C", "D", "E"
    val type: CbtQuestionType,
    val subjectName: String,
    val chapterTitle: String,
    val questionText: String,
    val assertionText: String = "",
    val reasonText: String = "",
    val casePassage: String = "",
    val options: List<String> = emptyList(),
    val correctOptionIndex: Int = 0,
    val maxMarks: Double = 1.0,
    val modelAnswer: String = "",
    val rubricSteps: List<RubricStep> = emptyList()
)

data class MockTestRecord(
    val id: String,
    val title: String,
    val subjectName: String,
    val scoreObtained: Double,
    val totalMarks: Double,
    val accuracyPercent: Int,
    val avgSecondsPerQuestion: Int,
    val timestampMillis: Long,
    val isFlagged: Boolean = false,
    val verifiedFairPlay: Boolean = true
)

data class DoubtPost(
    val id: String,
    val authorName: String,
    val subjectName: String,
    val chapterTitle: String,
    val questionText: String,
    val topReply: String = "",
    val upvotes: Int = 0,
    val isVerifiedSolution: Boolean = false,
    val isReported: Boolean = false,
    val timestampMillis: Long = System.currentTimeMillis()
)

data class LeaderboardEntry(
    val rank: Int,
    val studentName: String,
    val schoolCity: String,
    val scoreOutOf40: Int,
    val timeTakenMinutes: Int,
    val accuracyPercent: Int,
    val isCurrentUser: Boolean = false
)
