package online.webguruji.gurustudy.data.repository

import online.webguruji.gurustudy.data.model.CbtQuestion
import online.webguruji.gurustudy.data.model.CbtQuestionType
import online.webguruji.gurustudy.data.model.NcertSubject
import online.webguruji.gurustudy.data.model.RubricStep

/**
 * Vol 1 Prompts 16, 18, 19: Generates an authentic CBSE Class 10 80-mark pattern CBT paper (Sections A–E).
 */
object CbtPaperGenerator {

    fun generate80MarkPaper(subject: NcertSubject?, totalMarksMode: Int = 80): List<CbtQuestion> {
        val subjName = subject?.name ?: "Science & Mathematics"
        val questions = mutableListOf<CbtQuestion>()
        var qNum = 1

        // Pull real MCQs from NCERT bank
        val poolMcqs = subject?.books?.flatMap { b ->
            b.chapters.flatMap { ch -> ch.mcqs.map { ch.title to it } }
        }?.shuffled().orEmpty()

        val secACount = if (totalMarksMode == 80) 16 else if (totalMarksMode == 40) 8 else 5
        poolMcqs.take(secACount).forEach { (chTitle, mcq) ->
            questions.add(
                CbtQuestion(
                    id = "q_${qNum++}",
                    section = "A",
                    type = CbtQuestionType.MCQ,
                    subjectName = subjName,
                    chapterTitle = chTitle,
                    questionText = mcq.question,
                    options = mcq.options,
                    correctOptionIndex = mcq.correctIndex,
                    maxMarks = 1.0,
                    modelAnswer = mcq.explanation
                )
            )
        }

        // Assertion-Reason questions in Section A (Prompt 18)
        val arCount = if (totalMarksMode >= 40) 4 else 2
        val arTemplates = listOf(
            Triple(
                "Real Numbers",
                "The product of two consecutive positive integers is always divisible by 2.",
                "Out of any two consecutive integers, one is always even and the other is odd."
            ),
            Triple(
                "Chemical Reactions",
                "Respiration is considered an exothermic reaction.",
                "During respiration, glucose combines with oxygen in cells to release energy."
            ),
            Triple(
                "Electricity",
                "Tungsten is used almost exclusively for filament of electric lamps.",
                "Tungsten has a very high melting point (3380°C) and high resistivity."
            ),
            Triple(
                "Quadratic Equations",
                "If discriminant D = b² - 4ac > 0, the quadratic equation has two distinct real roots.",
                "A positive discriminant ensures √D is a non-zero real number."
            )
        )
        val arOptions = listOf(
            "Both (A) and (R) are true and (R) is the correct explanation of (A).",
            "Both (A) and (R) are true but (R) is NOT the correct explanation of (A).",
            "(A) is true but (R) is false.",
            "(A) is false but (R) is true."
        )
        arTemplates.take(arCount).forEach { (ch, a, r) ->
            questions.add(
                CbtQuestion(
                    id = "q_${qNum++}",
                    section = "A",
                    type = CbtQuestionType.ASSERTION_REASON,
                    subjectName = subjName,
                    chapterTitle = ch,
                    questionText = "Assertion-Reason Question",
                    assertionText = a,
                    reasonText = r,
                    options = arOptions,
                    correctOptionIndex = 0,
                    maxMarks = 1.0,
                    modelAnswer = "Option (A): Both Assertion and Reason are true and Reason correctly explains Assertion."
                )
            )
        }

        // Section B: 2-Mark Very Short Answer with Step-Marking Rubric
        val secBCount = if (totalMarksMode == 80) 5 else 2
        for (i in 1..secBCount) {
            val ch = subject?.books?.firstOrNull()?.chapters?.getOrNull(i % (subject.books.firstOrNull()?.chapters?.size ?: 1))
            questions.add(
                CbtQuestion(
                    id = "q_${qNum++}",
                    section = "B",
                    type = CbtQuestionType.SUBJECTIVE_2M,
                    subjectName = subjName,
                    chapterTitle = ch?.title ?: "Core Chapter $i",
                    questionText = ch?.importantQuestions?.firstOrNull()?.question
                        ?: "State and explain the fundamental principle from ${ch?.title ?: subjName} with one balanced example.",
                    maxMarks = 2.0,
                    modelAnswer = ch?.importantQuestions?.firstOrNull()?.solution
                        ?: "1. Clear definition/formula (1M). 2. Verified NCERT example or calculation (1M).",
                    rubricSteps = listOf(
                        RubricStep("Correct Formula / Principle stated", 1.0),
                        RubricStep("Accurate Substitution / Example & Units", 1.0)
                    )
                )
            )
        }

        // Section C: 3-Mark Short Answer with Step-Marking Rubric
        val secCCount = if (totalMarksMode == 80) 6 else 2
        for (i in 1..secCCount) {
            val ch = subject?.books?.firstOrNull()?.chapters?.getOrNull((i + 2) % (subject.books.firstOrNull()?.chapters?.size ?: 1))
            questions.add(
                CbtQuestion(
                    id = "q_${qNum++}",
                    section = "C",
                    type = CbtQuestionType.SUBJECTIVE_3M,
                    subjectName = subjName,
                    chapterTitle = ch?.title ?: "Chapter $i",
                    questionText = "Solve & justify with proper steps: Derive or verify the key result in ${ch?.title ?: subjName} and explain its board-exam application.",
                    maxMarks = 3.0,
                    modelAnswer = "Given data & diagram (1M) -> Formula & step-by-step substitution (1M) -> Final answer with SI unit / conclusion (1M).",
                    rubricSteps = listOf(
                        RubricStep("Given Data & Neat Diagram", 1.0),
                        RubricStep("Formula & Step-by-Step Working", 1.0),
                        RubricStep("Final Answer with Unit / Conclusion", 1.0)
                    )
                )
            )
        }

        // Section D: 5-Mark Long Answer with Step-Marking Rubric
        val secDCount = if (totalMarksMode == 80) 4 else 1
        for (i in 1..secDCount) {
            val ch = subject?.books?.firstOrNull()?.chapters?.getOrNull((i + 4) % (subject.books.firstOrNull()?.chapters?.size ?: 1))
            questions.add(
                CbtQuestion(
                    id = "q_${qNum++}",
                    section = "D",
                    type = CbtQuestionType.SUBJECTIVE_5M,
                    subjectName = subjName,
                    chapterTitle = ch?.title ?: "High-Weightage Chapter $i",
                    questionText = "Long Answer (5 Marks): Explain the complete derivation, ray/circuit diagram or proof for ${ch?.title ?: subjName}, and solve the numerical extension.",
                    maxMarks = 5.0,
                    modelAnswer = "Diagram/Setup (1M) + Statement & Formula (1.5M) + Derivation/Working (1.5M) + Final Result & Significance (1M).",
                    rubricSteps = listOf(
                        RubricStep("Labeled Diagram / Setup", 1.0),
                        RubricStep("Core Statement & Formula", 1.5),
                        RubricStep("Complete Step-by-Step Derivation", 1.5),
                        RubricStep("Final Answer & Verification", 1.0)
                    )
                )
            )
        }

        // Section E: 4-Mark Case Study (Split-Scroll)
        val secECount = if (totalMarksMode == 80) 3 else 1
        for (i in 1..secECount) {
            questions.add(
                CbtQuestion(
                    id = "q_${qNum++}",
                    section = "E",
                    type = CbtQuestionType.CASE_STUDY,
                    subjectName = subjName,
                    chapterTitle = "Case Study $i",
                    casePassage = "Case Study Passage $i ($subjName): A Class 10 student conducts an experiment / field survey aligned with NCERT competency-based assessment. Observe the trend: as the primary variable doubles, the measured response follows a quadratic / proportional law under standard conditions.",
                    questionText = "Based on the passage above, identify the correct relationship and conclusion for sub-parts (i), (ii), and (iii):",
                    options = listOf(
                        "Directly proportional & verified by NCERT law",
                        "Inversely proportional with constant slope",
                        "Independent of initial boundary conditions",
                        "Non-linear with zero intercept"
                    ),
                    correctOptionIndex = 0,
                    maxMarks = 4.0,
                    modelAnswer = "Sub-question (i): 1M, (ii): 1M, (iii): 2M — Follows standard NCERT competency model."
                )
            )
        }

        return questions
    }
}
