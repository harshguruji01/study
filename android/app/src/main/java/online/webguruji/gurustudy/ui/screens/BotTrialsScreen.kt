package online.webguruji.gurustudy.ui.screens

import android.content.Intent
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Paint
import android.graphics.pdf.PdfDocument
import android.net.Uri
import android.util.Base64
import android.widget.Toast
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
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
import kotlinx.coroutines.launch
import online.webguruji.gurustudy.ai.AiResponseResult
import online.webguruji.gurustudy.ai.GeminiAiHelper
import online.webguruji.gurustudy.data.model.McqQuestion
import online.webguruji.gurustudy.data.model.MistakeItem
import online.webguruji.gurustudy.data.model.NcertSubject
import online.webguruji.gurustudy.data.repository.StudyRepository
import online.webguruji.gurustudy.ui.components.EmptyStateCard
import online.webguruji.gurustudy.ui.components.SafeSingleLineBadge
import online.webguruji.gurustudy.ui.theme.EmeraldGreen
import online.webguruji.gurustudy.ui.theme.RoyalBlue
import java.io.ByteArrayOutputStream
import java.io.File
import java.io.FileOutputStream

/**
 * Vol 1 Prompts 22, 23, 24, 25:
 * Rapid-Fire Drill Bot, AI Mistake Fixer, Photo Doubt Solver, Custom Pre-Board Sample Paper Builder.
 */
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun BotTrialsHub(
    subjects: List<NcertSubject>,
    mistakes: List<MistakeItem>,
    repository: StudyRepository
) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val aiHelper = remember { GeminiAiHelper() }

    var activeBotMode by remember { mutableStateOf("DRILL") } // "DRILL", "FIXER", "PHOTO", "PAPER"

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Text(
            text = "🤖 GuruAI Bot Trials",
            fontSize = 18.sp,
            fontWeight = FontWeight.Bold,
            color = MaterialTheme.colorScheme.onBackground
        )

        LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            items(
                listOf(
                    "DRILL" to "⚡ Rapid-Fire Drill",
                    "FIXER" to "🩺 Mistake Fixer",
                    "PHOTO" to "📷 Photo Doubt",
                    "PAPER" to "📄 Paper Builder"
                )
            ) { (mode, label) ->
                FilterChip(
                    selected = activeBotMode == mode,
                    onClick = { activeBotMode = mode },
                    label = { Text(label, maxLines = 1, softWrap = false) }
                )
            }
        }

        when (activeBotMode) {
            "DRILL" -> {
                // Prompt 22: Rapid-Fire Drill Bot with Adaptive Difficulty
                val allMcqs = remember(subjects) {
                    subjects.flatMap { s -> s.books.flatMap { b -> b.chapters.flatMap { ch -> ch.mcqs.map { Triple(s.name, ch.title, it) } } } }.shuffled()
                }
                var idx by remember { mutableIntStateOf(0) }
                var consecutiveCorrect by remember { mutableIntStateOf(0) }
                var difficulty by remember { mutableStateOf("Board Standard") }
                var hintText by remember { mutableStateOf<String?>(null) }
                var feedbackText by remember { mutableStateOf<String?>(null) }

                val current = allMcqs.getOrNull(idx % allMcqs.size.coerceAtLeast(1))
                if (current == null) {
                    EmptyStateCard("⚡", "No Drill Questions", "Load NCERT syllabus data to start Rapid-Fire Drill.")
                } else {
                    val (subj, ch, mcq) = current
                    Card(
                        shape = RoundedCornerShape(16.dp),
                        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                    ) {
                        Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                SafeSingleLineBadge("Level: $difficulty", Color(0xFFEDE9FE), Color(0xFF5B21B6))
                                SafeSingleLineBadge("Streak: $consecutiveCorrect 🔥", Color(0xFFFEF3C7), Color(0xFF92400E))
                            }
                            Text("$subj • $ch", fontSize = 12.sp, color = RoyalBlue, fontWeight = FontWeight.SemiBold)
                            Text(mcq.question, fontSize = 15.sp, fontWeight = FontWeight.Bold)

                            mcq.options.forEachIndexed { optIdx, opt ->
                                OutlinedButton(
                                    onClick = {
                                        if (optIdx == mcq.correctIndex) {
                                            consecutiveCorrect += 1
                                            if (consecutiveCorrect >= 2) difficulty = "Exemplar / HOTS"
                                            repository.addXp(15)
                                            feedbackText = "✅ Correct! (+15 XP) ${mcq.explanation}"
                                            hintText = null
                                        } else {
                                            consecutiveCorrect = 0
                                            difficulty = "Board Standard"
                                            hintText = "💡 2-Line NCERT Hint: ${mcq.explanation.take(120)}"
                                            feedbackText = "❌ Try again or check the hint above!"
                                        }
                                    },
                                    shape = RoundedCornerShape(10.dp),
                                    modifier = Modifier.fillMaxWidth()
                                ) {
                                    Text(opt, modifier = Modifier.fillMaxWidth(), fontSize = 13.5.sp)
                                }
                            }

                            if (hintText != null) {
                                Surface(color = Color(0xFFFEF3C7), shape = RoundedCornerShape(10.dp), modifier = Modifier.fillMaxWidth()) {
                                    Text(hintText!!, fontSize = 12.5.sp, color = Color(0xFF92400E), modifier = Modifier.padding(10.dp))
                                }
                            }
                            if (feedbackText != null) {
                                Text(feedbackText!!, fontSize = 13.sp, color = RoyalBlue, fontWeight = FontWeight.Medium)
                            }

                            Button(
                                onClick = {
                                    idx += 1
                                    hintText = null
                                    feedbackText = null
                                },
                                colors = ButtonDefaults.buttonColors(containerColor = RoyalBlue),
                                modifier = Modifier.fillMaxWidth()
                            ) {
                                Text("Next Rapid-Fire Question →", color = Color.White)
                            }
                        }
                    }
                }
            }

            "FIXER" -> {
                // Prompt 23: AI Mistake Fixer & 5-Question Recovery Generator
                val recent5 = remember(mistakes) { mistakes.filter { !it.isConquered }.take(5) }
                var aiPlan by remember { mutableStateOf("") }
                var isLoading by remember { mutableStateOf(false) }

                Card(
                    shape = RoundedCornerShape(16.dp),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                ) {
                    Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                        Text("🩺 AI Mistake Fixer", fontSize = 16.sp, fontWeight = FontWeight.Bold)
                        Text(
                            text = "Analyzes your ${recent5.size} most recent unresolved mistakes and generates a targeted 5-question recovery drill.",
                            fontSize = 13.sp,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                        if (recent5.isEmpty()) {
                            Text("🎉 Zero unresolved mistakes! Take a mock test to test yourself.", fontSize = 13.sp, color = EmeraldGreen)
                        } else {
                            recent5.forEach { m ->
                                Surface(color = Color(0xFFFFE4E6), shape = RoundedCornerShape(8.dp), modifier = Modifier.fillMaxWidth()) {
                                    Text("• ${m.subjectName}: ${m.questionText}", fontSize = 12.sp, color = Color(0xFF881337), maxLines = 2, overflow = TextOverflow.Ellipsis, modifier = Modifier.padding(8.dp))
                                }
                            }
                            Button(
                                onClick = {
                                    isLoading = true
                                    scope.launch {
                                        val summary = recent5.joinToString("; ") { "${it.subjectName} (${it.chapterTitle}): ${it.questionText}" }
                                        val res = aiHelper.generateStudyExplanation(
                                            apiKey = repository.getGeminiApiKey(),
                                            query = "Generate a 5-question recovery quiz with answers to fix these student mistakes: $summary",
                                            mode = "Mistake Coach"
                                        )
                                        aiPlan = when (res) {
                                            is AiResponseResult.Success -> res.text
                                            is AiResponseResult.Unavailable -> "Offline Recovery Mode:\n" + recent5.mapIndexed { i, m -> "${i + 1}. Revise ${m.chapterTitle}: ${m.correctAnswer}" }.joinToString("\n")
                                            is AiResponseResult.Error -> res.error
                                        }
                                        isLoading = false
                                    }
                                },
                                enabled = !isLoading,
                                colors = ButtonDefaults.buttonColors(containerColor = RoyalBlue),
                                modifier = Modifier.fillMaxWidth()
                            ) {
                                Text(if (isLoading) "Generating Recovery Quiz..." else "Generate 5-Q Recovery Quiz", color = Color.White)
                            }
                            if (aiPlan.isNotBlank()) {
                                Text(aiPlan, fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurface)
                            }
                        }
                    }
                }
            }

            "PHOTO" -> {
                // Prompt 24: Camera/Photo Doubt Solver
                var solutionText by remember { mutableStateOf("") }
                var isSolving by remember { mutableStateOf(false) }

                val imagePicker = rememberLauncherForActivityResult(ActivityResultContracts.GetContent()) { uri: Uri? ->
                    if (uri != null) {
                        isSolving = true
                        scope.launch {
                            val base64 = try {
                                context.contentResolver.openInputStream(uri)?.use { stream ->
                                    val bmp = BitmapFactory.decodeStream(stream)
                                    val scaled = Bitmap.createScaledBitmap(bmp, 800, (800f * bmp.height / bmp.width.coerceAtLeast(1)).toInt().coerceAtLeast(1), true)
                                    val out = ByteArrayOutputStream()
                                    scaled.compress(Bitmap.CompressFormat.JPEG, 80, out)
                                    Base64.encodeToString(out.toByteArray(), Base64.NO_WRAP)
                                } ?: ""
                            } catch (e: Exception) { "" }

                            if (base64.isNotBlank()) {
                                val res = aiHelper.solvePhotoDoubt(repository.getGeminiApiKey(), base64)
                                solutionText = when (res) {
                                    is AiResponseResult.Success -> res.text
                                    is AiResponseResult.Unavailable -> res.message
                                    is AiResponseResult.Error -> res.error
                                }
                            } else {
                                solutionText = "Could not read selected image."
                            }
                            isSolving = false
                        }
                    }
                }

                Card(
                    shape = RoundedCornerShape(16.dp),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                ) {
                    Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                        Text("📷 Photo Doubt Solver", fontSize = 16.sp, fontWeight = FontWeight.Bold)
                        Text(
                            text = "Upload a photo of any handwritten or printed Class 10 Maths/Science problem. Processed securely in ephemeral cache.",
                            fontSize = 13.sp,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                        Button(
                            onClick = { imagePicker.launch("image/*") },
                            enabled = !isSolving,
                            colors = ButtonDefaults.buttonColors(containerColor = RoyalBlue),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Text(if (isSolving) "Solving via Gemini Vision..." else "Select Problem Photo →", color = Color.White)
                        }
                        if (solutionText.isNotBlank()) {
                            Surface(color = Color(0xFFF1F5F9), shape = RoundedCornerShape(10.dp), modifier = Modifier.fillMaxWidth()) {
                                Text(solutionText, fontSize = 13.sp, color = Color(0xFF0F172A), modifier = Modifier.padding(12.dp))
                            }
                        }
                    }
                }
            }

            else -> {
                // Prompt 25: Custom Pre-Board Sample Paper Builder
                var selectedSubjIdx by remember { mutableIntStateOf(0) }
                var selectedMarks by remember { mutableIntStateOf(40) }
                var selectedDiff by remember { mutableStateOf("Standard") }

                val subj = subjects.getOrNull(selectedSubjIdx)
                Card(
                    shape = RoundedCornerShape(16.dp),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                ) {
                    Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                        Text("📄 Custom Pre-Board Paper Builder", fontSize = 16.sp, fontWeight = FontWeight.Bold)
                        LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            items(subjects.size) { i ->
                                FilterChip(
                                    selected = selectedSubjIdx == i,
                                    onClick = { selectedSubjIdx = i },
                                    label = { Text(subjects[i].name, maxLines = 1) }
                                )
                            }
                        }
                        FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            listOf(20, 40, 80).forEach { m ->
                                FilterChip(
                                    selected = selectedMarks == m,
                                    onClick = { selectedMarks = m },
                                    label = { Text("$m Marks", maxLines = 1) }
                                )
                            }
                        }
                        FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            listOf("Basic", "Standard", "Hard").forEach { d ->
                                FilterChip(
                                    selected = selectedDiff == d,
                                    onClick = { selectedDiff = d },
                                    label = { Text(d, maxLines = 1) }
                                )
                            }
                        }
                        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                            Button(
                                onClick = {
                                    val intent = Intent(context, CbtExamActivity::class.java).apply {
                                        putExtra("SUBJECT_ID", subj?.id ?: "science")
                                        putExtra("TOTAL_MARKS", selectedMarks)
                                    }
                                    context.startActivity(intent)
                                },
                                colors = ButtonDefaults.buttonColors(containerColor = EmeraldGreen),
                                modifier = Modifier.weight(1f)
                            ) {
                                Text("Start CBT Exam", color = Color.White, maxLines = 1, overflow = TextOverflow.Ellipsis)
                            }
                            OutlinedButton(
                                onClick = {
                                    val pdf = PdfDocument()
                                    val page = pdf.startPage(PdfDocument.PageInfo.Builder(595, 842, 1).create())
                                    val paint = Paint().apply { textSize = 14f }
                                    page.canvas.drawText("GuruStudy CBSE Class 10 Custom Paper (${subj?.name ?: "Science"} - $selectedMarks Marks, $selectedDiff)", 36f, 50f, paint)
                                    page.canvas.drawText("Generated offline by GuruStudy • gurustudy.webguruji.online", 36f, 75f, paint)
                                    pdf.finishPage(page)
                                    val outFile = File(context.cacheDir, "GuruStudy_SamplePaper_${selectedMarks}M.pdf")
                                    FileOutputStream(outFile).use { pdf.writeTo(it) }
                                    pdf.close()
                                    Toast.makeText(context, "Saved PDF: ${outFile.name}", Toast.LENGTH_LONG).show()
                                },
                                modifier = Modifier.weight(1f)
                            ) {
                                Text("Export PDF", maxLines = 1, overflow = TextOverflow.Ellipsis)
                            }
                        }
                    }
                }
            }
        }
    }
}
