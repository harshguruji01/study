package online.webguruji.gurustudy.ui.screens

import android.app.DatePickerDialog
import android.app.TimePickerDialog
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import online.webguruji.gurustudy.data.model.UserProfile
import online.webguruji.gurustudy.ui.theme.RoyalBlue
import java.util.Calendar

/**
 * Vol 1 Prompt 02: 3-Step Animated Student Onboarding & Stream Selection.
 * Layout uses FlowRow and weight(1f) + maxLines to guarantee zero text overlap or off-screen clipping.
 */
@OptIn(ExperimentalMaterial3Api::class, ExperimentalLayoutApi::class)
@Composable
fun OnboardingScreen(
    onSaveProfile: (UserProfile) -> Unit
) {
    val context = LocalContext.current
    var currentStep by remember { mutableIntStateOf(1) } // 1, 2, 3

    // Step 1: Identity & Target
    var fullName by remember { mutableStateOf("") }
    var dob by remember { mutableStateOf("2011-05-15") }
    var schoolName by remember { mutableStateOf("") }
    var targetPercentage by remember { mutableIntStateOf(95) }

    // Step 2: CBSE Class 10 Subject Combination
    var mathStream by remember { mutableStateOf("Standard (041)") }
    var hindiCourse by remember { mutableStateOf("Course A") }
    var optionalSubject by remember { mutableStateOf("AI (417)") }
    var preferredLang by remember { mutableStateOf("en") }

    // Step 3: Daily Study Hours & Reminder Schedule
    var dailyGoalMinutes by remember { mutableIntStateOf(180) }
    var morningReminder by remember { mutableStateOf("06:45") }
    var eveningReminder by remember { mutableStateOf("19:00") }
    var selectedAvatar by remember { mutableStateOf("🎓") }
    var errorMessage by remember { mutableStateOf<String?>(null) }

    val datePickerDialog = remember {
        DatePickerDialog(
            context,
            { _, year, month, dayOfMonth ->
                dob = String.format("%04d-%02d-%02d", year, month + 1, dayOfMonth)
            },
            2011, 4, 15
        )
    }

    Scaffold(
        topBar = {
            TopAppBar(
                title = {
                    Column {
                        Text(
                            text = "GuruStudy Setup • Step $currentStep of 3",
                            fontWeight = FontWeight.Bold,
                            fontSize = 18.sp,
                            color = Color.White,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                        Text(
                            text = when (currentStep) {
                                1 -> "Student Profile & Board Goal"
                                2 -> "CBSE Class 10 Subject Combination"
                                else -> "Daily Study Hours & Smart Alarms"
                            },
                            fontSize = 12.sp,
                            color = Color(0xFFBAE6FD),
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(containerColor = RoyalBlue)
            )
        }
    ) { paddingValues ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(paddingValues)
                .background(MaterialTheme.colorScheme.background)
                .verticalScroll(rememberScrollState())
                .padding(20.dp)
        ) {
            // Step Progress Bar
            LinearProgressIndicator(
                progress = { currentStep / 3f },
                modifier = Modifier
                    .fillMaxWidth()
                    .height(6.dp),
                color = RoyalBlue,
                trackColor = MaterialTheme.colorScheme.surfaceVariant
            )

            Spacer(modifier = Modifier.height(16.dp))

            if (errorMessage != null) {
                Surface(
                    color = Color(0xFFFFE4E6),
                    shape = RoundedCornerShape(10.dp),
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(bottom = 14.dp)
                ) {
                    Text(
                        text = errorMessage!!,
                        color = Color(0xFFDC2626),
                        fontSize = 13.sp,
                        modifier = Modifier.padding(12.dp)
                    )
                }
            }

            AnimatedContent(
                targetState = currentStep,
                transitionSpec = {
                    (slideInHorizontally { it / 3 } + fadeIn()) togetherWith
                        (slideOutHorizontally { -it / 3 } + fadeOut())
                },
                label = "onboardingStep"
            ) { step ->
                when (step) {
                    1 -> Column {
                        Text(
                            text = "Tell Us About Yourself",
                            fontSize = 20.sp,
                            fontWeight = FontWeight.Bold,
                            color = MaterialTheme.colorScheme.onBackground
                        )
                        Text(
                            text = "Your name personalizes morning TTS voice alarms and milestone certificates.",
                            fontSize = 13.sp,
                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                            modifier = Modifier.padding(top = 4.dp, bottom = 16.dp)
                        )

                        OutlinedTextField(
                            value = fullName,
                            onValueChange = { fullName = it; errorMessage = null },
                            label = { Text("Full Name *") },
                            placeholder = { Text("e.g. Aarav Sharma") },
                            singleLine = true,
                            modifier = Modifier.fillMaxWidth(),
                            shape = RoundedCornerShape(12.dp)
                        )

                        Spacer(modifier = Modifier.height(14.dp))

                        OutlinedTextField(
                            value = schoolName,
                            onValueChange = { schoolName = it; errorMessage = null },
                            label = { Text("School Name *") },
                            placeholder = { Text("e.g. Kendriya Vidyalaya") },
                            singleLine = true,
                            modifier = Modifier.fillMaxWidth(),
                            shape = RoundedCornerShape(12.dp)
                        )

                        Spacer(modifier = Modifier.height(14.dp))

                        OutlinedTextField(
                            value = dob,
                            onValueChange = {},
                            readOnly = true,
                            enabled = false,
                            label = { Text("Date of Birth (Tap to select)") },
                            modifier = Modifier
                                .fillMaxWidth()
                                .clickable { datePickerDialog.show() },
                            shape = RoundedCornerShape(12.dp),
                            colors = OutlinedTextFieldDefaults.colors(
                                disabledTextColor = MaterialTheme.colorScheme.onBackground,
                                disabledBorderColor = MaterialTheme.colorScheme.outline,
                                disabledLabelColor = MaterialTheme.colorScheme.primary
                            )
                        )

                        Spacer(modifier = Modifier.height(18.dp))

                        Text(
                            text = "Target Board Percentage: $targetPercentage%+",
                            fontWeight = FontWeight.SemiBold,
                            fontSize = 15.sp,
                            color = MaterialTheme.colorScheme.onBackground
                        )
                        Spacer(modifier = Modifier.height(8.dp))
                        FlowRow(
                            horizontalArrangement = Arrangement.spacedBy(8.dp),
                            verticalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            listOf(85, 90, 95, 98).forEach { pct ->
                                FilterChip(
                                    selected = targetPercentage == pct,
                                    onClick = { targetPercentage = pct },
                                    label = {
                                        Text(
                                            text = "$pct%+",
                                            maxLines = 1,
                                            softWrap = false
                                        )
                                    }
                                )
                            }
                        }
                    }

                    2 -> Column {
                        Text(
                            text = "Select Your CBSE Class 10 Stream",
                            fontSize = 20.sp,
                            fontWeight = FontWeight.Bold,
                            color = MaterialTheme.colorScheme.onBackground
                        )
                        Text(
                            text = "We tailor your CBT mock papers, formula sheets, and syllabus weights.",
                            fontSize = 13.sp,
                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                            modifier = Modifier.padding(top = 4.dp, bottom = 16.dp)
                        )

                        Text(
                            text = "Mathematics Stream",
                            fontWeight = FontWeight.SemiBold,
                            fontSize = 15.sp
                        )
                        Spacer(modifier = Modifier.height(8.dp))
                        FlowRow(
                            horizontalArrangement = Arrangement.spacedBy(8.dp),
                            verticalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            listOf("Standard (041)", "Basic (241)").forEach { stream ->
                                FilterChip(
                                    selected = mathStream == stream,
                                    onClick = { mathStream = stream },
                                    label = { Text(stream, maxLines = 1, softWrap = false) }
                                )
                            }
                        }

                        Spacer(modifier = Modifier.height(16.dp))

                        Text(
                            text = "Hindi Course (हिंदी पाठ्यक्रम)",
                            fontWeight = FontWeight.SemiBold,
                            fontSize = 15.sp
                        )
                        Spacer(modifier = Modifier.height(8.dp))
                        FlowRow(
                            horizontalArrangement = Arrangement.spacedBy(8.dp),
                            verticalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            listOf("Course A" to "Course A (क्षितिज)", "Course B" to "Course B (स्पर्श)").forEach { (value, label) ->
                                FilterChip(
                                    selected = hindiCourse == value,
                                    onClick = { hindiCourse = value },
                                    label = { Text(label, maxLines = 1, softWrap = false) }
                                )
                            }
                        }

                        Spacer(modifier = Modifier.height(16.dp))

                        Text(
                            text = "Optional / Skill Subject",
                            fontWeight = FontWeight.SemiBold,
                            fontSize = 15.sp
                        )
                        Spacer(modifier = Modifier.height(8.dp))
                        FlowRow(
                            horizontalArrangement = Arrangement.spacedBy(8.dp),
                            verticalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            listOf("AI (417)", "Sanskrit", "None").forEach { opt ->
                                FilterChip(
                                    selected = optionalSubject == opt,
                                    onClick = { optionalSubject = opt },
                                    label = { Text(opt, maxLines = 1, softWrap = false) }
                                )
                            }
                        }

                        Spacer(modifier = Modifier.height(16.dp))

                        Text(
                            text = "Preferred Language / भाषा",
                            fontWeight = FontWeight.SemiBold,
                            fontSize = 15.sp
                        )
                        Spacer(modifier = Modifier.height(8.dp))
                        FlowRow(
                            horizontalArrangement = Arrangement.spacedBy(8.dp),
                            verticalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            FilterChip(
                                selected = preferredLang == "en",
                                onClick = { preferredLang = "en" },
                                label = { Text("English", maxLines = 1, softWrap = false) }
                            )
                            FilterChip(
                                selected = preferredLang == "hi",
                                onClick = { preferredLang = "hi" },
                                label = { Text("हिंदी / Hinglish", maxLines = 1, softWrap = false) }
                            )
                        }
                    }

                    else -> Column {
                        Text(
                            text = "Daily Study Goal & Reminders",
                            fontSize = 20.sp,
                            fontWeight = FontWeight.Bold,
                            color = MaterialTheme.colorScheme.onBackground
                        )
                        Text(
                            text = "Configure your daily study blocks and wake-up/evening revision alarms.",
                            fontSize = 13.sp,
                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                            modifier = Modifier.padding(top = 4.dp, bottom = 16.dp)
                        )

                        Text(
                            text = "Daily Study Target",
                            fontWeight = FontWeight.SemiBold,
                            fontSize = 15.sp
                        )
                        Spacer(modifier = Modifier.height(8.dp))
                        FlowRow(
                            horizontalArrangement = Arrangement.spacedBy(8.dp),
                            verticalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            listOf(120 to "2 Hours", 180 to "3 Hours", 240 to "4 Hours", 300 to "5 Hours").forEach { (mins, label) ->
                                FilterChip(
                                    selected = dailyGoalMinutes == mins,
                                    onClick = { dailyGoalMinutes = mins },
                                    label = { Text(label, maxLines = 1, softWrap = false) }
                                )
                            }
                        }

                        Spacer(modifier = Modifier.height(16.dp))

                        Text(
                            text = "Reminder Times",
                            fontWeight = FontWeight.SemiBold,
                            fontSize = 15.sp
                        )
                        Spacer(modifier = Modifier.height(8.dp))
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(10.dp)
                        ) {
                            OutlinedButton(
                                onClick = {
                                    val parts = morningReminder.split(":")
                                    TimePickerDialog(
                                        context,
                                        { _, h, m -> morningReminder = String.format("%02d:%02d", h, m) },
                                        parts.getOrNull(0)?.toIntOrNull() ?: 6,
                                        parts.getOrNull(1)?.toIntOrNull() ?: 45,
                                        false
                                    ).show()
                                },
                                modifier = Modifier
                                    .weight(1f)
                                    .defaultMinSize(minHeight = 48.dp),
                                shape = RoundedCornerShape(12.dp)
                            ) {
                                Text(
                                    text = "☀️ $morningReminder",
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis
                                )
                            }
                            OutlinedButton(
                                onClick = {
                                    val parts = eveningReminder.split(":")
                                    TimePickerDialog(
                                        context,
                                        { _, h, m -> eveningReminder = String.format("%02d:%02d", h, m) },
                                        parts.getOrNull(0)?.toIntOrNull() ?: 19,
                                        parts.getOrNull(1)?.toIntOrNull() ?: 0,
                                        false
                                    ).show()
                                },
                                modifier = Modifier
                                    .weight(1f)
                                    .defaultMinSize(minHeight = 48.dp),
                                shape = RoundedCornerShape(12.dp)
                            ) {
                                Text(
                                    text = "🌙 $eveningReminder",
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis
                                )
                            }
                        }

                        Spacer(modifier = Modifier.height(16.dp))

                        Text(
                            text = "Choose Study Avatar",
                            fontWeight = FontWeight.SemiBold,
                            fontSize = 15.sp
                        )
                        Spacer(modifier = Modifier.height(8.dp))
                        FlowRow(
                            horizontalArrangement = Arrangement.spacedBy(8.dp),
                            verticalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            listOf("🎓", "⚡", "🚀", "🦁", "🦉", "🌟").forEach { av ->
                                FilterChip(
                                    selected = selectedAvatar == av,
                                    onClick = { selectedAvatar = av },
                                    label = { Text(av, fontSize = 18.sp) }
                                )
                            }
                        }
                    }
                }
            }

            Spacer(modifier = Modifier.height(28.dp))

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                if (currentStep > 1) {
                    OutlinedButton(
                        onClick = {
                            errorMessage = null
                            currentStep -= 1
                        },
                        shape = RoundedCornerShape(14.dp),
                        modifier = Modifier
                            .weight(1f)
                            .height(52.dp)
                    ) {
                        Text("← Back", maxLines = 1)
                    }
                }

                Button(
                    onClick = {
                        when (currentStep) {
                            1 -> {
                                if (fullName.trim().isEmpty()) {
                                    errorMessage = "Please enter your full name."
                                    return@Button
                                }
                                if (schoolName.trim().isEmpty()) {
                                    errorMessage = "Please enter your school name."
                                    return@Button
                                }
                                errorMessage = null
                                currentStep = 2
                            }
                            2 -> {
                                errorMessage = null
                                currentStep = 3
                            }
                            else -> {
                                val profile = UserProfile(
                                    fullName = fullName.trim(),
                                    dateOfBirth = dob,
                                    className = "Class 10th",
                                    section = "A",
                                    schoolName = schoolName.trim(),
                                    preferredLanguage = preferredLang,
                                    dailyStudyGoalMinutes = dailyGoalMinutes,
                                    hindiCourse = hindiCourse,
                                    studyStreak = 0,
                                    isOnboarded = true,
                                    targetPercentage = targetPercentage,
                                    mathStream = mathStream,
                                    optionalSubject = optionalSubject,
                                    morningReminderTime = morningReminder,
                                    eveningReminderTime = eveningReminder,
                                    xpPoints = 50,
                                    streakShields = 2
                                )
                                onSaveProfile(profile)
                            }
                        }
                    },
                    shape = RoundedCornerShape(14.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = RoyalBlue),
                    modifier = Modifier
                        .weight(if (currentStep > 1) 1.5f else 1f)
                        .height(52.dp)
                ) {
                    Text(
                        text = if (currentStep < 3) "Continue →" else "Launch Dashboard →",
                        fontSize = 15.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color.White,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }
            }

            Spacer(modifier = Modifier.height(24.dp))
        }
    }
}
