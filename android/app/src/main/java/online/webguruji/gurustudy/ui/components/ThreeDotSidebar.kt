package online.webguruji.gurustudy.ui.components

import android.content.Intent
import android.net.Uri
import android.widget.Toast
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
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
import online.webguruji.gurustudy.ui.theme.EmeraldGreen
import online.webguruji.gurustudy.ui.theme.RoyalBlue

/**
 * Optional Google Auth Prompt on App Launch:
 * Allows student to sign in with Google to recover previous progress,
 * or skip to continue with a fresh student UI.
 */
@Composable
fun OptionalGoogleAuthLaunchDialog(
    onGoogleSignIn: () -> Unit,
    onContinueAsNewStudent: () -> Unit
) {
    AlertDialog(
        onDismissRequest = onContinueAsNewStudent,
        shape = RoundedCornerShape(18.dp),
        title = {
            Text(
                text = "🔐 Sync & Recover Progress",
                fontWeight = FontWeight.Bold,
                fontSize = 17.sp
            )
        },
        text = {
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text(
                    text = "Sign in with Google to save your CBSE Class 10 notes, streaks, and mock scores—or recover your previous study data.",
                    fontSize = 13.5.sp
                )
                Text(
                    text = "You can also skip and use GuruStudy 100% offline as a new student.",
                    fontSize = 12.sp,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        },
        confirmButton = {
            Button(
                onClick = onGoogleSignIn,
                colors = ButtonDefaults.buttonColors(containerColor = RoyalBlue)
            ) {
                Text("Sign in with Google", color = Color.White, maxLines = 1)
            }
        },
        dismissButton = {
            TextButton(onClick = onContinueAsNewStudent) {
                Text("Skip (New Student)", maxLines = 1)
            }
        }
    )
}

/**
 * Three-Dot Sidebar Drawer Content:
 * Includes Google Auth, Privacy Policy, Terms & Conditions, Admin/Owner, and OTA Update check.
 */
@Composable
fun ThreeDotSidebarContent(
    userProfile: UserProfile,
    googleAccountEmail: String?,
    onGoogleSignIn: () -> Unit,
    onGoogleSignOut: () -> Unit,
    onCheckForUpdates: () -> Unit,
    onCloseDrawer: () -> Unit
) {
    val context = LocalContext.current
    var activeInfoDialog by remember { mutableStateOf<String?>(null) } // "PRIVACY", "TERMS", "ADMIN"

    ModalDrawerSheet(
        modifier = Modifier.width(300.dp)
    ) {
        Column(
            modifier = Modifier
                .fillMaxHeight()
                .verticalScroll(rememberScrollState())
                .padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            // Header
            Row(verticalAlignment = Alignment.CenterVertically) {
                Surface(
                    shape = CircleShape,
                    color = RoyalBlue,
                    modifier = Modifier.size(44.dp)
                ) {
                    Box(contentAlignment = Alignment.Center) {
                        Text(
                            text = userProfile.fullName.take(1).uppercase().ifBlank { "G" },
                            color = Color.White,
                            fontWeight = FontWeight.Bold,
                            fontSize = 18.sp
                        )
                    }
                }
                Spacer(modifier = Modifier.width(12.dp))
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        text = userProfile.fullName.ifBlank { "New Student" },
                        fontWeight = FontWeight.Bold,
                        fontSize = 15.sp,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                    Text(
                        text = googleAccountEmail ?: "Guest Mode (Offline)",
                        fontSize = 11.5.sp,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }
            }

            HorizontalDivider(modifier = Modifier.padding(vertical = 4.dp))

            // Google Auth Card
            Card(
                shape = RoundedCornerShape(12.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f))
            ) {
                Column(modifier = Modifier.padding(12.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text(
                        text = if (googleAccountEmail != null) "✅ Cloud Sync Active" else "☁️ Save & Recover Work",
                        fontWeight = FontWeight.Bold,
                        fontSize = 13.sp,
                        color = RoyalBlue
                    )
                    if (googleAccountEmail == null) {
                        Button(
                            onClick = {
                                onCloseDrawer()
                                onGoogleSignIn()
                            },
                            colors = ButtonDefaults.buttonColors(containerColor = RoyalBlue),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Text("Sign up / Sign in with Google", color = Color.White, fontSize = 12.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        }
                    } else {
                        OutlinedButton(
                            onClick = {
                                onGoogleSignOut()
                                Toast.makeText(context, "Signed out from Google Sync", Toast.LENGTH_SHORT).show()
                            },
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Text("Sign Out Google", fontSize = 12.sp, maxLines = 1)
                        }
                    }
                }
            }

            Spacer(modifier = Modifier.height(4.dp))

            SidebarMenuItem(icon = "🔒", title = "Privacy Policy") { activeInfoDialog = "PRIVACY" }
            SidebarMenuItem(icon = "📜", title = "Terms & Conditions") { activeInfoDialog = "TERMS" }
            SidebarMenuItem(icon = "👑", title = "Admin & Owner") { activeInfoDialog = "ADMIN" }
            SidebarMenuItem(icon = "🔄", title = "Check for App Updates") {
                onCloseDrawer()
                onCheckForUpdates()
            }
            SidebarMenuItem(icon = "🌐", title = "Open study.webguruji.online") {
                onCloseDrawer()
                try {
                    context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://study.webguruji.online")))
                } catch (_: Exception) {}
            }
        }
    }

    if (activeInfoDialog != null) {
        val (title, body) = when (activeInfoDialog) {
            "PRIVACY" -> "🔒 Privacy Policy" to "GuruStudy respects student privacy (India DPDP Act compliant). Study notes, streaks, and mock scores stay offline on your device unless you opt in to Google Sign-In cloud sync. Zero PII is shared with third parties."
            "TERMS" -> "📜 Terms & Conditions" to "GuruStudy is an educational CBSE Class 10 companion. Official Sunday Leaderboard exams enforce anti-cheat proctoring (FLAG_SECURE & focus guard). Users must maintain academic integrity."
            else -> "👑 Admin & Owner" to "Owner & Lead Architect: HarshGuruJi\nPlatform: https://study.webguruji.online\nSupport: contact@webguruji.online\nVersion: v2.3.2 (CBSE 2026–27)"
        }
        AlertDialog(
            onDismissRequest = { activeInfoDialog = null },
            title = { Text(title, fontWeight = FontWeight.Bold) },
            text = { Text(body, fontSize = 13.5.sp) },
            confirmButton = {
                Button(onClick = { activeInfoDialog = null }) { Text("Close") }
            }
        )
    }
}

@Composable
private fun SidebarMenuItem(icon: String, title: String, onClick: () -> Unit) {
    Surface(
        shape = RoundedCornerShape(10.dp),
        color = Color.Transparent,
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
    ) {
        Row(
            modifier = Modifier.padding(horizontal = 10.dp, vertical = 12.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(icon, fontSize = 16.sp)
            Spacer(modifier = Modifier.width(12.dp))
            Text(
                text = title,
                fontSize = 14.sp,
                fontWeight = FontWeight.Medium,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
                modifier = Modifier.weight(1f)
            )
        }
    }
}
