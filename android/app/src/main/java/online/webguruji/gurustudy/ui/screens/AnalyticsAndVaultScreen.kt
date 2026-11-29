package online.webguruji.gurustudy.ui.screens

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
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
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import online.webguruji.gurustudy.data.model.MistakeItem
import online.webguruji.gurustudy.data.repository.StudyRepository
import online.webguruji.gurustudy.ui.components.EmptyStateCard
import online.webguruji.gurustudy.ui.components.SafeSingleLineBadge
import online.webguruji.gurustudy.ui.theme.EmeraldGreen
import online.webguruji.gurustudy.ui.theme.RoyalBlue

/**
 * Vol 1 Prompts 26, 27, 30:
 * Spaced-Repetition Mistake Vault (1d/3d/7d/15d) + Compose Canvas Board Score Predictor & Accuracy Trends.
 */
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun AnalyticsAndSpacedVaultPanel(
    mistakes: List<MistakeItem>,
    repository: StudyRepository,
    onMistakeUpdated: () -> Unit
) {
    val projectedScore = remember(mistakes) { repository.calculateProjectedBoardScore() }
    val mockRecords = remember { repository.getAllMockTestRecords() }
    val focusSessions = remember { repository.getAllFocusSessions() }
    val dueMistakes = remember(mistakes) { repository.getDueMistakesForReview() }
    val conqueredCount = remember(mistakes) { mistakes.count { it.isConquered } }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        // Projected Board Score Meter (Prompt 30)
        Card(
            shape = RoundedCornerShape(16.dp),
            colors = CardDefaults.cardColors(containerColor = RoyalBlue),
            modifier = Modifier.fillMaxWidth()
        ) {
            Column(modifier = Modifier.padding(18.dp)) {
                Text("PROJECTED CBSE BOARD SCORE", fontSize = 11.sp, fontWeight = FontWeight.Bold, color = Color(0xFFBAE6FD))
                Spacer(modifier = Modifier.height(4.dp))
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "$projectedScore%",
                        fontSize = 32.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color.White
                    )
                    SafeSingleLineBadge(
                        text = "Conquered: $conqueredCount/${mistakes.size}",
                        containerColor = Color(0x33FFFFFF),
                        contentColor = Color.White
                    )
                }
                Spacer(modifier = Modifier.height(8.dp))
                LinearProgressIndicator(
                    progress = { projectedScore / 100f },
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(8.dp),
                    color = EmeraldGreen,
                    trackColor = Color(0x33FFFFFF)
                )
            }
        }

        // Compose Canvas Mock Progression Chart (Prompt 30)
        Card(
            shape = RoundedCornerShape(16.dp),
            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
            modifier = Modifier.fillMaxWidth()
        ) {
            Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text("📈 Mock Accuracy Trend (${mockRecords.size} tests • ${focusSessions.sumOf { it.durationMinutes }}m focused)", fontSize = 14.sp, fontWeight = FontWeight.Bold)
                val points = if (mockRecords.isNotEmpty()) {
                    mockRecords.take(8).reversed().map { it.accuracyPercent.toFloat() }
                } else {
                    listOf(55f, 62f, 68f, 74f, 81f)
                }
                Canvas(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(110.dp)
                        .background(MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.35f), RoundedCornerShape(10.dp))
                        .padding(12.dp)
                ) {
                    if (points.size >= 2) {
                        val stepX = size.width / (points.size - 1).coerceAtLeast(1)
                        val path = Path()
                        points.forEachIndexed { i, pct ->
                            val x = i * stepX
                            val y = size.height - (pct / 100f) * size.height
                            if (i == 0) path.moveTo(x, y) else path.lineTo(x, y)
                            drawCircle(color = EmeraldGreen, radius = 6f, center = Offset(x, y))
                        }
                        drawPath(path = path, color = RoyalBlue, style = Stroke(width = 5f))
                    }
                }
            }
        }

        // Spaced Repetition Due Queue (Prompt 27)
        Text("🧠 Spaced-Repetition Due Queue (${dueMistakes.size})", fontSize = 16.sp, fontWeight = FontWeight.Bold)
        if (dueMistakes.isEmpty()) {
            EmptyStateCard("🎯", "All Caught Up!", "No mistakes due for active recall today.")
        } else {
            dueMistakes.take(10).forEach { m ->
                var selectedReason by remember(m.id) { mutableStateOf(m.reasonTag) }
                Card(
                    shape = RoundedCornerShape(14.dp),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text("${m.subjectName} • ${m.chapterTitle}", fontSize = 12.sp, fontWeight = FontWeight.Bold, color = RoyalBlue, modifier = Modifier.weight(1f))
                            SafeSingleLineBadge("Rep ${m.repetitionCount}/3 (${m.intervalDays}d)", Color(0xFFDBEAFE), RoyalBlue)
                        }
                        Text(m.questionText, fontSize = 13.5.sp, fontWeight = FontWeight.SemiBold)
                        Text("Correct: ${m.correctAnswer}", fontSize = 12.5.sp, color = EmeraldGreen)

                        // Why I Missed This tag (Prompt 26)
                        LazyRow(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                            items(listOf("Silly Calculation", "Forgot Formula", "Misread Question")) { tag ->
                                FilterChip(
                                    selected = selectedReason == tag,
                                    onClick = {
                                        selectedReason = tag
                                        repository.updateMistakeReasonTag(m.id, tag)
                                        onMistakeUpdated()
                                    },
                                    label = { Text(tag, fontSize = 11.sp, maxLines = 1) }
                                )
                            }
                        }

                        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            OutlinedButton(
                                onClick = {
                                    repository.recordMistakeReviewResult(m, answeredCorrectly = false)
                                    onMistakeUpdated()
                                },
                                modifier = Modifier.weight(1f)
                            ) { Text("Missed (1d)", maxLines = 1, overflow = TextOverflow.Ellipsis) }
                            Button(
                                onClick = {
                                    repository.recordMistakeReviewResult(m, answeredCorrectly = true)
                                    onMistakeUpdated()
                                },
                                colors = ButtonDefaults.buttonColors(containerColor = EmeraldGreen),
                                modifier = Modifier.weight(1f)
                            ) { Text("Recalled! ✓", color = Color.White, maxLines = 1, overflow = TextOverflow.Ellipsis) }
                        }
                    }
                }
            }
        }
    }
}
