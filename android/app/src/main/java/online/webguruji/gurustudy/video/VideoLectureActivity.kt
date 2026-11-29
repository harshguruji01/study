package online.webguruji.gurustudy.video

import android.app.PictureInPictureParams
import android.content.Intent
import android.content.pm.ActivityInfo
import android.content.res.Configuration
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.util.Rational
import android.webkit.WebChromeClient
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.viewinterop.AndroidView
import online.webguruji.gurustudy.data.model.TimestampNote
import online.webguruji.gurustudy.data.repository.StudyRepository
import online.webguruji.gurustudy.ui.components.SafeSingleLineBadge
import online.webguruji.gurustudy.ui.theme.EmeraldGreen
import online.webguruji.gurustudy.ui.theme.GuruStudyTheme
import online.webguruji.gurustudy.ui.theme.RoyalBlue
import java.util.UUID

/**
 * Vol 1 Prompts 12, 13, 14, 15:
 * Distraction-Free YouTube Player, Timestamped Notes, Picture-in-Picture (PiP) & Watch-Progress Tracker.
 */
class VideoLectureActivity : ComponentActivity() {

    private var webViewRef: WebView? = null
    private var isInPipModeState by mutableStateOf(false)

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val videoId = intent.getStringExtra("VIDEO_ID") ?: "M1xZ_yJ9v6A"
        val title = intent.getStringExtra("TITLE") ?: "Class 10 NCERT Lecture"
        val teacher = intent.getStringExtra("TEACHER") ?: "GuruStudy Educator"
        val chapterKey = intent.getStringExtra("CHAPTER_KEY") ?: "general"
        val durationSec = intent.getIntExtra("DURATION_SEC", 3600).coerceAtLeast(60)
        val summaryText = intent.getStringExtra("SUMMARY_TEXT") ?: ""

        val repository = StudyRepository(this)
        val initialPos = repository.getVideoPositionSec(videoId)

        setContent {
            GuruStudyTheme(
                themeMode = repository.getThemeMode(),
                darkTheme = repository.isDarkMode(),
                accent = repository.getAccentColor(),
                fontScale = repository.getFontSizeScale()
            ) {
                VideoLectureScreenContent(
                    videoId = videoId,
                    title = title,
                    teacher = teacher,
                    chapterKey = chapterKey,
                    durationSeconds = durationSec,
                    initialPositionSec = initialPos,
                    summaryText = summaryText,
                    isPipMode = isInPipModeState,
                    repository = repository,
                    onBindWebView = { webViewRef = it },
                    onEnterPip = { enterPipIfSupported() },
                    onToggleLandscape = {
                        requestedOrientation = if (requestedOrientation == ActivityInfo.SCREEN_ORIENTATION_LANDSCAPE) {
                            ActivityInfo.SCREEN_ORIENTATION_PORTRAIT
                        } else {
                            ActivityInfo.SCREEN_ORIENTATION_LANDSCAPE
                        }
                    },
                    onOpenExternalYoutube = {
                        val searchUrl = if (videoId.startsWith("search_")) {
                            "https://www.youtube.com/results?search_query=" + Uri.encode("Class 10 CBSE $title")
                        } else {
                            "https://www.youtube.com/watch?v=$videoId"
                        }
                        try {
                            startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(searchUrl)))
                        } catch (e: Exception) {
                            Toast.makeText(this, "YouTube app not available", Toast.LENGTH_SHORT).show()
                        }
                    },
                    onBack = { finish() }
                )
            }
        }
    }

    private fun enterPipIfSupported() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val params = PictureInPictureParams.Builder()
                .setAspectRatio(Rational(16, 9))
                .build()
            enterPictureInPictureMode(params)
        } else {
            Toast.makeText(this, "PiP requires Android 8.0+", Toast.LENGTH_SHORT).show()
        }
    }

    override fun onPictureInPictureModeChanged(isInPictureInPictureMode: Boolean, newConfig: Configuration) {
        super.onPictureInPictureModeChanged(isInPictureInPictureMode, newConfig)
        isInPipModeState = isInPictureInPictureMode
    }

    override fun onDestroy() {
        webViewRef?.destroy()
        super.onDestroy()
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun VideoLectureScreenContent(
    videoId: String,
    title: String,
    teacher: String,
    chapterKey: String,
    durationSeconds: Int,
    initialPositionSec: Int,
    summaryText: String,
    isPipMode: Boolean,
    repository: StudyRepository,
    onBindWebView: (WebView) -> Unit,
    onEnterPip: () -> Unit,
    onToggleLandscape: () -> Unit,
    onOpenExternalYoutube: () -> Unit,
    onBack: () -> Unit
) {
    var playbackSpeed by remember { mutableFloatStateOf(1.0f) }
    var currentSecond by remember { mutableIntStateOf(initialPositionSec) }
    var watchPercent by remember { mutableIntStateOf(repository.getVideoWatchPercent(videoId)) }
    var notes by remember { mutableStateOf(repository.getTimestampNotesForVideo(videoId)) }
    var noteInput by remember { mutableStateOf("") }
    var showSplitNotes by remember { mutableStateOf(false) }
    var webViewInstance by remember { mutableStateOf<WebView?>(null) }

    val formattedTime = remember(currentSecond) {
        val m = currentSecond / 60
        val s = currentSecond % 60
        String.format("%02d:%02d", m, s)
    }

    // Track watch progress every 5s when active
    LaunchedEffect(currentSecond) {
        val pct = ((currentSecond.toFloat() / durationSeconds.toFloat()) * 100f).toInt().coerceIn(0, 100)
        watchPercent = maxOf(watchPercent, pct)
        repository.saveVideoProgress(videoId, currentSecond, watchPercent)
    }

    Scaffold(
        topBar = {
            if (!isPipMode) {
                TopAppBar(
                    title = {
                        Column {
                            Text(
                                text = title,
                                fontSize = 15.sp,
                                fontWeight = FontWeight.Bold,
                                color = Color.White,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                            Text(
                                text = "$teacher • $watchPercent% watched",
                                fontSize = 11.sp,
                                color = Color(0xFFBAE6FD),
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                        }
                    },
                    navigationIcon = {
                        IconButton(onClick = onBack) {
                            Text("←", fontSize = 20.sp, color = Color.White)
                        }
                    },
                    actions = {
                        TextButton(onClick = onEnterPip) {
                            Text("PiP", color = Color.White, fontWeight = FontWeight.Bold)
                        }
                    },
                    colors = TopAppBarDefaults.topAppBarColors(containerColor = RoyalBlue)
                )
            }
        }
    ) { paddingValues ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(paddingValues)
                .background(MaterialTheme.colorScheme.background)
        ) {
            // Distraction-Free YouTube Embed Player
            val embedUrl = if (videoId.startsWith("search_")) {
                "https://m.youtube.com/results?search_query=" + Uri.encode("Class 10 CBSE $title")
            } else {
                "https://www.youtube-nocookie.com/embed/$videoId?rel=0&modestbranding=1&playsinline=1&start=$initialPositionSec"
            }

            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .aspectRatio(16f / 9f)
                    .background(Color.Black)
            ) {
                AndroidView(
                    factory = { ctx ->
                        WebView(ctx).apply {
                            settings.javaScriptEnabled = true
                            settings.domStorageEnabled = true
                            settings.mediaPlaybackRequiresUserGesture = false
                            settings.cacheMode = WebSettings.LOAD_DEFAULT
                            webChromeClient = WebChromeClient()
                            webViewClient = WebViewClient()
                            loadUrl(embedUrl)
                            webViewInstance = this
                            onBindWebView(this)
                        }
                    },
                    modifier = Modifier.fillMaxSize()
                )
            }

            if (!isPipMode) {
                // Playback Controls Bar (Speed, -10s, +10s, Fullscreen, YouTube Fallback)
                LazyRow(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 12.dp, vertical = 8.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    item {
                        OutlinedButton(
                            onClick = { currentSecond = (currentSecond - 10).coerceAtLeast(0) },
                            contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp),
                            modifier = Modifier.defaultMinSize(minHeight = 40.dp)
                        ) { Text("⏪ 10s", fontSize = 12.sp, maxLines = 1) }
                    }
                    item {
                        OutlinedButton(
                            onClick = { currentSecond = (currentSecond + 10).coerceAtMost(durationSeconds) },
                            contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp),
                            modifier = Modifier.defaultMinSize(minHeight = 40.dp)
                        ) { Text("10s ⏩", fontSize = 12.sp, maxLines = 1) }
                    }
                    items(listOf(1.0f, 1.25f, 1.5f, 1.75f, 2.0f)) { speed ->
                        FilterChip(
                            selected = playbackSpeed == speed,
                            onClick = {
                                playbackSpeed = speed
                                webViewInstance?.evaluateJavascript(
                                    "document.querySelector('video')?.playbackRate = $speed;",
                                    null
                                )
                            },
                            label = { Text("${speed}x", maxLines = 1, softWrap = false) }
                        )
                    }
                    item {
                        OutlinedButton(
                            onClick = onToggleLandscape,
                            contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp),
                            modifier = Modifier.defaultMinSize(minHeight = 40.dp)
                        ) { Text("⛶ Rotate", fontSize = 12.sp, maxLines = 1) }
                    }
                    item {
                        OutlinedButton(
                            onClick = onOpenExternalYoutube,
                            contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp),
                            modifier = Modifier.defaultMinSize(minHeight = 40.dp)
                        ) { Text("▶ YouTube", fontSize = 12.sp, maxLines = 1) }
                    }
                }

                // Watch Progress & Split Notes Toggle
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 14.dp, vertical = 4.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    SafeSingleLineBadge(
                        text = if (watchPercent >= 90) "✅ Completed ($watchPercent%)" else "📺 Progress: $watchPercent%",
                        containerColor = if (watchPercent >= 90) Color(0xFFD1FAE5) else Color(0xFFDBEAFE),
                        contentColor = if (watchPercent >= 90) Color(0xFF065F46) else Color(0xFF1E40AF)
                    )
                    TextButton(onClick = { showSplitNotes = !showSplitNotes }) {
                        Text(
                            text = if (showSplitNotes) "Hide NCERT Notes" else "📖 Split NCERT Notes",
                            fontSize = 12.sp,
                            maxLines = 1
                        )
                    }
                }

                if (showSplitNotes && summaryText.isNotBlank()) {
                    Card(
                        shape = RoundedCornerShape(12.dp),
                        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 14.dp, vertical = 4.dp)
                    ) {
                        Text(
                            text = summaryText,
                            fontSize = 12.5.sp,
                            color = MaterialTheme.colorScheme.onSurface,
                            maxLines = 5,
                            overflow = TextOverflow.Ellipsis,
                            modifier = Modifier.padding(12.dp)
                        )
                    }
                }

                // Timestamped Note Composer (Prompt 13)
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 14.dp, vertical = 6.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    OutlinedTextField(
                        value = noteInput,
                        onValueChange = { noteInput = it },
                        placeholder = { Text("Add note at $formattedTime...") },
                        singleLine = true,
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(12.dp)
                    )
                    Spacer(modifier = Modifier.width(8.dp))
                    Button(
                        onClick = {
                            if (noteInput.isNotBlank()) {
                                val newNote = TimestampNote(
                                    id = UUID.randomUUID().toString(),
                                    videoId = videoId,
                                    chapterKey = chapterKey,
                                    timestampSeconds = currentSecond,
                                    timestampFormatted = formattedTime,
                                    noteText = noteInput.trim()
                                )
                                repository.addTimestampNote(newNote)
                                notes = repository.getTimestampNotesForVideo(videoId)
                                noteInput = ""
                            }
                        },
                        colors = ButtonDefaults.buttonColors(containerColor = EmeraldGreen),
                        shape = RoundedCornerShape(12.dp),
                        modifier = Modifier.defaultMinSize(minHeight = 48.dp)
                    ) {
                        Text("+ Note", color = Color.White, maxLines = 1)
                    }
                }

                // Saved Timestamp Notes List
                LazyColumn(
                    modifier = Modifier
                        .fillMaxWidth()
                        .weight(1f)
                        .padding(horizontal = 14.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    items(notes) { note ->
                        Card(
                            shape = RoundedCornerShape(10.dp),
                            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                            modifier = Modifier
                                .fillMaxWidth()
                                .clickable {
                                    currentSecond = note.timestampSeconds
                                    webViewInstance?.evaluateJavascript(
                                        "var v=document.querySelector('video'); if(v){v.currentTime=${note.timestampSeconds};}",
                                        null
                                    )
                                }
                        ) {
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .padding(12.dp),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                SafeSingleLineBadge(
                                    text = "⏱ ${note.timestampFormatted}",
                                    containerColor = Color(0xFFDBEAFE),
                                    contentColor = RoyalBlue
                                )
                                Spacer(modifier = Modifier.width(10.dp))
                                Text(
                                    text = note.noteText,
                                    fontSize = 13.sp,
                                    color = MaterialTheme.colorScheme.onSurface,
                                    modifier = Modifier.weight(1f)
                                )
                            }
                        }
                    }
                }
            }
        }
    }
}
