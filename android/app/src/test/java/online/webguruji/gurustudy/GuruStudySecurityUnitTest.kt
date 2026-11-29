package online.webguruji.gurustudy

import online.webguruji.gurustudy.security.CryptoAndDrmManager
import online.webguruji.gurustudy.security.ExamFocusGuard
import online.webguruji.gurustudy.security.StrikeAction
import online.webguruji.gurustudy.security.ZeroPiiLogger
import org.junit.Assert.*
import org.junit.Test

/**
 * Vol 2 Prompts 97 & 98: Security, Anti-Cheat & Zero-PII Verification Unit Tests.
 */
class GuruStudySecurityUnitTest {

    @Test
    fun examFocusGuard_escalatesToAutoSubmitOnStrike3() {
        val guard = ExamFocusGuard(maxStrikes = 3)
        assertEquals(StrikeAction.STRIKE_1_WARNING, guard.onAppLeftOrFocusLost("focus_lost"))
        assertEquals(StrikeAction.STRIKE_2_FINAL_WARNING, guard.onAppLeftOrFocusLost("focus_lost"))
        assertEquals(StrikeAction.STRIKE_3_AUTO_SUBMIT, guard.onAppLeftOrFocusLost("focus_lost"))
        assertFalse(guard.isVerifiedFairPlay())
        assertEquals(3, guard.auditLogs.size)
    }

    @Test
    fun deterministicShuffle_producesUniqueOrderPerAttemptSeed() {
        val questions = (1..20).toList()
        val orderA = ExamFocusGuard.deterministicShuffle(questions, "attempt_student_A")
        val orderB = ExamFocusGuard.deterministicShuffle(questions, "attempt_student_B")
        val orderARepeat = ExamFocusGuard.deterministicShuffle(questions, "attempt_student_A")

        assertEquals(orderA, orderARepeat)
        assertNotEquals(orderA, orderB)
    }

    @Test
    fun zeroPiiLogger_stripsEmailsPhonesJwtsAndKeys() {
        val raw = "User aarav@example.com phone 9876543210 jwt eyJhbGciOiJIUzI1NiJ9.abc.def key AIzaSyD12345678901234567890"
        val clean = ZeroPiiLogger.sanitize(raw)
        assertFalse(clean.contains("aarav@example.com"))
        assertFalse(clean.contains("9876543210"))
        assertFalse(clean.contains("eyJhbGciOiJIUzI1NiJ9"))
        assertFalse(clean.contains("AIzaSyD"))
        assertTrue(clean.contains("[REDACTED_EMAIL]"))
        assertTrue(clean.contains("[REDACTED_PHONE]"))
        assertTrue(clean.contains("[REDACTED_JWT]"))
        assertTrue(clean.contains("[REDACTED_API_KEY]"))
    }

    @Test
    fun hmacRequestSigning_generatesTimestampNonceAndSignature() {
        val headers = CryptoAndDrmManager.signRequestPayload(
            method = "POST",
            path = "/functions/v1/submit-exam",
            bodyJson = """{"score":78}""",
            secretKeyBytes = "test-secret-key".toByteArray()
        )
        assertTrue(headers.containsKey("X-Guru-Timestamp"))
        assertTrue(headers.containsKey("X-Guru-Nonce"))
        assertTrue(headers.containsKey("X-Guru-Signature"))
        assertTrue(headers["X-Guru-Signature"]!!.isNotBlank())
    }
}
