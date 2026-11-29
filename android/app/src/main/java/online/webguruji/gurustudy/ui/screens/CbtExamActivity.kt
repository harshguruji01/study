package online.webguruji.gurustudy.ui.screens

import android.app.assist.AssistContent
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.text.selection.DisableSelection
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.itemsIndexed
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import online.webguruji.gurustudy.data.model.*
import online.webguruji.gurustudy.data.repository.CbtPaperGenerator
import online.webguruji.gurustudy.data.repository.StudyRepository
import online.webguruji.gurustudy.security.DeviceSecurityChecker
import online.webguruji.gurustudy.security.DisplayIntegrityMonitor
import online.webguruji.gurustudy.security.ExamFocusGuard
import online.webguruji.gurustudy.security.ForensicWatermarkOverlay
import online.webguruji.gurustudy.security.SecureWindowManager
import online.webguruji.gurustudy.security.StrikeAction
import online.webguruji.gurustudy.ui.components.SafeSingleLineBadge
import online.webguruji.gurustudy.ui.theme.EmeraldGreen
import online.webguruji.gurustudy.ui.theme.GuruStudyTheme
import online.webguruji.gurustudy.ui.theme.RoyalBlue
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import java.util.UUID

/**
 * Vol 1 Prompts 16, 17, 18, 19, 20:
 * Full 80-Mark CBSE Pattern CBT Exam Engine, Palette Drawer, Assertion-Reason & Case Study,
 * Subjective Step-Marking Rubric, and Post-Test Weak-Chapter Heatmap.
 */
class CbtExamActivity : ComponentActivity() {

    private val focusGuard = ExamFocusGuard(maxStrikes = 3)
    private var displayMonitor: DisplayIntegrityMonitor? = null

    private var strikeBannerMessage by mutableStateOf<String?>(null)
    private var forceAutoSubmit by mutableStateOf(false)
    private var isExternalDisplayDetected by mutableStateOf(false)
    private var isMultiWindowBlocked by mutableStateOf(false)
    private var deviceSecurityBlockedReason by mutableStateOf<String?>(null)

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Vol 2 Prompts 51, 55, 58, 60: Enforce FLAG_SECURE, hide overlays, clear clipboard, harden views
        SecureWindowManager.enforceFlagSecure(this, true)
        SecureWindowManager.hideNonSystemOverlays(this, true)
        SecureWindowManager.hardenRootViewAgainstScreenScraping(window.decorView)
        ExamFocusGuard.clearClipboard(this)

        val subjectId = intent.getStringExtra("SUBJECT_ID") ?: "science"
        val totalMarks = intent.getIntExtra("TOTAL_MARKS", 80)
        val isOfficialSunday = intent.getBooleanExtra("IS_OFFICIAL_SUNDAY", false)
        val universalTestNum = intent.getIntExtra("UNIVERSAL_TEST_NUM", 0)

        val repository = StudyRepository(this)
        val attemptId = if (universalTestNum > 0) "universal_$universalTestNum" else UUID.randomUUID().toString()
        focusGuard.recordExamStart(attemptId)

        // Vol 2 Prompt 67/68/75: Block ranked Sunday exams on rooted/hooked/VPN-proxy devices
        if (isOfficialSunday) {
            val secReport = DeviceSecurityChecker.runFullCheck(this)
            if (!secReport.isSafeForRankedExam) {
                deviceSecurityBlockedReason = secReport.reasons.joinToString("\n• ", prefix = "Official Ranked Exam Blocked:\n• ")
            }
        }

        // Vol 2 Prompt 53: External / Virtual Display Monitor (scrcpy, Miracast, Chromecast)
        displayMonitor = DisplayIntegrityMonitor(this) { external ->
            isExternalDisplayDetected = external
        }.apply { start() }

        // Vol 2 Prompt 63: Deterministic per-student question shuffle (or Universal 50Q Test #1..#100)
        val rawQuestions = if (universalTestNum > 0) {
            CbtPaperGenerator.generateUniversal50Paper(repository.getSubjects(), universalTestNum)
        } else {
            CbtPaperGenerator.generate80MarkPaper(
                repository.getSubjects().find { it.id == subjectId } ?: repository.getSubjects().firstOrNull(),
                totalMarks
            )
        }
        val questions = if (universalTestNum > 0) rawQuestions else ExamFocusGuard.deterministicShuffle(rawQuestions, attemptId)

        val userProfile = repository.getUserProfile()
        val subject = repository.getSubjects().find { it.id == subjectId } ?: repository.getSubjects().firstOrNull()
        val examTitle = if (universalTestNum > 0) "Universal Mock #$universalTestNum" else (subject?.name ?: "CBSE Class 10")

        setContent {
            GuruStudyTheme(
                themeMode = repository.getThemeMode(),
                darkTheme = repository.isDarkMode(),
                accent = repository.getAccentColor(),
                fontScale = repository.getFontSizeScale()
            ) {
                DisableSelection {
                    Box(modifier = Modifier.fillMaxSize()) {
                        when {
                            deviceSecurityBlockedReason != null -> {
                                SecurityLockOverlay(
                                    title = "🔒 Device Integrity Check Failed",
                                    message = deviceSecurityBlockedReason!!,
                                    onExit = { finish() }
                                )
                            }
                            isExternalDisplayDetected -> {
                                SecurityLockOverlay(
                                    title = "🖥️ External Display / Mirroring Detected",
                                    message = "Disconnect Chromecast, Miracast, USB display, or screen mirroring (scrcpy/TeamViewer) to resume your exam.",
                                    onExit = { finish() }
                                )
                            }
                            isMultiWindowBlocked -> {
                                SecurityLockOverlay(
                                    title = "🚫 Split-Screen / Multi-Window Blocked",
                                    message = "Exit Split-Screen or Freeform Window mode to continue your CBT Mock Exam.",
                                    onExit = { finish() }
                                )
                            }
                            else -> {
                                CbtExamScreen(
                                    subjectName = examTitle,
                                    totalMarks = totalMarks,
                                    isOfficialSunday = isOfficialSunday,
                                    questions = questions,
                                    repository = repository,
                                    externalForceAutoSubmit = forceAutoSubmit,
                                    strikeWarning = strikeBannerMessage,
                                    onDismissStrikeWarning = { strikeBannerMessage = null },
                                    onExit = {
                                        ExamFocusGuard.tryStopLockTask(this@CbtExamActivity)
                                        finish()
                                    }
                                )
                            }
                        }

                        // Vol 2 Prompt 54: Dynamic Forensic Watermarking Overlay
                        ForensicWatermarkOverlay(
                            studentIdentifier = "${userProfile.fullName}_${userProfile.schoolName}"
                        )
                    }
                }
            }
        }
    }

    override fun onResume() {
        super.onResume()
        ExamFocusGuard.clearClipboard(this)
        isMultiWindowBlocked = isInMultiWindowMode
        val awayMs = focusGuard.onAppResumed()
        if (awayMs > 1500 && focusGuard.strikeCount == 1) {
            strikeBannerMessage = "⚠️ Strike 1/3: App switching detected (${awayMs / 1000}s away). Stay inside GuruStudy!"
        }
    }

    override fun onUserLeaveHint() {
        super.onUserLeaveHint()
        handleFocusViolation("app_switch_user_leave")
    }

    override fun onMultiWindowModeChanged(isInMultiWindowMode: Boolean, newConfig: android.content.res.Configuration) {
        super.onMultiWindowModeChanged(isInMultiWindowMode, newConfig)
        isMultiWindowBlocked = isInMultiWindowMode
        if (isInMultiWindowMode) {
            handleFocusViolation("split_screen_attempted")
        }
    }

    private fun handleFocusViolation(reason: String) {
        when (focusGuard.onAppLeftOrFocusLost(reason)) {
            StrikeAction.STRIKE_1_WARNING -> {
                strikeBannerMessage = "⚠️ Strike 1/3: Do not leave the exam screen (ChatGPT/Gemini/Browser switching is logged)."
            }
            StrikeAction.STRIKE_2_FINAL_WARNING -> {
                strikeBannerMessage = "🚨 FINAL WARNING (Strike 2/3): Next app switch will auto-submit your exam!"
            }
            StrikeAction.STRIKE_3_AUTO_SUBMIT -> {
                strikeBannerMessage = "🔒 Strike 3/3: Exam auto-submitted due to repeated app switching."
                forceAutoSubmit = true
            }
            StrikeAction.NONE -> {}
        }
    }

    // Vol 2 Prompt 55: Block Google Assistant, Gemini Overlay & Circle-to-Search Assist payloads
    override fun onProvideAssistContent(outContent: AssistContent?) {
        outContent?.structuredData = "{}"
    }

    override fun onProvideAssistData(data: Bundle?) {
        data?.clear()
    }

    override fun onDestroy() {
        displayMonitor?.stop()
        super.onDestroy()
    }
}

@Composable
private fun SecurityLockOverlay(
    title: String,
    message: String,
    onExit: () -> Unit
) {
    Surface(
        color = Color(0xFF0F172A),
        modifier = Modifier.fillMaxSize()
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(24.dp),
            verticalArrangement = Arrangement.Center,
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Text(title, fontSize = 20.sp, fontWeight = FontWeight.Bold, color = Color(0xFFFCA5A5), textAlign = TextAlign.Center)
            Spacer(modifier = Modifier.height(12.dp))
            Text(message, fontSize = 14.sp, color = Color.White, textAlign = TextAlign.Center)
            Spacer(modifier = Modifier.height(24.dp))
            Button(onClick = onExit, colors = ButtonDefaults.buttonColors(containerColor = Color(0xFFEF4444))) {
                Text("Exit Exam", color = Color.White)
            }
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class, ExperimentalLayoutApi::class)
@Composable
fun CbtExamScreen(
    subjectName: String,
    totalMarks: Int,
    isOfficialSunday: Boolean,
    questions: List<CbtQuestion>,
    repository: StudyRepository,
    externalForceAutoSubmit: Boolean = false,
    strikeWarning: String? = null,
    onDismissStrikeWarning: () -> Unit = {},
    onExit: () -> Unit
) {
    val drawerState = rememberDrawerState(initialValue = DrawerValue.Closed)
    val scope = rememberCoroutineScope()

    var currentIndex by remember { mutableIntStateOf(0) }
    val selectedAnswers = remember { mutableStateMapOf<String, Int>() }
    val visitedIds = remember { mutableStateSetOf<String>().apply { questions.firstOrNull()?.let { add(it.id) } } }
    val markedForReviewIds = remember { mutableStateSetOf<String>() }
    val rubricChecked = remember { mutableStateMapOf<String, MutableSet<Int>>() }

    var remainingSeconds by remember { mutableIntStateOf(if (totalMarks == 80) 180 * 60 else if (totalMarks == 40) 90 * 60 else 45 * 60) }
    var phase by remember { mutableStateOf("EXAM") } // "EXAM", "RUBRIC", "REPORT"
    var showSubmitConfirm by remember { mutableStateOf(false) }
    var paletteSectionFilter by remember { mutableStateOf("All") }

    val startMillis = remember { System.currentTimeMillis() }

    if (strikeWarning != null) {
        AlertDialog(
            onDismissRequest = onDismissStrikeWarning,
            title = { Text("🛡️ Exam Security Warning", fontWeight = FontWeight.Bold, color = Color(0xFFDC2626)) },
            text = { Text(strikeWarning, fontSize = 14.sp) },
            confirmButton = {
                Button(onClick = onDismissStrikeWarning) { Text("I Understand") }
            }
        )
    }

    LaunchedEffect(phase) {
        while (phase == "EXAM" && remainingSeconds > 0) {
            delay(1000L)
            remainingSeconds -= 1
        }
        if (phase == "EXAM" && remainingSeconds == 0) {
            phase = if (questions.any { it.rubricSteps.isNotEmpty() }) "RUBRIC" else "REPORT"
        }
    }

    val currentQ = questions.getOrNull(currentIndex)
    LaunchedEffect(currentIndex) {
        currentQ?.let { visitedIds.add(it.id) }
    }

    fun getPaletteState(q: CbtQuestion): QuestionPaletteState {
        val isAnswered = selectedAnswers.containsKey(q.id) || (q.rubricSteps.isNotEmpty() && visitedIds.contains(q.id) && markedForReviewIds.contains(q.id).not() && q.id != currentQ?.id)
        val isMarked = markedForReviewIds.contains(q.id)
        val isVisited = visitedIds.contains(q.id)
        return when {
            isAnswered && isMarked -> QuestionPaletteState.ANSWERED_AND_MARKED
            isMarked -> QuestionPaletteState.MARKED_FOR_REVIEW
            selectedAnswers.containsKey(q.id) -> QuestionPaletteState.ANSWERED
            isVisited -> QuestionPaletteState.VISITED_UNANSWERED
            else -> QuestionPaletteState.NOT_VISITED
        }
    }

    fun finalizeAndSaveReport() {
        var obtained = 0.0
        var total = 0.0
        val todayStr = SimpleDateFormat("yyyy-MM-dd", Locale.getDefault()).format(Date())
        questions.forEach { q ->
            total += q.maxMarks
            if (q.type == CbtQuestionType.MCQ || q.type == CbtQuestionType.ASSERTION_REASON || q.type == CbtQuestionType.CASE_STUDY) {
                val chosen = selectedAnswers[q.id]
                if (chosen == q.correctOptionIndex) {
                    obtained += q.maxMarks
                } else {
                    // Auto-capture into MistakeVault (Prompt 26)
                    val wrongText = if (chosen != null && chosen in q.options.indices) q.options[chosen] else "Unanswered"
                    val correctText = q.options.getOrNull(q.correctOptionIndex) ?: ""
                    repository.addMistake(
                        MistakeItem(
                            id = UUID.randomUUID().toString(),
                            subjectName = q.subjectName,
                            chapterTitle = q.chapterTitle,
                            questionText = q.questionText,
                            selectedWrongAnswer = wrongText,
                            correctAnswer = correctText,
                            explanation = q.modelAnswer,
                            dateAdded = todayStr
                        )
                    )
                }
            } else {
                val checkedIndices = rubricChecked[q.id].orEmpty()
                q.rubricSteps.forEachIndexed { idx, step ->
                    if (checkedIndices.contains(idx)) obtained += step.marks
                }
            }
        }
        val elapsedSec = ((System.currentTimeMillis() - startMillis) / 1000L).toInt().coerceAtLeast(1)
        val acc = ((obtained / total.coerceAtLeast(1.0)) * 100.0).toInt().coerceIn(0, 100)
        repository.addMockTestRecord(
            MockTestRecord(
                id = UUID.randomUUID().toString(),
                title = if (subjectName.startsWith("Universal Mock #")) subjectName else if (isOfficialSunday) "Sunday All-India Mock" else "$subjectName ${totalMarks}M CBT",
                subjectName = subjectName,
                scoreObtained = obtained,
                totalMarks = total,
                accuracyPercent = acc,
                avgSecondsPerQuestion = (elapsedSec / questions.size.coerceAtLeast(1)).coerceAtLeast(1),
                timestampMillis = System.currentTimeMillis(),
                isFlagged = false,
                verifiedFairPlay = true
            )
        )
        phase = "REPORT"
    }

    LaunchedEffect(externalForceAutoSubmit) {
        if (externalForceAutoSubmit && phase == "EXAM") {
            finalizeAndSaveReport()
        }
    }

    if (showSubmitConfirm) {
        val answeredCount = selectedAnswers.size
        AlertDialog(
            onDismissRequest = { showSubmitConfirm = false },
            title = { Text("Submit CBT Mock Exam?", fontWeight = FontWeight.Bold) },
            text = {
                Text("Answered Objective: $answeredCount • Marked for Review: ${markedForReviewIds.size} • Total Questions: ${questions.size}.\n\nNext step: Self-evaluate subjective answers with the CBSE Step-Marking Rubric.")
            },
            confirmButton = {
                Button(onClick = {
                    showSubmitConfirm = false
                    if (questions.any { it.rubricSteps.isNotEmpty() }) {
                        phase = "RUBRIC"
                    } else {
                        finalizeAndSaveReport()
                    }
                }) { Text("Submit Exam") }
            },
            dismissButton = {
                TextButton(onClick = { showSubmitConfirm = false }) { Text("Continue Test") }
            }
        )
    }

    when (phase) {
        "EXAM" -> {
            ModalNavigationDrawer(
                drawerState = drawerState,
                drawerContent = {
                    ModalDrawerSheet(modifier = Modifier.width(300.dp)) {
                        Column(modifier = Modifier.padding(16.dp)) {
                            Text("Question Palette", fontSize = 18.sp, fontWeight = FontWeight.Bold)
                            Spacer(modifier = Modifier.height(8.dp))
                            LazyRow(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                                items(listOf("All", "A", "B", "C", "D", "E")) { sec ->
                                    FilterChip(
                                        selected = paletteSectionFilter == sec,
                                        onClick = { paletteSectionFilter = sec },
                                        label = { Text(if (sec == "All") "All" else "Sec $sec", maxLines = 1) }
                                    )
                                }
                            }
                            Spacer(modifier = Modifier.height(10.dp))
                            val filtered = questions.mapIndexed { idx, q -> idx to q }
                                .filter { paletteSectionFilter == "All" || it.second.section == paletteSectionFilter }
                            LazyVerticalGrid(
                                columns = GridCells.Fixed(5),
                                verticalArrangement = Arrangement.spacedBy(8.dp),
                                horizontalArrangement = Arrangement.spacedBy(8.dp),
                                modifier = Modifier.weight(1f)
                            ) {
                                itemsIndexed(filtered) { _, (origIdx, q) ->
                                    val st = getPaletteState(q)
                                    val bg = when (st) {
                                        QuestionPaletteState.ANSWERED -> EmeraldGreen
                                        QuestionPaletteState.VISITED_UNANSWERED -> Color(0xFFEF4444)
                                        QuestionPaletteState.MARKED_FOR_REVIEW -> Color(0xFF7C3AED)
                                        QuestionPaletteState.ANSWERED_AND_MARKED -> Color(0xFF5B21B6)
                                        QuestionPaletteState.NOT_VISITED -> Color(0xFFCBD5E1)
                                    }
                                    Box(
                                        contentAlignment = Alignment.Center,
                                        modifier = Modifier
                                            .size(44.dp)
                                            .background(bg, RoundedCornerShape(10.dp))
                                            .clickable {
                                                currentIndex = origIdx
                                                scope.launch { drawerState.close() }
                                            }
                                    ) {
                                        Text(
                                            text = "${origIdx + 1}",
                                            color = if (st == QuestionPaletteState.NOT_VISITED) Color.Black else Color.White,
                                            fontWeight = FontWeight.Bold,
                                            fontSize = 13.sp
                                        )
                                        if (st == QuestionPaletteState.ANSWERED_AND_MARKED) {
                                            Box(
                                                modifier = Modifier
                                                    .align(Alignment.TopEnd)
                                                    .padding(4.dp)
                                                    .size(8.dp)
                                                    .background(EmeraldGreen, CircleShape)
                                            )
                                        }
                                    }
                                }
                            }
                            Spacer(modifier = Modifier.height(10.dp))
                            Button(
                                onClick = {
                                    scope.launch { drawerState.close() }
                                    showSubmitConfirm = true
                                },
                                colors = ButtonDefaults.buttonColors(containerColor = RoyalBlue),
                                modifier = Modifier.fillMaxWidth()
                            ) {
                                Text("Finish & Submit", color = Color.White)
                            }
                        }
                    }
                }
            ) {
                Scaffold(
                    topBar = {
                        val hrs = remainingSeconds / 3600
                        val mins = (remainingSeconds % 3600) / 60
                        val secs = remainingSeconds % 60
                        TopAppBar(
                            title = {
                                Column {
                                    Text(
                                        text = "$subjectName CBT (${totalMarks}M)",
                                        fontSize = 15.sp,
                                        fontWeight = FontWeight.Bold,
                                        color = Color.White,
                                        maxLines = 1,
                                        overflow = TextOverflow.Ellipsis
                                    )
                                    Text(
                                        text = String.format("⏱ %02d:%02d:%02d left", hrs, mins, secs),
                                        fontSize = 12.sp,
                                        color = Color(0xFFFDE68A),
                                        maxLines = 1
                                    )
                                }
                            },
                            navigationIcon = {
                                IconButton(onClick = { scope.launch { drawerState.open() } }) {
                                    Text("☰", fontSize = 20.sp, color = Color.White)
                                }
                            },
                            actions = {
                                TextButton(onClick = { showSubmitConfirm = true }) {
                                    Text("Submit", color = Color.White, fontWeight = FontWeight.Bold)
                                }
                            },
                            colors = TopAppBarDefaults.topAppBarColors(containerColor = RoyalBlue)
                        )
                    }
                ) { paddingValues ->
                    if (currentQ != null) {
                        Column(
                            modifier = Modifier
                                .fillMaxSize()
                                .padding(paddingValues)
                                .padding(16.dp)
                        ) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                SafeSingleLineBadge(
                                    text = "Q${currentIndex + 1}/${questions.size} • Sec ${currentQ.section}",
                                    containerColor = Color(0xFFDBEAFE),
                                    contentColor = RoyalBlue
                                )
                                SafeSingleLineBadge(
                                    text = "${currentQ.maxMarks} Marks • ${currentQ.chapterTitle}",
                                    containerColor = Color(0xFFEDE9FE),
                                    contentColor = Color(0xFF5B21B6),
                                    modifier = Modifier.padding(start = 8.dp)
                                )
                            }

                            Spacer(modifier = Modifier.height(12.dp))

                            // Case Study Pinned Top Passage (Prompt 18)
                            if (currentQ.type == CbtQuestionType.CASE_STUDY && currentQ.casePassage.isNotBlank()) {
                                Card(
                                    shape = RoundedCornerShape(12.dp),
                                    colors = CardDefaults.cardColors(containerColor = Color(0xFFFEF3C7)),
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .heightIn(max = 150.dp)
                                ) {
                                    Column(
                                        modifier = Modifier
                                            .verticalScroll(rememberScrollState())
                                            .padding(12.dp)
                                    ) {
                                        Text(
                                            text = currentQ.casePassage,
                                            fontSize = 13.sp,
                                            color = Color(0xFF451A03)
                                        )
                                    }
                                }
                                Spacer(modifier = Modifier.height(10.dp))
                            }

                            Column(
                                modifier = Modifier
                                    .weight(1f)
                                    .verticalScroll(rememberScrollState()),
                                verticalArrangement = Arrangement.spacedBy(10.dp)
                            ) {
                                if (currentQ.type == CbtQuestionType.ASSERTION_REASON) {
                                    Card(
                                        shape = RoundedCornerShape(12.dp),
                                        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                                    ) {
                                        Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                                            Text("Assertion (A): ${currentQ.assertionText}", fontWeight = FontWeight.Bold, fontSize = 14.sp)
                                            Text("Reason (R): ${currentQ.reasonText}", fontWeight = FontWeight.Medium, fontSize = 14.sp)
                                        }
                                    }
                                } else {
                                    Text(
                                        text = currentQ.questionText,
                                        fontSize = 15.sp,
                                        fontWeight = FontWeight.SemiBold,
                                        color = MaterialTheme.colorScheme.onBackground
                                    )
                                }

                                if (currentQ.options.isNotEmpty()) {
                                    currentQ.options.forEachIndexed { optIdx, optText ->
                                        val isSelected = selectedAnswers[currentQ.id] == optIdx
                                        Card(
                                            shape = RoundedCornerShape(12.dp),
                                            colors = CardDefaults.cardColors(
                                                containerColor = if (isSelected) Color(0xFFDBEAFE) else MaterialTheme.colorScheme.surface
                                            ),
                                            border = BorderStroke(
                                                width = if (isSelected) 2.dp else 1.dp,
                                                color = if (isSelected) RoyalBlue else MaterialTheme.colorScheme.outlineVariant
                                            ),
                                            modifier = Modifier
                                                .fillMaxWidth()
                                                .clickable { selectedAnswers[currentQ.id] = optIdx }
                                        ) {
                                            Row(
                                                modifier = Modifier.padding(12.dp),
                                                verticalAlignment = Alignment.CenterVertically
                                            ) {
                                                RadioButton(
                                                    selected = isSelected,
                                                    onClick = { selectedAnswers[currentQ.id] = optIdx }
                                                )
                                                Spacer(modifier = Modifier.width(8.dp))
                                                Text(
                                                    text = optText,
                                                    fontSize = 14.sp,
                                                    color = MaterialTheme.colorScheme.onSurface,
                                                    modifier = Modifier.weight(1f)
                                                )
                                            }
                                        }
                                    }
                                } else {
                                    Surface(
                                        shape = RoundedCornerShape(12.dp),
                                        color = MaterialTheme.colorScheme.surfaceVariant,
                                        modifier = Modifier.fillMaxWidth()
                                    ) {
                                        Text(
                                            text = "📝 Write your step-by-step solution in your physical board notebook. You will grade it using the official CBSE Step-Marking Rubric after submitting.",
                                            fontSize = 13.sp,
                                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                                            modifier = Modifier.padding(14.dp)
                                        )
                                    }
                                }
                            }

                            Spacer(modifier = Modifier.height(10.dp))

                            // Action Controls
                            FlowRow(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.spacedBy(8.dp),
                                verticalArrangement = Arrangement.spacedBy(8.dp)
                            ) {
                                OutlinedButton(
                                    onClick = { if (currentIndex > 0) currentIndex -= 1 },
                                    enabled = currentIndex > 0,
                                    modifier = Modifier.defaultMinSize(minHeight = 44.dp)
                                ) { Text("← Prev", maxLines = 1) }

                                OutlinedButton(
                                    onClick = {
                                        selectedAnswers.remove(currentQ.id)
                                        markedForReviewIds.remove(currentQ.id)
                                    },
                                    modifier = Modifier.defaultMinSize(minHeight = 44.dp)
                                ) { Text("Clear", maxLines = 1) }

                                OutlinedButton(
                                    onClick = {
                                        if (markedForReviewIds.contains(currentQ.id)) {
                                            markedForReviewIds.remove(currentQ.id)
                                        } else {
                                            markedForReviewIds.add(currentQ.id)
                                        }
                                    },
                                    modifier = Modifier.defaultMinSize(minHeight = 44.dp)
                                ) {
                                    Text(
                                        if (markedForReviewIds.contains(currentQ.id)) "★ Marked" else "☆ Review",
                                        maxLines = 1
                                    )
                                }

                                Button(
                                    onClick = {
                                        if (currentIndex < questions.lastIndex) {
                                            currentIndex += 1
                                        } else {
                                            showSubmitConfirm = true
                                        }
                                    },
                                    colors = ButtonDefaults.buttonColors(containerColor = EmeraldGreen),
                                    modifier = Modifier.defaultMinSize(minHeight = 44.dp)
                                ) {
                                    Text(
                                        if (currentIndex < questions.lastIndex) "Save & Next →" else "Submit",
                                        color = Color.White,
                                        maxLines = 1
                                    )
                                }
                            }
                        }
                    }
                }
            }
        }

        "RUBRIC" -> {
            // Prompt 19: Subjective Answer Self-Evaluation & Step-Marking Rubric
            val subjQuestions = remember(questions) { questions.filter { it.rubricSteps.isNotEmpty() } }
            Scaffold(
                topBar = {
                    TopAppBar(
                        title = { Text("CBSE Step-Marking Self-Evaluation", color = Color.White, fontSize = 16.sp, fontWeight = FontWeight.Bold) },
                        colors = TopAppBarDefaults.topAppBarColors(containerColor = RoyalBlue)
                    )
                }
            ) { paddingValues ->
                Column(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(paddingValues)
                        .padding(16.dp)
                ) {
                    Text(
                        text = "Check the CBSE marking-scheme steps you completed accurately in your notebook:",
                        fontSize = 13.sp,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    Spacer(modifier = Modifier.height(10.dp))
                    LazyColumn(
                        modifier = Modifier.weight(1f),
                        verticalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        items(subjQuestions) { q ->
                            val checkedSet = rubricChecked.getOrPut(q.id) { mutableSetOf() }
                            Card(
                                shape = RoundedCornerShape(14.dp),
                                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                            ) {
                                Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                                    Text("Sec ${q.section} (${q.maxMarks}M) • ${q.chapterTitle}", fontWeight = FontWeight.Bold, fontSize = 12.sp, color = RoyalBlue)
                                    Text(q.questionText, fontSize = 13.5.sp, fontWeight = FontWeight.SemiBold)
                                    Text("Model Answer: ${q.modelAnswer}", fontSize = 12.sp, color = Color(0xFF065F46))
                                    HorizontalDivider(modifier = Modifier.padding(vertical = 4.dp))
                                    q.rubricSteps.forEachIndexed { idx, step ->
                                        var checked by remember(q.id, idx) { mutableStateOf(checkedSet.contains(idx)) }
                                        Row(
                                            verticalAlignment = Alignment.CenterVertically,
                                            modifier = Modifier
                                                .fillMaxWidth()
                                                .clickable {
                                                    checked = !checked
                                                    if (checked) checkedSet.add(idx) else checkedSet.remove(idx)
                                                }
                                        ) {
                                            Checkbox(
                                                checked = checked,
                                                onCheckedChange = {
                                                    checked = it
                                                    if (it) checkedSet.add(idx) else checkedSet.remove(idx)
                                                }
                                            )
                                            Text(
                                                text = "${step.label} (+${step.marks}m)",
                                                fontSize = 13.sp,
                                                modifier = Modifier.weight(1f)
                                            )
                                        }
                                    }
                                }
                            }
                        }
                    }
                    Spacer(modifier = Modifier.height(10.dp))
                    Button(
                        onClick = { finalizeAndSaveReport() },
                        colors = ButtonDefaults.buttonColors(containerColor = EmeraldGreen),
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(50.dp)
                    ) {
                        Text("Generate Diagnostic Report →", color = Color.White, fontWeight = FontWeight.Bold)
                    }
                }
            }
        }

        else -> {
            // Prompt 20: Instant Post-Test Diagnostic Report & Weak-Chapter Heatmap
            val latest = remember { repository.getAllMockTestRecords().firstOrNull() }
            val chapterStats = remember {
                questions.groupBy { it.chapterTitle }.mapValues { (_, qs) ->
                    var got = 0.0
                    var tot = 0.0
                    qs.forEach { q ->
                        tot += q.maxMarks
                        if (q.options.isNotEmpty()) {
                            if (selectedAnswers[q.id] == q.correctOptionIndex) got += q.maxMarks
                        } else {
                            val checked = rubricChecked[q.id].orEmpty()
                            q.rubricSteps.forEachIndexed { idx, s -> if (checked.contains(idx)) got += s.marks }
                        }
                    }
                    ((got / tot.coerceAtLeast(1.0)) * 100.0).toInt()
                }
            }

            Scaffold(
                topBar = {
                    TopAppBar(
                        title = { Text("Post-Test Diagnostic Report", color = Color.White, fontWeight = FontWeight.Bold) },
                        colors = TopAppBarDefaults.topAppBarColors(containerColor = RoyalBlue)
                    )
                }
            ) { paddingValues ->
                Column(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(paddingValues)
                        .verticalScroll(rememberScrollState())
                        .padding(16.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    Card(
                        shape = RoundedCornerShape(16.dp),
                        colors = CardDefaults.cardColors(containerColor = RoyalBlue),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(modifier = Modifier.padding(18.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                            Text("FINAL SCORE", fontSize = 12.sp, color = Color(0xFFBAE6FD), fontWeight = FontWeight.Bold)
                            Text(
                                text = "${latest?.scoreObtained ?: 0.0} / ${latest?.totalMarks ?: totalMarks.toDouble()}",
                                fontSize = 30.sp,
                                fontWeight = FontWeight.Bold,
                                color = Color.White
                            )
                            Text(
                                text = "Accuracy: ${latest?.accuracyPercent ?: 0}% • Avg ${latest?.avgSecondsPerQuestion ?: 0}s / Q",
                                fontSize = 13.sp,
                                color = Color(0xFFE0F2FE)
                            )
                        }
                    }

                    Text("Weak-Chapter Heatmap", fontSize = 16.sp, fontWeight = FontWeight.Bold)
                    chapterStats.forEach { (ch, pct) ->
                        val (bg, fg, tag) = when {
                            pct < 50 -> Triple(Color(0xFFFFE4E6), Color(0xFF991B1B), "Needs Focus")
                            pct <= 75 -> Triple(Color(0xFFFEF3C7), Color(0xFF92400E), "Revise")
                            else -> Triple(Color(0xFFD1FAE5), Color(0xFF065F46), "Strong")
                        }
                        Card(
                            shape = RoundedCornerShape(12.dp),
                            colors = CardDefaults.cardColors(containerColor = bg),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .padding(12.dp),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Text(ch, fontWeight = FontWeight.SemiBold, color = fg, modifier = Modifier.weight(1f))
                                SafeSingleLineBadge("$pct% • $tag", Color.White.copy(alpha = 0.7f), fg)
                            }
                        }
                    }

                    Button(
                        onClick = onExit,
                        colors = ButtonDefaults.buttonColors(containerColor = RoyalBlue),
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(50.dp)
                    ) {
                        Text("Done & Return", color = Color.White, fontWeight = FontWeight.Bold)
                    }
                }
            }
        }
    }
}
