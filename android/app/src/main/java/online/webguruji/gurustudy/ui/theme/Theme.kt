package online.webguruji.gurustudy.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

private val DarkColorScheme = darkColorScheme(
    primary = RoyalBlueLight,
    onPrimary = Color.White,
    primaryContainer = RoyalBlue,
    onPrimaryContainer = Color(0xFFDBEAFE),
    secondary = SkyBlue,
    onSecondary = Color.White,
    tertiary = AccentPurple,
    background = Slate900,
    surface = Slate800,
    onBackground = Color.White,
    onSurface = Color.White,
    surfaceVariant = Color(0xFF334155),
    onSurfaceVariant = Color(0xFFCBD5E1)
)

private val LightColorScheme = lightColorScheme(
    primary = RoyalBlue,
    onPrimary = Color.White,
    primaryContainer = Color(0xFFDBEAFE),
    onPrimaryContainer = RoyalBlue,
    secondary = SkyBlue,
    onSecondary = Color.White,
    tertiary = AccentPurple,
    background = Slate50,
    surface = Color.White,
    onBackground = Slate900,
    onSurface = Slate900,
    surfaceVariant = Slate100,
    onSurfaceVariant = Slate700
)

// Prompt 04: Eye-Care Sepia (warm low-blue-light palette for late-night reading)
private val SepiaColorScheme = lightColorScheme(
    primary = Color(0xFF92400E),
    onPrimary = Color.White,
    primaryContainer = Color(0xFFFDE68A),
    onPrimaryContainer = Color(0xFF451A03),
    secondary = Color(0xFFB45309),
    onSecondary = Color.White,
    tertiary = AccentPurple,
    background = SepiaBackground,
    surface = SepiaSurface,
    onBackground = SepiaText,
    onSurface = SepiaText,
    surfaceVariant = Color(0xFFEDD9B4),
    onSurfaceVariant = Color(0xFF78350F)
)

fun buildGuruTypography(scaleFactor: Float = 1.0f): Typography {
    return Typography(
        headlineMedium = TextStyle(
            fontFamily = FontFamily.SansSerif,
            fontWeight = FontWeight.Bold,
            fontSize = (22f * scaleFactor).sp,
            lineHeight = (28f * scaleFactor).sp
        ),
        titleLarge = TextStyle(
            fontFamily = FontFamily.SansSerif,
            fontWeight = FontWeight.Bold,
            fontSize = (18f * scaleFactor).sp,
            lineHeight = (24f * scaleFactor).sp
        ),
        titleMedium = TextStyle(
            fontFamily = FontFamily.SansSerif,
            fontWeight = FontWeight.SemiBold,
            fontSize = (15f * scaleFactor).sp,
            lineHeight = (21f * scaleFactor).sp
        ),
        bodyLarge = TextStyle(
            fontFamily = FontFamily.SansSerif,
            fontWeight = FontWeight.Normal,
            fontSize = (15f * scaleFactor).sp,
            lineHeight = (23f * scaleFactor).sp
        ),
        bodyMedium = TextStyle(
            fontFamily = FontFamily.SansSerif,
            fontWeight = FontWeight.Normal,
            fontSize = (13.5f * scaleFactor).sp,
            lineHeight = (20f * scaleFactor).sp
        ),
        labelLarge = TextStyle(
            fontFamily = FontFamily.SansSerif,
            fontWeight = FontWeight.SemiBold,
            fontSize = (13f * scaleFactor).sp,
            lineHeight = (18f * scaleFactor).sp
        ),
        labelSmall = TextStyle(
            fontFamily = FontFamily.SansSerif,
            fontWeight = FontWeight.Medium,
            fontSize = (11f * scaleFactor).sp,
            lineHeight = (15f * scaleFactor).sp
        )
    )
}

@Composable
fun GuruStudyTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    themeMode: String = if (darkTheme) "dark" else "light", // "light", "dark", "sepia"
    accent: String = "royal_blue",
    fontScale: String = "standard", // "small", "standard", "large"
    content: @Composable () -> Unit
) {
    val effectiveMode = when {
        themeMode == "sepia" -> "sepia"
        themeMode == "dark" || darkTheme -> "dark"
        else -> "light"
    }

    val primaryColor = when (accent) {
        "emerald" -> AccentEmerald
        "purple" -> AccentPurpleColor
        "crimson" -> AccentCrimson
        else -> when (effectiveMode) {
            "dark" -> RoyalBlueLight
            "sepia" -> Color(0xFF92400E)
            else -> RoyalBlue
        }
    }

    val baseScheme = when (effectiveMode) {
        "dark" -> DarkColorScheme
        "sepia" -> SepiaColorScheme
        else -> LightColorScheme
    }

    val colorScheme = baseScheme.copy(
        primary = primaryColor,
        primaryContainer = if (effectiveMode == "dark") primaryColor.copy(alpha = 0.3f) else primaryColor.copy(alpha = 0.15f)
    )

    val scaleFactor = when (fontScale) {
        "small" -> 0.92f
        "large" -> 1.14f
        else -> 1.0f
    }

    MaterialTheme(
        colorScheme = colorScheme,
        typography = buildGuruTypography(scaleFactor),
        content = content
    )
}
