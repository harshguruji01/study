package online.webguruji.gurustudy.ui.components

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import online.webguruji.gurustudy.data.model.FlashcardItem
import online.webguruji.gurustudy.data.model.MistakeItem
import online.webguruji.gurustudy.data.model.NcertChapter
import online.webguruji.gurustudy.data.model.NcertSubject
import online.webguruji.gurustudy.ui.theme.EmeraldGreen
import online.webguruji.gurustudy.ui.theme.RoyalBlue

/**
 * Vol 1 Prompt 07: Rich Notes Formatter (chemical subscripts, arrows, board exam callouts).
 */
fun formatNcertNotation(raw: String): String {
    return raw
        .replace("<->", " ⇌ ")
        .replace("->", " → ")
        .replace("=>", " ⇒ ")
        .replace("H2O", "H₂O")
        .replace("CO2", "CO₂")
        .replace("O2", "O₂")
        .replace("H2", "H₂")
        .replace("N2", "N₂")
        .replace("Cl2", "Cl₂")
        .replace("H2SO4", "H₂SO₄")
        .replace("CaCO3", "CaCO₃")
        .replace("Ca(OH)2", "Ca(OH)₂")
        .replace("NaHCO3", "NaHCO₃")
        .replace("Na2CO3", "Na₂CO₃")
        .replace("CH3COOH", "CH₃COOH")
        .replace("C2H5OH", "C₂H₅OH")
        .replace("Fe2O3", "Fe₂O₃")
        .replace("SO2", "SO₂")
        .replace("NO2", "NO₂")
        .replace("^2", "²")
        .replace("^3", "³")
}

@Composable
fun RichNotesViewer(
    chapter: NcertChapter,
    surfaceColor: Color,
    textColor: Color,
    borderColor: Color,
    fontSizeSp: Float = 14.5f
) {
    Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
        // Board Exam Repeated Callout Box
        Surface(
            shape = RoundedCornerShape(12.dp),
            color = Color(0xFFFEF3C7),
            border = BorderStroke(1.dp, Color(0xFFF59E0B)),
            modifier = Modifier.fillMaxWidth()
        ) {
            Column(modifier = Modifier.padding(12.dp)) {
                Text(
                    text = "⭐ BOARD EXAM HIGH-YIELD (${chapter.unitWeightage} Marks Weightage • ${chapter.difficultyTag})",
                    fontSize = 11.sp,
                    fontWeight = FontWeight.Bold,
                    color = Color(0xFF92400E)
                )
                Spacer(modifier = Modifier.height(4.dp))
                Text(
                    text = formatNcertNotation(chapter.summary.ifBlank { "Master all NCERT definitions, solved examples, and in-text questions for full marks." }),
                    fontSize = fontSizeSp.sp,
                    lineHeight = (fontSizeSp * 1.45f).sp,
                    color = Color(0xFF451A03)
                )
            }
        }

        // Key Concepts
        if (chapter.keyConcepts.isNotEmpty()) {
            Card(
                shape = RoundedCornerShape(12.dp),
                colors = CardDefaults.cardColors(containerColor = surfaceColor),
                border = BorderStroke(1.dp, borderColor),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text(
                        text = "📌 Key NCERT Concepts & Definitions",
                        fontSize = 14.sp,
                        fontWeight = FontWeight.Bold,
                        color = RoyalBlue
                    )
                    chapter.keyConcepts.forEachIndexed { idx, concept ->
                        Row(modifier = Modifier.fillMaxWidth(), verticalAlignment = Alignment.Top) {
                            Text(
                                text = "${idx + 1}.",
                                fontSize = fontSizeSp.sp,
                                fontWeight = FontWeight.Bold,
                                color = RoyalBlue,
                                modifier = Modifier.width(24.dp)
                            )
                            Text(
                                text = formatNcertNotation(concept),
                                fontSize = fontSizeSp.sp,
                                lineHeight = (fontSizeSp * 1.45f).sp,
                                color = textColor,
                                modifier = Modifier.weight(1f)
                            )
                        }
                    }
                }
            }
        }

        // Formula & Chemical Reaction Blocks
        if (chapter.formulas.isNotEmpty()) {
            Card(
                shape = RoundedCornerShape(12.dp),
                colors = CardDefaults.cardColors(containerColor = Color(0xFF0F172A)),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text(
                        text = "🧪 Formulas & Chemical Equations",
                        fontSize = 13.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color(0xFF38BDF8)
                    )
                    chapter.formulas.forEach { formula ->
                        Surface(
                            shape = RoundedCornerShape(8.dp),
                            color = Color(0xFF1E293B),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Text(
                                text = formatNcertNotation(formula),
                                fontFamily = FontFamily.Monospace,
                                fontSize = 13.sp,
                                color = Color(0xFFE2E8F0),
                                modifier = Modifier.padding(10.dp)
                            )
                        }
                    }
                }
            }
        }
    }
}

/**
 * Vol 1 Prompt 08: 3D Flip-Card Flashcard Deck.
 */
@Composable
fun FlipFlashcardDeck(
    flashcards: List<FlashcardItem>,
    onMarkMastered: (FlashcardItem) -> Unit,
    onMarkRevise: (FlashcardItem) -> Unit
) {
    if (flashcards.isEmpty()) {
        EmptyStateCard(
            emoji = "🃏",
            title = "No Flashcards Yet",
            subtitle = "Select a chapter with formulas or key concepts to practice active recall."
        )
        return
    }

    var currentIndex by remember(flashcards) { mutableIntStateOf(0) }
    var isFlipped by remember(currentIndex) { mutableStateOf(false) }
    val card = flashcards[currentIndex.coerceIn(0, flashcards.lastIndex)]

    val rotation by animateFloatAsState(
        targetValue = if (isFlipped) 180f else 0f,
        animationSpec = tween(durationMillis = 420),
        label = "flipRotation"
    )

    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = "Card ${currentIndex + 1} of ${flashcards.size}",
                fontSize = 13.sp,
                fontWeight = FontWeight.SemiBold,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
            SafeSingleLineBadge(
                text = card.subjectName,
                containerColor = Color(0xFFDBEAFE),
                contentColor = Color(0xFF1E40AF)
            )
        }

        Card(
            shape = RoundedCornerShape(18.dp),
            colors = CardDefaults.cardColors(
                containerColor = if (rotation <= 90f) MaterialTheme.colorScheme.surface else Color(0xFFECFDF5)
            ),
            elevation = CardDefaults.cardElevation(defaultElevation = 4.dp),
            modifier = Modifier
                .fillMaxWidth()
                .heightIn(min = 210.dp)
                .graphicsLayer {
                    rotationY = rotation
                    cameraDistance = 12f * density
                }
                .clickable { isFlipped = !isFlipped }
        ) {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(20.dp)
                    .graphicsLayer {
                        if (rotation > 90f) rotationY = 180f
                    },
                contentAlignment = Alignment.Center
            ) {
                if (rotation <= 90f) {
                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Text(
                            text = card.frontTitle,
                            fontSize = 12.sp,
                            fontWeight = FontWeight.Bold,
                            color = RoyalBlue
                        )
                        Spacer(modifier = Modifier.height(10.dp))
                        Text(
                            text = formatNcertNotation(card.frontPrompt),
                            fontSize = 16.sp,
                            fontWeight = FontWeight.SemiBold,
                            color = MaterialTheme.colorScheme.onSurface,
                            textAlign = TextAlign.Center
                        )
                        Spacer(modifier = Modifier.height(14.dp))
                        Text(
                            text = "Tap card to flip & reveal answer",
                            fontSize = 11.sp,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                } else {
                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Text(
                            text = "VERIFIED NCERT ANSWER",
                            fontSize = 11.sp,
                            fontWeight = FontWeight.Bold,
                            color = EmeraldGreen
                        )
                        Spacer(modifier = Modifier.height(10.dp))
                        Text(
                            text = formatNcertNotation(card.backAnswer),
                            fontSize = 14.5.sp,
                            color = Color(0xFF064E3B),
                            textAlign = TextAlign.Center
                        )
                    }
                }
            }
        }

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            OutlinedButton(
                onClick = {
                    onMarkRevise(card)
                    isFlipped = false
                    currentIndex = (currentIndex + 1) % flashcards.size
                },
                shape = RoundedCornerShape(12.dp),
                modifier = Modifier
                    .weight(1f)
                    .defaultMinSize(minHeight = 48.dp)
            ) {
                Text("🔁 Revise Again", maxLines = 1, overflow = TextOverflow.Ellipsis)
            }
            Button(
                onClick = {
                    onMarkMastered(card)
                    isFlipped = false
                    currentIndex = (currentIndex + 1) % flashcards.size
                },
                colors = ButtonDefaults.buttonColors(containerColor = EmeraldGreen),
                shape = RoundedCornerShape(12.dp),
                modifier = Modifier
                    .weight(1f)
                    .defaultMinSize(minHeight = 48.dp)
            ) {
                Text("✅ Mastered (+10 XP)", color = Color.White, maxLines = 1, overflow = TextOverflow.Ellipsis)
            }
        }
    }
}

/**
 * Vol 1 Prompt 29: One-Tap "Exam Night" Rapid Cram Mode Dialog/Sheet.
 */
@Composable
fun ExamNightCramDialog(
    subject: NcertSubject,
    mistakes: List<MistakeItem>,
    onDismiss: () -> Unit
) {
    val allChapters = remember(subject) { subject.books.flatMap { it.chapters } }
    val allFormulas = remember(allChapters) { allChapters.flatMap { it.formulas }.take(30) }
    val allConcepts = remember(allChapters) { allChapters.flatMap { it.keyConcepts }.take(30) }
    val subjectMistakes = remember(mistakes, subject) {
        mistakes.filter { !it.isConquered && it.subjectName.contains(subject.name, ignoreCase = true) }.take(15)
    }

    AlertDialog(
        onDismissRequest = onDismiss,
        title = {
            Text(
                text = "🌙 Exam Night Rapid Cram • ${subject.name}",
                fontWeight = FontWeight.Bold,
                fontSize = 17.sp
            )
        },
        text = {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .heightIn(max = 420.dp)
                    .background(Color.Transparent),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                androidx.compose.foundation.lazy.LazyColumn(
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    item {
                        Text(
                            text = "⚡ Top Formulas & Reactions (${allFormulas.size})",
                            fontWeight = FontWeight.Bold,
                            fontSize = 13.sp,
                            color = RoyalBlue
                        )
                    }
                    items(allFormulas.size) { idx ->
                        Surface(
                            shape = RoundedCornerShape(8.dp),
                            color = Color(0xFFF1F5F9),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Text(
                                text = formatNcertNotation(allFormulas[idx]),
                                fontSize = 12.sp,
                                color = Color(0xFF0F172A),
                                modifier = Modifier.padding(8.dp)
                            )
                        }
                    }

                    item {
                        Spacer(modifier = Modifier.height(6.dp))
                        Text(
                            text = "📌 High-ROI Definitions (${allConcepts.size})",
                            fontWeight = FontWeight.Bold,
                            fontSize = 13.sp,
                            color = RoyalBlue
                        )
                    }
                    items(allConcepts.size) { idx ->
                        Text(
                            text = "• ${formatNcertNotation(allConcepts[idx])}",
                            fontSize = 12.sp,
                            color = MaterialTheme.colorScheme.onSurface
                        )
                    }

                    if (subjectMistakes.isNotEmpty()) {
                        item {
                            Spacer(modifier = Modifier.height(6.dp))
                            Text(
                                text = "🚨 Your Top Unresolved Mistakes (${subjectMistakes.size})",
                                fontWeight = FontWeight.Bold,
                                fontSize = 13.sp,
                                color = Color(0xFFDC2626)
                            )
                        }
                        items(subjectMistakes.size) { idx ->
                            val m = subjectMistakes[idx]
                            Surface(
                                shape = RoundedCornerShape(8.dp),
                                color = Color(0xFFFFE4E6),
                                modifier = Modifier.fillMaxWidth()
                            ) {
                                Column(modifier = Modifier.padding(8.dp)) {
                                    Text(m.questionText, fontSize = 12.sp, fontWeight = FontWeight.SemiBold, color = Color(0xFF881337))
                                    Text("Correct: ${m.correctAnswer}", fontSize = 11.sp, color = Color(0xFF065F46))
                                }
                            }
                        }
                    }
                }
            }
        },
        confirmButton = {
            Button(onClick = onDismiss) {
                Text("Done")
            }
        }
    )
}
