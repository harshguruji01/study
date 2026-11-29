package online.webguruji.gurustudy

import online.webguruji.gurustudy.data.model.NcertSubject
import online.webguruji.gurustudy.data.model.UserProfile
import online.webguruji.gurustudy.data.repository.CbtPaperGenerator
import online.webguruji.gurustudy.data.sync.RemoteContentSyncManager
import online.webguruji.gurustudy.ui.components.formatNcertNotation
import org.junit.Assert.*
import org.junit.Test

/**
 * Vol 1 Prompt 47: Automated Unit Test Suite covering:
 * (1) CBT 80-mark paper generation & section structure
 * (2) Academic Rank & XP tier logic
 * (3) NCERT chemical/formula notation formatting
 * (4) SHA-256 content integrity verification
 */
class GuruStudyCoreUnitTest {

    @Test
    fun cbt80MarkPaper_containsAllFiveSections() {
        val paper = CbtPaperGenerator.generate80MarkPaper(subject = null, totalMarksMode = 80)
        assertTrue("Paper should not be empty", paper.isNotEmpty())
        val sections = paper.map { it.section }.toSet()
        assertTrue(sections.containsAll(listOf("A", "B", "C", "D", "E")))
    }

    @Test
    fun subject20Paper_returnsExactly20Questions() {
        val paper = CbtPaperGenerator.generateSubject20Paper(subject = null)
        assertEquals(20, paper.size)
    }

    @Test
    fun universal50Paper_returnsExactly50QuestionsPerTest() {
        val test1 = CbtPaperGenerator.generateUniversal50Paper(emptyList(), 1)
        val test100 = CbtPaperGenerator.generateUniversal50Paper(emptyList(), 100)
        assertEquals(50, test1.size)
        assertEquals(50, test100.size)
    }

    @Test
    fun userProfile_academicRank_scalesWithXp() {
        assertEquals("Scholar", UserProfile(xpPoints = 100).academicRank)
        assertEquals("Board Contender", UserProfile(xpPoints = 1200).academicRank)
        assertEquals("Distinction Pro", UserProfile(xpPoints = 3000).academicRank)
        assertEquals("Topper Elite", UserProfile(xpPoints = 5500).academicRank)
    }

    @Test
    fun ncertNotation_formatsChemicalSubscriptsAndArrows() {
        val formatted = formatNcertNotation("CaCO3 -> CaO + CO2 + H2O")
        assertTrue(formatted.contains("CaCO₃"))
        assertTrue(formatted.contains("→"))
        assertTrue(formatted.contains("CO₂"))
        assertTrue(formatted.contains("H₂O"))
    }

    @Test
    fun sha256Verification_acceptsValidAndRejectsTampered() {
        val payload = """{"chapter":1,"title":"Real Numbers"}"""
        val digest = java.security.MessageDigest.getInstance("SHA-256")
            .digest(payload.toByteArray(Charsets.UTF_8))
            .joinToString("") { "%02x".format(it) }

        assertTrue(RemoteContentSyncManager.verifySha256(payload, digest))
        assertFalse(RemoteContentSyncManager.verifySha256(payload + " ", digest))
    }
}
