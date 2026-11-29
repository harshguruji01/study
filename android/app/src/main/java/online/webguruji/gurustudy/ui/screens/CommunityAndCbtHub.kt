package online.webguruji.gurustudy.ui.screens

import android.content.Intent
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Paint
import android.net.Uri
import android.widget.Toast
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
import online.webguruji.gurustudy.data.model.DoubtPost
import online.webguruji.gurustudy.data.model.LeaderboardEntry
import online.webguruji.gurustudy.data.model.NcertSubject
import online.webguruji.gurustudy.data.repository.StudyRepository
import online.webguruji.gurustudy.ui.components.SafeSingleLineBadge
import online.webguruji.gurustudy.ui.theme.EmeraldGreen
import online.webguruji.gurustudy.ui.theme.RoyalBlue
import java.io.File
import java.io.FileOutputStream
import java.util.UUID

/**
 * Vol 1 Prompt 16 Launcher Tab: 80-Mark CBSE Pattern CBT Simulator.
 */
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun CbtLauncherTab(subjects: List<NcertSubject>) {
    val context = LocalContext.current
    val repository = remember { StudyRepository(context) }
    var selectedSubjIdx by remember { mutableIntStateOf(0) }
    var selectedMarks by remember { mutableIntStateOf(20) }
    var showUniversalHub by remember { mutableStateOf(false) }

    if (showUniversalHub) {
        UniversalMockHubScreen(
            repository = repository,
            onBack = { showUniversalHub = false }
        )
        return
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Card(
            shape = RoundedCornerShape(16.dp),
            colors = CardDefaults.cardColors(containerColor = RoyalBlue),
            modifier = Modifier.fillMaxWidth()
        ) {
            Column(modifier = Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                Text("📝 Subject-Wise 20Q & Universal 100-Test Hub", fontSize = 16.sp, fontWeight = FontWeight.Bold, color = Color.White)
                Text(
                    text = "Each subject has its own 20-question mock test, plus 100 Universal Combined Tests (50 questions each across all subjects).",
                    fontSize = 12.5.sp,
                    color = Color(0xFFBAE6FD)
                )
            }
        }

        // Prominent Universal Mock Test Button (100 Tests x 50 Combined Questions)
        Button(
            onClick = { showUniversalHub = true },
            colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF7C3AED)),
            shape = RoundedCornerShape(14.dp),
            modifier = Modifier
                .fillMaxWidth()
                .height(54.dp)
        ) {
            Text(
                text = "🌐 Universal Mock Test (100 Tests × 50 Qs) →",
                color = Color.White,
                fontWeight = FontWeight.Bold,
                fontSize = 14.sp,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis
            )
        }

        Text("Select Subject (20-Question Subject Mock)", fontWeight = FontWeight.Bold, fontSize = 14.sp)
        LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            items(subjects.size) { i ->
                FilterChip(
                    selected = selectedSubjIdx == i,
                    onClick = { selectedSubjIdx = i },
                    label = { Text(subjects[i].name, maxLines = 1, softWrap = false) }
                )
            }
        }

        Text("Select Paper Pattern", fontWeight = FontWeight.Bold, fontSize = 14.sp)
        FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            listOf(20 to "Subject 20Q (30m)", 40 to "Half 40M (90m)", 80 to "Full 80M (3 Hrs)").forEach { (m, label) ->
                FilterChip(
                    selected = selectedMarks == m,
                    onClick = { selectedMarks = m },
                    label = { Text(label, maxLines = 1, softWrap = false) }
                )
            }
        }

        Button(
            onClick = {
                val subj = subjects.getOrNull(selectedSubjIdx)
                val intent = Intent(context, CbtExamActivity::class.java).apply {
                    putExtra("SUBJECT_ID", subj?.id ?: "science")
                    putExtra("TOTAL_MARKS", selectedMarks)
                }
                context.startActivity(intent)
            },
            colors = ButtonDefaults.buttonColors(containerColor = EmeraldGreen),
            shape = RoundedCornerShape(14.dp),
            modifier = Modifier
                .fillMaxWidth()
                .height(52.dp)
        ) {
            Text("🚀 Start ${subjects.getOrNull(selectedSubjIdx)?.name ?: "Subject"} Mock ($selectedMarks Q/M)", color = Color.White, fontWeight = FontWeight.Bold, fontSize = 14.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
        }
    }
}

/**
 * Vol 1 Prompts 37, 38, 39, 40, 50:
 * Weekly Leaderboard, 1v1 Quiz Duel, Moderated Doubt Forum, Shareable Certificates & Feedback Loop.
 */
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun CommunityAndDuelHub(
    subjects: List<NcertSubject>,
    repository: StudyRepository
) {
    val context = LocalContext.current
    val profile = remember { repository.getUserProfile() }
    var subTab by remember { mutableStateOf("LEADERBOARD") } // "LEADERBOARD", "DUEL", "FORUM", "CERT"

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            items(
                listOf(
                    "LEADERBOARD" to "🏆 Sunday Leaderboard",
                    "DUEL" to "⚔️ 1v1 Quiz Duel",
                    "FORUM" to "💬 Doubt Forum",
                    "CERT" to "🎓 Certificates & Feedback"
                )
            ) { (id, label) ->
                FilterChip(
                    selected = subTab == id,
                    onClick = { subTab = id },
                    label = { Text(label, maxLines = 1, softWrap = false) }
                )
            }
        }

        when (subTab) {
            "LEADERBOARD" -> {
                val entries = remember {
                    listOf(
                        LeaderboardEntry(1, "Ananya Verma", "Delhi NCR", 39, 28, 98),
                        LeaderboardEntry(2, "Rohan Kulkarni", "Pune", 38, 31, 95),
                        LeaderboardEntry(3, "Diya Nair", "Kochi", 37, 29, 93),
                        LeaderboardEntry(4, profile.fullName.ifBlank { "You" }, profile.schoolName.ifBlank { "Class 10" }, 35, 34, 88, isCurrentUser = true),
                        LeaderboardEntry(5, "Kabir Singh", "Jaipur", 34, 36, 85)
                    )
                }
                Card(
                    shape = RoundedCornerShape(16.dp),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                ) {
                    Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                        Text("🏆 Sunday All-India 40-Mark Challenge", fontSize = 16.sp, fontWeight = FontWeight.Bold)
                        entries.forEach { e ->
                            Surface(
                                shape = RoundedCornerShape(10.dp),
                                color = if (e.isCurrentUser) Color(0xFFDBEAFE) else MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f),
                                modifier = Modifier.fillMaxWidth()
                            ) {
                                Row(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .padding(12.dp),
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Text("#${e.rank}", fontWeight = FontWeight.Bold, color = RoyalBlue, modifier = Modifier.width(34.dp))
                                    Column(modifier = Modifier.weight(1f)) {
                                        Text(e.studentName, fontWeight = FontWeight.Bold, fontSize = 14.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                                        Text("${e.schoolCity} • ${e.accuracyPercent}% acc", fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurfaceVariant, maxLines = 1)
                                    }
                                    SafeSingleLineBadge("${e.scoreOutOf40}/40", Color.White, RoyalBlue)
                                }
                            }
                        }
                        Button(
                            onClick = {
                                val intent = Intent(context, CbtExamActivity::class.java).apply {
                                    putExtra("SUBJECT_ID", subjects.firstOrNull()?.id ?: "science")
                                    putExtra("TOTAL_MARKS", 40)
                                    putExtra("IS_OFFICIAL_SUNDAY", true)
                                }
                                context.startActivity(intent)
                            },
                            colors = ButtonDefaults.buttonColors(containerColor = RoyalBlue),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Text("Enter Official Sunday Mock (40M)", color = Color.White)
                        }
                    }
                }
            }

            "DUEL" -> {
                var roomCode by remember { mutableStateOf("GS" + (1000..9999).random()) }
                var duelStarted by remember { mutableStateOf(false) }
                var myScore by remember { mutableIntStateOf(0) }
                var oppScore by remember { mutableIntStateOf(0) }
                var qIdx by remember { mutableIntStateOf(0) }
                val duelMcqs = remember(subjects) {
                    subjects.flatMap { s -> s.books.flatMap { b -> b.chapters.flatMap { it.mcqs } } }.shuffled().take(10)
                }

                Card(
                    shape = RoundedCornerShape(16.dp),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                ) {
                    Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                        Text("⚔️ 1v1 Chapter Quiz Duel", fontSize = 16.sp, fontWeight = FontWeight.Bold)
                        Text("Room Code: $roomCode", fontWeight = FontWeight.Bold, color = RoyalBlue, fontSize = 15.sp)
                        if (!duelStarted) {
                            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                                OutlinedButton(
                                    onClick = {
                                        val share = Intent(Intent.ACTION_SEND).apply {
                                            type = "text/plain"
                                            putExtra(Intent.EXTRA_TEXT, "Join my GuruStudy 1v1 Class 10 Quiz Duel! Room Code: $roomCode • https://gurustudy.webguruji.online")
                                        }
                                        context.startActivity(Intent.createChooser(share, "Share Duel Code"))
                                    },
                                    modifier = Modifier.weight(1f)
                                ) { Text("Share WhatsApp", maxLines = 1, overflow = TextOverflow.Ellipsis) }
                                Button(
                                    onClick = { duelStarted = true; myScore = 0; oppScore = 0; qIdx = 0 },
                                    colors = ButtonDefaults.buttonColors(containerColor = EmeraldGreen),
                                    modifier = Modifier.weight(1f)
                                ) { Text("Start Duel", color = Color.White, maxLines = 1) }
                            }
                        } else if (qIdx < duelMcqs.size) {
                            val q = duelMcqs[qIdx]
                            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                                SafeSingleLineBadge("You: $myScore", Color(0xFFD1FAE5), Color(0xFF065F46))
                                SafeSingleLineBadge("Q ${qIdx + 1}/${duelMcqs.size}", Color(0xFFDBEAFE), RoyalBlue)
                                SafeSingleLineBadge("Rival: $oppScore", Color(0xFFFFE4E6), Color(0xFF991B1B))
                            }
                            Text(q.question, fontWeight = FontWeight.SemiBold, fontSize = 14.sp)
                            q.options.forEachIndexed { idx, opt ->
                                OutlinedButton(
                                    onClick = {
                                        if (idx == q.correctIndex) myScore += 10
                                        if ((0..10).random() >= 4) oppScore += 10
                                        qIdx += 1
                                    },
                                    modifier = Modifier.fillMaxWidth()
                                ) { Text(opt, modifier = Modifier.fillMaxWidth()) }
                            }
                        } else {
                            Text(
                                text = if (myScore >= oppScore) "🏆 Victory! ($myScore vs $oppScore)" else "⚔️ Good Fight! ($myScore vs $oppScore)",
                                fontSize = 16.sp,
                                fontWeight = FontWeight.Bold,
                                color = RoyalBlue
                            )
                            Button(onClick = { duelStarted = false; roomCode = "GS" + (1000..9999).random() }) {
                                Text("Rematch")
                            }
                        }
                    }
                }
            }

            "FORUM" -> {
                var doubtText by remember { mutableStateOf("") }
                val posts = remember {
                    mutableStateListOf(
                        DoubtPost("d1", "Aarav S.", "Science", "Electricity", "Why is tungsten used in bulb filaments instead of copper?", "High melting point (3380°C) and high resistivity prevent melting.", 14, true),
                        DoubtPost("d2", "Meera K.", "Mathematics", "Trigonometry", "How to remember sin/cos values for 0°, 30°, 45°, 60°, 90° quickly?", "Write 0,1,2,3,4, divide by 4, and take square root!", 9, true)
                    )
                }
                val blockedWords = remember { listOf("spam", "abuse", "http://") }

                Card(
                    shape = RoundedCornerShape(16.dp),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                ) {
                    Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                        Text("💬 Moderated Student Doubt Forum", fontSize = 16.sp, fontWeight = FontWeight.Bold)
                        Row(modifier = Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                            OutlinedTextField(
                                value = doubtText,
                                onValueChange = { doubtText = it },
                                placeholder = { Text("Ask a Class 10 NCERT doubt...") },
                                singleLine = true,
                                modifier = Modifier.weight(1f)
                            )
                            Spacer(modifier = Modifier.width(8.dp))
                            Button(
                                onClick = {
                                    val clean = doubtText.trim()
                                    if (clean.isNotEmpty() && blockedWords.none { clean.contains(it, ignoreCase = true) }) {
                                        posts.add(0, DoubtPost(UUID.randomUUID().toString(), profile.fullName.ifBlank { "Student" }, "General", "Board Prep", clean))
                                        doubtText = ""
                                    } else {
                                        Toast.makeText(context, "Please enter a valid academic doubt.", Toast.LENGTH_SHORT).show()
                                    }
                                }
                            ) { Text("Post") }
                        }
                        posts.forEach { p ->
                            Surface(
                                shape = RoundedCornerShape(10.dp),
                                color = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.45f),
                                modifier = Modifier.fillMaxWidth()
                            ) {
                                Column(modifier = Modifier.padding(12.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                                    Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                                        Text("${p.authorName} • ${p.subjectName}", fontSize = 12.sp, fontWeight = FontWeight.Bold, color = RoyalBlue)
                                        if (p.isVerifiedSolution) {
                                            SafeSingleLineBadge("✓ Verified", Color(0xFFD1FAE5), Color(0xFF065F46))
                                        }
                                    }
                                    Text(p.questionText, fontSize = 13.5.sp, fontWeight = FontWeight.SemiBold)
                                    if (p.topReply.isNotBlank()) {
                                        Text("Reply: ${p.topReply}", fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                                    }
                                }
                            }
                        }
                    }
                }
            }

            else -> {
                // Prompt 40: Shareable Milestone Card & Prompt 50: Report Typo / Feature Request
                var feedbackText by remember { mutableStateOf("") }
                Card(
                    shape = RoundedCornerShape(16.dp),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                ) {
                    Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                        Text("🎓 Shareable Milestone Certificate", fontSize = 16.sp, fontWeight = FontWeight.Bold)
                        Text(
                            text = "Generate a sleek GuruStudy achievement card for WhatsApp Status / Instagram Stories.",
                            fontSize = 13.sp,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                        Button(
                            onClick = {
                                val bmp = Bitmap.createBitmap(1080, 1080, Bitmap.Config.ARGB_8888)
                                val canvas = Canvas(bmp)
                                canvas.drawColor(android.graphics.Color.parseColor("#1E3A8A"))
                                val titlePaint = Paint().apply { color = android.graphics.Color.WHITE; textSize = 58f; isFakeBoldText = true }
                                val bodyPaint = Paint().apply { color = android.graphics.Color.parseColor("#BAE6FD"); textSize = 40f }
                                canvas.drawText("GURUSTUDY MILESTONE", 100f, 200f, titlePaint)
                                canvas.drawText("Student: ${profile.fullName.ifBlank { "CBSE Topper" }}", 100f, 360f, bodyPaint)
                                canvas.drawText("Rank: ${profile.academicRank} (${repository.getXp()} XP)", 100f, 440f, bodyPaint)
                                canvas.drawText("Streak: ${profile.studyStreak} Days", 100f, 520f, bodyPaint)
                                canvas.drawText("gurustudy.webguruji.online", 100f, 960f, bodyPaint)
                                val file = File(context.cacheDir, "gurustudy_certificate.png")
                                FileOutputStream(file).use { bmp.compress(Bitmap.CompressFormat.PNG, 100, it) }
                                Toast.makeText(context, "Certificate saved: ${file.name}", Toast.LENGTH_LONG).show()
                            },
                            colors = ButtonDefaults.buttonColors(containerColor = EmeraldGreen),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Text("Generate Milestone Card PNG", color = Color.White)
                        }

                        HorizontalDivider(modifier = Modifier.padding(vertical = 6.dp))

                        Text("🐞 Report Typo / Request Feature (Prompt 50)", fontSize = 15.sp, fontWeight = FontWeight.Bold)
                        OutlinedTextField(
                            value = feedbackText,
                            onValueChange = { feedbackText = it },
                            placeholder = { Text("Describe typo, chapter request, or bug...") },
                            modifier = Modifier.fillMaxWidth()
                        )
                        Button(
                            onClick = {
                                if (feedbackText.isNotBlank()) {
                                    repository.enqueueSync("feedback", "{\"msg\":\"${feedbackText.replace("\"", "'")}\",\"ver\":\"2.2.0\"}")
                                    feedbackText = ""
                                    Toast.makeText(context, "Thank you! Feedback queued for sync.", Toast.LENGTH_SHORT).show()
                                }
                            },
                            colors = ButtonDefaults.buttonColors(containerColor = RoyalBlue),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Text("Submit Feedback", color = Color.White)
                        }
                    }
                }
            }
        }
    }
}
