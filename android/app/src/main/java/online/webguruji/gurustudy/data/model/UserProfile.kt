package online.webguruji.gurustudy.data.model

data class UserProfile(
    val fullName: String = "",
    val dateOfBirth: String = "",
    val className: String = "Class 10th",
    val section: String = "A",
    val schoolName: String = "",
    val preferredLanguage: String = "en", // "en" or "hi"
    val dailyStudyGoalMinutes: Int = 120,
    val hindiCourse: String = "Course A", // "Course A" or "Course B"
    val studyStreak: Int = 0,
    val lastStudyDate: String = "",
    val isOnboarded: Boolean = false,
    // Vol 1 Prompt 02 & 36 extensions (all defaulted for backward compatibility)
    val targetPercentage: Int = 95,
    val mathStream: String = "Standard (041)", // "Standard (041)" or "Basic (241)"
    val optionalSubject: String = "AI (417)", // "AI (417)", "Sanskrit", "None"
    val morningReminderTime: String = "06:45",
    val eveningReminderTime: String = "19:00",
    val xpPoints: Int = 0,
    val streakShields: Int = 2,
    val isPro: Boolean = false
) {
    val academicRank: String
        get() = when {
            xpPoints >= 5000 -> "Topper Elite"
            xpPoints >= 2500 -> "Distinction Pro"
            xpPoints >= 1000 -> "Board Contender"
            else -> "Scholar"
        }
}
