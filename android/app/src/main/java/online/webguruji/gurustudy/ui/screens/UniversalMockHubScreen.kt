package online.webguruji.gurustudy.ui.screens

import android.content.Intent
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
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
import online.webguruji.gurustudy.data.repository.StudyRepository
import online.webguruji.gurustudy.ui.components.SafeSingleLineBadge
import online.webguruji.gurustudy.ui.theme.EmeraldGreen
import online.webguruji.gurustudy.ui.theme.RoyalBlue

/**
 * Dedicated Universal Mock Test Hub:
 * 100 Combined-Subject Mock Tests (Test #1 to Test #100), each with 50 questions across all subjects.
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun UniversalMockHubScreen(
    repository: StudyRepository,
    onBack: () -> Unit
) {
    val context = LocalContext.current
    var filterMode by remember { mutableStateOf("All") } // "All", "Completed", "Pending"
    val records = remember { repository.getAllMockTestRecords() }

    val allTests = remember(records, filterMode) {
        (1..100).map { num ->
            val rec = records.find { it.title == "Universal Mock #$num" }
            num to rec
        }.filter { (_, rec) ->
            when (filterMode) {
                "Completed" -> rec != null
                "Pending" -> rec == null
                else -> true
            }
        }
    }

    Scaffold(
        topBar = {
            TopAppBar(
                title = {
                    Column {
                        Text(
                            text = "🌐 Universal Mock Tests (100)",
                            fontSize = 16.sp,
                            fontWeight = FontWeight.Bold,
                            color = Color.White,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                        Text(
                            text = "50 Combined Questions • All Subjects",
                            fontSize = 11.sp,
                            color = Color(0xFFBAE6FD),
                            maxLines = 1
                        )
                    }
                },
                navigationIcon = {
                    IconButton(onClick = onBack) {
                        Text("←", fontSize = 20.sp, color = Color.White)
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
                .padding(horizontal = 16.dp, vertical = 10.dp)
        ) {
            Row(
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                listOf("All", "Pending", "Completed").forEach { mode ->
                    FilterChip(
                        selected = filterMode == mode,
                        onClick = { filterMode = mode },
                        label = { Text(mode, maxLines = 1, softWrap = false) }
                    )
                }
            }

            Spacer(modifier = Modifier.height(8.dp))

            LazyColumn(
                verticalArrangement = Arrangement.spacedBy(10.dp),
                modifier = Modifier.fillMaxSize()
            ) {
                items(allTests, key = { it.first }) { (testNum, record) ->
                    Card(
                        shape = RoundedCornerShape(14.dp),
                        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                        elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(14.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Column(modifier = Modifier.weight(1f).padding(end = 10.dp)) {
                                Text(
                                    text = "Universal Mock Test #$testNum",
                                    fontSize = 15.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = MaterialTheme.colorScheme.onSurface,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis
                                )
                                Text(
                                    text = "50 Questions • Maths, Science, SST, Eng, Hindi, AI",
                                    fontSize = 11.5.sp,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis
                                )
                                if (record != null) {
                                    Spacer(modifier = Modifier.height(4.dp))
                                    SafeSingleLineBadge(
                                        text = "✓ Score: ${record.scoreObtained.toInt()}/50 (${record.accuracyPercent}%)",
                                        containerColor = Color(0xFFD1FAE5),
                                        contentColor = Color(0xFF065F46)
                                    )
                                }
                            }

                            Button(
                                onClick = {
                                    val intent = Intent(context, CbtExamActivity::class.java).apply {
                                        putExtra("UNIVERSAL_TEST_NUM", testNum)
                                        putExtra("TOTAL_MARKS", 50)
                                    }
                                    context.startActivity(intent)
                                },
                                colors = ButtonDefaults.buttonColors(
                                    containerColor = if (record != null) RoyalBlue else EmeraldGreen
                                ),
                                shape = RoundedCornerShape(10.dp),
                                contentPadding = PaddingValues(horizontal = 14.dp, vertical = 8.dp)
                            ) {
                                Text(
                                    text = if (record != null) "Retake" else "Start 50Q",
                                    color = Color.White,
                                    fontSize = 12.sp,
                                    maxLines = 1,
                                    softWrap = false
                                )
                            }
                        }
                    }
                }
            }
        }
    }
}
