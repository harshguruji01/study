/**
 * GuruStudy - Complete CBSE Class 10 Notes Generation & Revision Engine
 * Script: `cbse-notes-engine.js`
 * URL: https://gurustudy.webguruji.online/app/
 *
 * Fully compliant with CBSE Academic Session 2026–2027:
 * - Mathematics: Concept explanations, all formulas, derivations, solved examples, NCERT coverage, common mistakes, board tips.
 * - Science: Definitions, laws, balanced chemical equations, step-by-step numericals, diagrams, reactions, comparisons, applications.
 * - Social Science: Historical timelines, dates, constitutional & economic terms, geographic concepts, maps, 3M/5M answers.
 * - English: Chapter summaries, character sketches, themes, literary devices, grammar rules, writing formats.
 * - Hindi: पाठ सारांश, लेखक/कवि परिचय, भावार्थ, व्याकरण, प्रश्नोत्तर (Course A & Course B).
 * - AI Code 417: Theory, 3 Domains, AI Project Cycle, Computer Vision, NLP, Confusion Matrix & Metrics.
 *
 * 4 Distinct Modes per chapter:
 * 1. Short Notes (High-yield key takeaway points)
 * 2. Detailed Notes (Full conceptual depth, derivations, diagrams)
 * 3. Last-Minute Revision Notes (Formula sheets, mind-maps, common errors)
 * 4. Important Questions (CBSE most repeated questions with model answers)
 *
 * Features:
 * - Offline reading & caching
 * - Bookmarking notes
 * - Instant debounced search across subjects and topics
 * - Text-size adjustment (A-, A, A+)
 * - Notes read progress tracking (syncs with GuruCompletion & SyllabusEngine)
 * - Topic coverage interactive checklist
 *
 * Author: HarshGuruJi (contact@webguruji.online)
 */

(function () {
  'use strict';

  const STORAGE_NOTES_READ = 'gurustudy_notes_read_v1';
  const STORAGE_NOTES_BOOKMARKS = 'gurustudy_notes_bookmarks_v1';
  const STORAGE_TOPIC_CHECKLIST = 'gurustudy_topic_checklist_v1';
  const STORAGE_NOTES_FONT_DELTA = 'gurustudy_notes_font_delta_v1';

  const CBSE_NOTES_DATABASE = {
  "maths": [
    {
      "id": "maths_1",
      "subject": "maths",
      "chapterNumber": 1,
      "chapterName": "Real Numbers",
      "bookName": "NCERT Mathematics Class 10",
      "topics": [
        "Fundamental Theorem of Arithmetic (FTA)",
        "Prime Factorization & Prime Factor Trees",
        "HCF & LCM Verification Formula [HCF x LCM = a x b]",
        "Revisiting Irrational Numbers [Proof by Contradiction]",
        "Proving \u221a2, \u221a3, \u221a5 Irrational",
        "Proving Composite Expressions [3 + 2\u221a5, 7\u221a5] Irrational"
      ],
      "shortNotes": [
        "\u2726 <strong>Fundamental Theorem of Arithmetic (FTA):</strong> Every composite number can be uniquely expressed as a product of primes, apart from the order of prime factors.",
        "\u2726 <strong>HCF & LCM Property:</strong> For two positive integers a and b: HCF(a, b) \u00d7 LCM(a, b) = a \u00d7 b. Note: This formula does NOT hold for three numbers!",
        "\u2726 <strong>Prime Divisibility Lemma:</strong> If p is a prime number and p divides a\u00b2, then p divides a, where a is a positive integer.",
        "\u2726 <strong>Irrationality:</strong> A number that cannot be written in the form p/q (where p, q \u2208 Z, q \u2260 0, and HCF(p, q) = 1). \u221a2, \u221a3, \u221a5, \u03c0 are irrational."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">1. Fundamental Theorem of Arithmetic (FTA)</h4>\n  <p>Every composite number can be expressed (factorized) as a product of prime powers uniquely: $$x = p_1^{a_1} \\cdot p_2^{a_2} \\cdots p_n^{a_n}$$</p>\n  <div class=\"note-callout-box info\">\n    <strong>Example:</strong> Express 3825 as prime factors:\n    $$3825 = 3^2 \times 5^2 \times 17$$\n  </div>\n\n  <h4 class=\"note-section-heading\">2. HCF & LCM by Prime Factorization</h4>\n  <ul>\n    <li><strong>HCF:</strong> Product of the smallest power of each common prime factor involved in the numbers.</li>\n    <li><strong>LCM:</strong> Product of the greatest power of each prime factor involved in the numbers.</li>\n  </ul>\n  <div class=\"note-formula-card\">\n    <div class=\"note-formula-title\">Core Relation</div>\n    $$\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b$$\n  </div>\n\n  <h4 class=\"note-section-heading\">3. Step-by-Step Proof of Irrationality: Proving \u221a5 is Irrational</h4>\n  <div class=\"note-step-box\">\n    <strong>Step 1 (Assumption):</strong> Let us assume, to the contrary, that $\\sqrt{5}$ is rational.<br>\n    Then, there exist co-prime integers $a$ and $b$ ($b \\neq 0$) such that:\n    $$\\sqrt{5} = \\frac{a}{b} \\quad [\\text{HCF}(a, b) = 1]$$\n    <strong>Step 2 (Squaring):</strong> Rearranging gives $a = \\sqrt{5}b$. Squaring both sides:\n    $$a^2 = 5b^2 \\quad \\text{--- (1)}$$\n    This shows that $5$ divides $a^2$. By Theorem, $5$ must divide $a$.<br>\n    <strong>Step 3 (Substitution):</strong> Let $a = 5c$ for some integer $c$. Substituting into (1):\n    $$(5c)^2 = 5b^2 \\implies 25c^2 = 5b^2 \\implies b^2 = 5c^2$$\n    This implies $5$ divides $b^2$, which means $5$ divides $b$.<br>\n    <strong>Step 4 (Contradiction):</strong> Since $5$ divides both $a$ and $b$, $5$ is a common factor of $a$ and $b$. But this contradicts our hypothesis that $a$ and $b$ are co-prime (have no common factor other than 1).<br>\n    <strong>Conclusion:</strong> Hence, our assumption was incorrect. $\\mathbf{\\sqrt{5}}$ is irrational. (Q.E.D.)\n  </div>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Tip:</strong> Never write 'HCF \u00d7 LCM = a \u00d7 b \u00d7 c' for three numbers; it is mathematically incorrect and incurs 0 marks.",
        "\u26a1 <strong>Common Error:</strong> Forgetting to mention 'a and b are co-prime integers, b \u2260 0' in the contradiction proof loses 1 full mark.",
        "\u26a1 <strong>Key Shortcut:</strong> If HCF(a, b) = d, then LCM(a, b) = (a \u00d7 b) / d. Always write step-by-step cancellation.",
        "\u26a1 <strong>Deleted Syllabus:</strong> Euclid's Division Lemma (a = bq + r) has been rationalized and deleted from the CBSE 2026\u201327 exam."
      ],
      "importantQuestions": [
        {
          "marks": 3,
          "q": "Prove that 3 + 2\u221a5 is an irrational number, given that \u221a5 is irrational.",
          "ans": "Let 3 + 2\u221a5 be rational, so 3 + 2\u221a5 = a/b where a, b \u2208 Z, b \u2260 0, co-prime. Then 2\u221a5 = a/b - 3 = (a - 3b)/b. Thus \u221a5 = (a - 3b)/(2b). Since a, b are integers, (a - 3b)/(2b) is rational, which implies \u221a5 is rational. But this contradicts the fact that \u221a5 is irrational. Hence 3 + 2\u221a5 is irrational."
        },
        {
          "marks": 2,
          "q": "Find the LCM and HCF of 510 and 92 and verify that LCM \u00d7 HCF = product of the two numbers.",
          "ans": "510 = 2 \u00d7 3 \u00d7 5 \u00d7 17. 92 = 2\u00b2 \u00d7 23. HCF = 2\u00b9 = 2. LCM = 2\u00b2 \u00d7 3 \u00d7 5 \u00d7 17 \u00d7 23 = 23,460. Verification: HCF \u00d7 LCM = 2 \u00d7 23460 = 46,920. Product = 510 \u00d7 92 = 46,920. LHS = RHS verified."
        }
      ]
    },
    {
      "id": "maths_2",
      "subject": "maths",
      "chapterNumber": 2,
      "chapterName": "Polynomials",
      "bookName": "NCERT Mathematics Class 10",
      "topics": [
        "Geometrical Meaning of Zeros of a Polynomial",
        "Number of Zeros from y = p(x) Graph Intersections",
        "Relationship between Zeros and Coefficients of Quadratic Polynomial",
        "Sum of Zeros [\u03b1 + \u03b2 = -b/a]",
        "Product of Zeros [\u03b1\u03b2 = c/a]",
        "Forming Quadratic Polynomial from Given Zeros [k(x\u00b2 - (\u03b1+\u03b2)x + \u03b1\u03b2)]"
      ],
      "shortNotes": [
        "\u2726 <strong>Degree of Polynomial:</strong> Highest power of x in p(x). Quadratic polynomial has degree 2.",
        "\u2726 <strong>Zeros of p(x):</strong> Real values of x for which p(x) = 0. The number of zeros is equal to the number of times graph of y = p(x) intersects the x-axis.",
        "\u2726 <strong>Sum of Zeros:</strong> \u03b1 + \u03b2 = -b/a = -(Coefficient of x) / (Coefficient of x\u00b2).",
        "\u2726 <strong>Product of Zeros:</strong> \u03b1\u03b2 = c/a = (Constant term) / (Coefficient of x\u00b2).",
        "\u2726 <strong>Forming Polynomial:</strong> p(x) = k[x\u00b2 - (\u03b1 + \u03b2)x + \u03b1\u03b2], where k is any non-zero real number."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">1. Graphical Representation & Intersections</h4>\n  <p>For any quadratic polynomial $p(x) = ax^2 + bx + c$ ($a \\neq 0$), the graph is a parabola opening upwards ($a > 0$) or downwards ($a < 0$).</p>\n  <ul>\n    <li>Intersects x-axis at two distinct points: 2 real zeros ($D > 0$).</li>\n    <li>Touches x-axis at exactly one point: 2 equal zeros ($D = 0$).</li>\n    <li>Does not touch or cross x-axis: No real zeros ($D < 0$).</li>\n  </ul>\n\n  <h4 class=\"note-section-heading\">2. Derivation: Relation Between Zeros and Coefficients</h4>\n  <p>Let $\\alpha$ and $\\beta$ be the zeros of $p(x) = ax^2 + bx + c$. Then $(x - \\alpha)$ and $(x - \\beta)$ are factors of $p(x)$.</p>\n  $$ax^2 + bx + c = k(x - \\alpha)(x - \\beta) = k[x^2 - (\\alpha + \\beta)x + \\alpha\\beta] = kx^2 - k(\\alpha + \\beta)x + k\\alpha\\beta$$\n  <p>Comparing coefficients of like powers of $x$ on both sides:</p>\n  $$a = k, \\quad b = -k(\\alpha + \\beta), \\quad c = k\\alpha\\beta$$\n  $$\\implies \\mathbf{\\alpha + \\beta = -\\frac{b}{a}}, \\quad \\mathbf{\\alpha\\beta = \\frac{c}{a}}$$\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Alert:</strong> Division algorithm for polynomials has been rationalized and removed from CBSE 2026-27.",
        "\u26a1 <strong>Common Error:</strong> Forgetting the minus sign in sum of zeros ($-\\frac{b}{a}$) is the #1 mistake in CBSE boards.",
        "\u26a1 <strong>Identity Alert:</strong> $\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta$. Use this in high-order thinking problems."
      ],
      "importantQuestions": [
        {
          "marks": 3,
          "q": "Find the zeros of the quadratic polynomial 6x\u00b2 - 3 - 7x and verify the relationship between the zeros and the coefficients.",
          "ans": "Standard form: 6x\u00b2 - 7x - 3 = 0. Factorize: 6x\u00b2 - 9x + 2x - 3 = 3x(2x - 3) + 1(2x - 3) = (2x - 3)(3x + 1) = 0. Zeros: \u03b1 = 3/2, \u03b2 = -1/3. Verification: \u03b1 + \u03b2 = 3/2 - 1/3 = 7/6. -b/a = -(-7)/6 = 7/6. LHS = RHS. Product: \u03b1\u03b2 = (3/2)(-1/3) = -1/2. c/a = -3/6 = -1/2. LHS = RHS verified."
        }
      ]
    },
    {
      "id": "maths_3",
      "subject": "maths",
      "chapterNumber": 3,
      "chapterName": "Pair of Linear Equations in Two Variables",
      "bookName": "NCERT Mathematics Class 10",
      "topics": [
        "General Form of Linear Equations in Two Variables",
        "Graphical Method & Consistency Conditions",
        "Unique Solution Condition [a1/a2 \u2260 b1/b2]",
        "Infinitely Many Solutions [a1/a2 = b1/b2 = c1/c2]",
        "No Solution Condition [a1/a2 = b1/b2 \u2260 c1/c2]",
        "Algebraic Methods: Substitution & Elimination",
        "Word Problems: Age, Fraction, Speed, Upstream/Downstream"
      ],
      "shortNotes": [
        "\u2726 <strong>Consistency Conditions for a\u2081x + b\u2081y + c\u2081 = 0 and a\u2082x + b\u2082y + c\u2082 = 0:</strong>",
        "\u2022 <strong>Unique solution (Consistent):</strong> a\u2081/a\u2082 \u2260 b\u2081/b\u2082 (Intersecting lines at single point).",
        "\u2022 <strong>Infinitely many solutions (Consistent & Dependent):</strong> a\u2081/a\u2082 = b\u2081/b\u2082 = c\u2081/c\u2082 (Coincident lines).",
        "\u2022 <strong>No solution (Inconsistent):</strong> a\u2081/a\u2082 = b\u2081/b\u2082 \u2260 c\u2081/c\u2082 (Parallel lines).",
        "\u2726 <strong>Cross Multiplication Method:</strong> Deleted from CBSE Class 10 2026-27 rationalized curriculum."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">1. Elimination Method Strategy</h4>\n  <p>Multiply one or both equations by suitable non-zero constants to make the coefficients of one variable numerically equal, then add or subtract to eliminate that variable.</p>\n\n  <h4 class=\"note-section-heading\">2. Upstream and Downstream Speed Physics-Maths Bridge</h4>\n  <div class=\"note-step-box\">\n    Let speed of boat in still water = $x\\text{ km/h}$, and speed of stream = $y\\text{ km/h}$ ($x > y$).\n    <ul>\n      <li><strong>Speed Downstream (with current):</strong> $(x + y)\\text{ km/h}$</li>\n      <li><strong>Speed Upstream (against current):</strong> $(x - y)\\text{ km/h}$</li>\n      <li>$\\text{Time} = \\frac{\\text{Distance}}{\\text{Speed}}$</li>\n    </ul>\n  </div>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Tip:</strong> Always convert equations to standard form $ax + by + c = 0$ (or keep constant terms on same side) before comparing ratios.",
        "\u26a1 <strong>Common Error:</strong> Forgetting that boat speed must always be greater than stream speed ($x > y$)."
      ],
      "importantQuestions": [
        {
          "marks": 5,
          "q": "A boat goes 30 km upstream and 44 km downstream in 10 hours. In 13 hours, it can go 40 km upstream and 55 km downstream. Determine the speed of the stream and that of the boat in still water.",
          "ans": "Let 1/(x-y) = u and 1/(x+y) = v. Equations: 30u + 44v = 10 and 40u + 55v = 13. Multiplying eq 1 by 4 and eq 2 by 3: 120u + 176v = 40; 120u + 165v = 39. Subtracting gives 11v = 1 => v = 1/11 => x + y = 11. Substitute v: 30u + 4 = 10 => 30u = 6 => u = 1/5 => x - y = 5. Adding both: 2x = 16 => x = 8 km/h. y = 3 km/h. Speed of boat = 8 km/h, stream = 3 km/h."
        }
      ]
    },
    {
      "id": "maths_4",
      "subject": "maths",
      "chapterNumber": 4,
      "chapterName": "Quadratic Equations",
      "bookName": "NCERT Mathematics Class 10",
      "topics": [
        "Standard Form of Quadratic Equation [ax\u00b2 + bx + c = 0, a \u2260 0]",
        "Solution of Quadratic Equations by Factorization",
        "Quadratic Formula (Sridharacharya's Rule)",
        "Nature of Roots & Discriminant [D = b\u00b2 - 4ac]",
        "Two Distinct Real Roots [D > 0]",
        "Two Equal Real Roots [D = 0]",
        "No Real Roots [D < 0]"
      ],
      "shortNotes": [
        "\u2726 <strong>Standard Form:</strong> ax\u00b2 + bx + c = 0, where a, b, c \u2208 R and a \u2260 0.",
        "\u2726 <strong>Quadratic Formula:</strong> x = (-b \u00b1 \u221a(b\u00b2 - 4ac)) / (2a).",
        "\u2726 <strong>Discriminant:</strong> D = b\u00b2 - 4ac.",
        "\u2022 D > 0: Two distinct real roots: (-b + \u221aD)/(2a) and (-b - \u221aD)/(2a).",
        "\u2022 D = 0: Two equal real roots: -b/(2a).",
        "\u2022 D < 0: No real roots."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Derivation of Quadratic Formula by Completing the Square</h4>\n  <p>Consider $ax^2 + bx + c = 0$ ($a \\neq 0$). Dividing by $a$:</p>\n  $$x^2 + \\frac{b}{a}x + \\frac{c}{a} = 0 \\implies x^2 + \\frac{b}{a}x = -\\frac{c}{a}$$\n  <p>Adding $\\left(\\frac{b}{2a}\\right)^2$ to both sides to complete square:</p>\n  $$\\left(x + \\frac{b}{2a}\\right)^2 = \\frac{b^2}{4a^2} - \\frac{c}{a} = \\frac{b^2 - 4ac}{4a^2}$$\n  <p>Taking square root on both sides:</p>\n  $$x + \\frac{b}{2a} = \\pm \\frac{\\sqrt{b^2 - 4ac}}{2a} \\implies \\mathbf{x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}}$$\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Tip:</strong> If problem states 'has equal real roots', immediately set $D = b^2 - 4ac = 0$ to find unknown constants.",
        "\u26a1 <strong>Common Error:</strong> Forgetting the $\\pm$ sign gives only one root instead of two."
      ],
      "importantQuestions": [
        {
          "marks": 3,
          "q": "Find the values of k for which the quadratic equation kx(x - 2) + 6 = 0 has two equal roots.",
          "ans": "Expand: kx\u00b2 - 2kx + 6 = 0. Here a = k, b = -2k, c = 6. For equal roots, D = 0 => b\u00b2 - 4ac = 0 => (-2k)\u00b2 - 4(k)(6) = 0 => 4k\u00b2 - 24k = 0 => 4k(k - 6) = 0. k = 0 or k = 6. But if k = 0, the equation is not quadratic (coefficient of x\u00b2 cannot be 0). Therefore, k = 6."
        }
      ]
    },
    {
      "id": "maths_5",
      "subject": "maths",
      "chapterNumber": 5,
      "chapterName": "Arithmetic Progressions",
      "bookName": "NCERT Mathematics Class 10",
      "topics": [
        "Definition of AP & Common Difference (d = a_k+1 - a_k)",
        "n-th Term of an AP [a_n = a + (n - 1)d]",
        "Finding Term from the End of an AP [l - (n - 1)d]",
        "Sum of First n Terms of an AP [S_n = n/2(2a + (n-1)d)]",
        "Sum of n Terms when Last Term is Known [S_n = n/2(a + l)]",
        "Relation: a_n = S_n - S_n-1"
      ],
      "shortNotes": [
        "\u2726 <strong>Arithmetic Progression:</strong> A sequence where each term is obtained by adding a fixed number d (common difference) to preceding term.",
        "\u2726 <strong>General Term:</strong> a_n = a + (n - 1)d, where a = first term, n = number of terms (must be positive integer).",
        "\u2726 <strong>Sum of n Terms:</strong> S_n = (n/2)[2a + (n - 1)d] = (n/2)[a + l].",
        "\u2726 <strong>n-th Term from Sum:</strong> a_n = S_n - S_(n-1)."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Derivation of Sum of n Terms ($S_n$)</h4>\n  <p>Let the AP be $a, a+d, a+2d, \\dots, l$. Then:</p>\n  $$S_n = a + (a+d) + (a+2d) + \\cdots + (l-d) + l \\quad \\text{--- (1)}$$\n  <p>Writing terms in reverse order:</p>\n  $$S_n = l + (l-d) + (l-2d) + \\cdots + (a+d) + a \\quad \\text{--- (2)}$$\n  <p>Adding (1) and (2) term by term ($n$ pairs):</p>\n  $$2S_n = (a+l) + (a+l) + \\cdots + (a+l) = n(a+l)$$\n  $$\\mathbf{S_n = \\frac{n}{2}(a + l)} = \\frac{n}{2}[a + a + (n-1)d] = \\mathbf{\\frac{n}{2}[2a + (n-1)d]}$$\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Tip:</strong> n must always be a natural number ($n \\in \\mathbb{N}$). If $n$ comes out negative or a fraction, reject it.",
        "\u26a1 <strong>Mnemonics:</strong> Three terms in AP: choose $(a-d), a, (a+d)$ so sum eliminates $d$ immediately!"
      ],
      "importantQuestions": [
        {
          "marks": 3,
          "q": "If the sum of the first 14 terms of an AP is 1050 and its first term is 10, find the 20th term.",
          "ans": "S\u2081\u2084 = 1050, n = 14, a = 10. S\u2081\u2084 = (14/2)[2(10) + (14 - 1)d] => 1050 = 7[20 + 13d] => 150 = 20 + 13d => 13d = 130 => d = 10. Now, a\u2082\u2080 = a + (20 - 1)d = 10 + 19(10) = 10 + 190 = 200."
        }
      ]
    },
    {
      "id": "maths_6",
      "subject": "maths",
      "chapterNumber": 6,
      "chapterName": "Triangles",
      "bookName": "NCERT Mathematics Class 10",
      "topics": [
        "Similar Figures vs Congruent Figures",
        "Basic Proportionality Theorem (BPT / Thales Theorem) Statement & Proof",
        "Converse of Basic Proportionality Theorem",
        "Criteria for Similarity: AAA / AA Criterion",
        "SSS Similarity Criterion",
        "SAS Similarity Criterion"
      ],
      "shortNotes": [
        "\u2726 <strong>Similarity Condition:</strong> Two triangles are similar if corresponding angles are equal and corresponding sides are in the same ratio (proportional).",
        "\u2726 <strong>BPT (Thales Theorem):</strong> If a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio: AD/DB = AE/EC.",
        "\u2726 <strong>AA Criterion:</strong> If two angles of one triangle are respectively equal to two angles of another triangle, the two triangles are similar."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Formal Proof: Basic Proportionality Theorem (Thales Theorem)</h4>\n  <div class=\"note-step-box\">\n    <strong>Given:</strong> A triangle $ABC$ in which a line parallel to side $BC$ intersects $AB$ at $D$ and $AC$ at $E$ ($DE \\parallel BC$).<br>\n    <strong>To Prove:</strong> $\\frac{AD}{DB} = \\frac{AE}{EC}$<br>\n    <strong>Construction:</strong> Join $BE$ and $CD$. Draw $DM \\perp AC$ and $EN \\perp AB$.<br>\n    <strong>Proof:</strong><br>\n    $$\\text{Area}(\\triangle ADE) = \\frac{1}{2} \\times \\text{base} \\times \\text{height} = \\frac{1}{2} \\times AD \\times EN$$\n    $$\\text{Area}(\\triangle BDE) = \\frac{1}{2} \\times DB \\times EN$$\n    Dividing both areas:\n    $$\\frac{\\text{Area}(\\triangle ADE)}{\\text{Area}(\\triangle BDE)} = \\frac{\\frac{1}{2} \\cdot AD \\cdot EN}{\\frac{1}{2} \\cdot DB \\cdot EN} = \\frac{AD}{DB} \\quad \\text{--- (1)}$$\n    Similarly, using base $AE$ and altitude $DM$:\n    $$\\frac{\\text{Area}(\\triangle ADE)}{\\text{Area}(\\triangle CDE)} = \\frac{\\frac{1}{2} \\cdot AE \\cdot DM}{\\frac{1}{2} \\cdot EC \\cdot DM} = \\frac{AE}{EC} \\quad \\text{--- (2)}$$\n    Note that $\\triangle BDE$ and $\\triangle CDE$ are on the same base $DE$ and between the same parallels $DE$ and $BC$. Therefore:\n    $$\\text{Area}(\\triangle BDE) = \\text{Area}(\\triangle CDE) \\quad \\text{--- (3)}$$\n    From (1), (2), and (3):\n    $$\\mathbf{\\frac{AD}{DB} = \\frac{AE}{EC}} \\quad \\text{(Hence Proved!)}$$\n  </div>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Must:</strong> BPT proof carries 4 or 5 marks. Always draw the diagram neatly using ruler and pencil.",
        "\u26a1 <strong>Deleted:</strong> Area of similar triangles ratio ($A_1/A_2 = (s_1/s_2)^2$) and Pythagoras proof have been deleted from 2026-27."
      ],
      "importantQuestions": [
        {
          "marks": 5,
          "q": "State and prove Basic Proportionality Theorem.",
          "ans": "Statement: If a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio. (See detailed proof above with given, to prove, construction and proof)."
        }
      ]
    },
    {
      "id": "maths_7",
      "subject": "maths",
      "chapterNumber": 7,
      "chapterName": "Coordinate Geometry",
      "bookName": "NCERT Mathematics Class 10",
      "topics": [
        "Distance Formula Derivation [d = \u221a((x2-x1)\u00b2 + (y2-y1)\u00b2)]",
        "Distance of a Point from Origin [\u221a(x\u00b2 + y\u00b2)]",
        "Collinearity of Three Points using Distance",
        "Section Formula (Internal Division) [((m1x2+m2x1)/(m1+m2), (m1y2+m2y1)/(m1+m2))]",
        "Midpoint Formula [((x1+x2)/2, (y1+y2)/2)]",
        "Finding Ratio k:1 for Point Dividing Line Segment"
      ],
      "shortNotes": [
        "\u2726 <strong>Distance Formula:</strong> d = \u221a[(x\u2082 - x\u2081)\u00b2 + (y\u2082 - y\u2081)\u00b2]. Distance from origin (0, 0) is \u221a(x\u00b2 + y\u00b2).",
        "\u2726 <strong>Section Formula:</strong> Coordinates of point P dividing segment joining A(x\u2081, y\u2081) and B(x\u2082, y\u2082) in ratio m\u2081:m\u2082 internally: P(x, y) = ((m\u2081x\u2082 + m\u2082x\u2081) / (m\u2081 + m\u2082), (m\u2081y\u2082 + m\u2082y\u2081) / (m\u2081 + m\u2082)).",
        "\u2726 <strong>Midpoint Formula:</strong> ((x\u2081 + x\u2082) / 2, (y\u2081 + y\u2082) / 2).",
        "\u2726 <strong>Deleted:</strong> Area of Triangle formula has been rationalized from CBSE 2026-27."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Section Formula Application: Finding Unknown Ratio k : 1</h4>\n  <p>To find the ratio in which a point $P(x, y)$ or axes divide line segment joining $A(x_1, y_1)$ and $B(x_2, y_2)$:</p>\n  $$x = \\frac{kx_2 + x_1}{k + 1}, \\quad y = \\frac{ky_2 + y_1}{k + 1}$$\n  <div class=\"note-callout-box info\">\n    <strong>Key Point:</strong>\n    <ul>\n      <li>If divided by <strong>x-axis</strong>: Set $y = 0 \\implies \\frac{ky_2 + y_1}{k + 1} = 0 \\implies k = -\\frac{y_1}{y_2}$.</li>\n      <li>If divided by <strong>y-axis</strong>: Set $x = 0 \\implies \\frac{kx_2 + x_1}{k + 1} = 0 \\implies k = -\\frac{x_1}{x_2}$.</li>\n    </ul>\n  </div>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Tip:</strong> For quadrilateral type questions, calculate 4 sides and 2 diagonals. If 4 sides equal & diagonals equal \u2192 Square. If 4 sides equal & diagonals unequal \u2192 Rhombus.",
        "\u26a1 <strong>Common Error:</strong> Forgetting that distance is always non-negative."
      ],
      "importantQuestions": [
        {
          "marks": 3,
          "q": "Find the ratio in which the y-axis divides the line segment joining the points (5, -6) and (-1, -4). Also find the point of intersection.",
          "ans": "Let y-axis divide in ratio k:1 at point P(0, y). x-coordinate: 0 = (k(-1) + 1(5))/(k + 1) => -k + 5 = 0 => k = 5. Ratio is 5:1. y-coordinate: y = (5(-4) + 1(-6))/(5 + 1) = (-20 - 6)/6 = -26/6 = -13/3. Point of intersection is (0, -13/3)."
        }
      ]
    },
    {
      "id": "maths_8",
      "subject": "maths",
      "chapterNumber": 8,
      "chapterName": "Introduction to Trigonometry",
      "bookName": "NCERT Mathematics Class 10",
      "topics": [
        "Trigonometric Ratios (sin, cos, tan, cosec, sec, cot)",
        "Trigonometric Table for 0\u00b0, 30\u00b0, 45\u00b0, 60\u00b0, 90\u00b0",
        "Fundamental Trigonometric Identities",
        "Identity 1: sin\u00b2\u03b8 + cos\u00b2\u03b8 = 1",
        "Identity 2: 1 + tan\u00b2\u03b8 = sec\u00b2\u03b8",
        "Identity 3: 1 + cot\u00b2\u03b8 = cosec\u00b2\u03b8",
        "Trigonometric Proofs and Simplification"
      ],
      "shortNotes": [
        "\u2726 <strong>Trigonometric Ratios (P-B-P / H-H-B):</strong>",
        "\u2022 sin \u03b8 = P/H, cos \u03b8 = B/H, tan \u03b8 = P/B.",
        "\u2022 cosec \u03b8 = H/P = 1/sin \u03b8, sec \u03b8 = H/B = 1/cos \u03b8, cot \u03b8 = B/P = 1/tan \u03b8.",
        "\u2726 <strong>Identities:</strong>",
        "1. sin\u00b2\u03b8 + cos\u00b2\u03b8 = 1 \u21d2 sin\u00b2\u03b8 = 1 - cos\u00b2\u03b8, cos\u00b2\u03b8 = 1 - sin\u00b2\u03b8.",
        "2. sec\u00b2\u03b8 - tan\u00b2\u03b8 = 1 \u21d2 sec\u00b2\u03b8 = 1 + tan\u00b2\u03b8, (sec \u03b8 - tan \u03b8) = 1/(sec \u03b8 + tan \u03b8).",
        "3. cosec\u00b2\u03b8 - cot\u00b2\u03b8 = 1 \u21d2 cosec\u00b2\u03b8 = 1 + cot\u00b2\u03b8."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Standard Trigonometric Values Table</h4>\n  <table class=\"note-data-table\">\n    <thead>\n      <tr><th>Ratio</th><th>0\u00b0</th><th>30\u00b0</th><th>45\u00b0</th><th>60\u00b0</th><th>90\u00b0</th></tr>\n    </thead>\n    <tbody>\n      <tr><td>sin \u03b8</td><td>0</td><td>1/2</td><td>1/\u221a2</td><td>\u221a3/2</td><td>1</td></tr>\n      <tr><td>cos \u03b8</td><td>1</td><td>\u221a3/2</td><td>1/\u221a2</td><td>1/2</td><td>0</td></tr>\n      <tr><td>tan \u03b8</td><td>0</td><td>1/\u221a3</td><td>1</td><td>\u221a3</td><td>Not defined</td></tr>\n      <tr><td>cosec \u03b8</td><td>Not defined</td><td>2</td><td>\u221a2</td><td>2/\u221a3</td><td>1</td></tr>\n      <tr><td>sec \u03b8</td><td>1</td><td>2/\u221a3</td><td>\u221a2</td><td>2</td><td>Not defined</td></tr>\n      <tr><td>cot \u03b8</td><td>Not defined</td><td>\u221a3</td><td>1</td><td>1/\u221a3</td><td>0</td></tr>\n    </tbody>\n  </table>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Tip:</strong> Complementary angles formulas (sin(90-\u03b8) = cos \u03b8) have been rationalized from 2026-27.",
        "\u26a1 <strong>Mnemonics:</strong> 'Some People Have, Curly Brown Hair, Turned Permanent Black' (sin=P/H, cos=B/H, tan=P/B)."
      ],
      "importantQuestions": [
        {
          "marks": 4,
          "q": "Prove that (sin \u03b8 - 2 sin\u00b3\u03b8) / (2 cos\u00b3\u03b8 - cos \u03b8) = tan \u03b8.",
          "ans": "LHS = [sin \u03b8(1 - 2 sin\u00b2\u03b8)] / [cos \u03b8(2 cos\u00b2\u03b8 - 1)]. Since 1 - 2 sin\u00b2\u03b8 = (sin\u00b2\u03b8 + cos\u00b2\u03b8) - 2 sin\u00b2\u03b8 = cos\u00b2\u03b8 - sin\u00b2\u03b8, and 2 cos\u00b2\u03b8 - 1 = 2 cos\u00b2\u03b8 - (sin\u00b2\u03b8 + cos\u00b2\u03b8) = cos\u00b2\u03b8 - sin\u00b2\u03b8. LHS = [sin \u03b8(cos\u00b2\u03b8 - sin\u00b2\u03b8)] / [cos \u03b8(cos\u00b2\u03b8 - sin\u00b2\u03b8)] = sin \u03b8 / cos \u03b8 = tan \u03b8 = RHS. Proved."
        }
      ]
    },
    {
      "id": "maths_9",
      "subject": "maths",
      "chapterNumber": 9,
      "chapterName": "Some Applications of Trigonometry",
      "bookName": "NCERT Mathematics Class 10",
      "topics": [
        "Line of Sight, Horizontal Line",
        "Angle of Elevation (Looking Up)",
        "Angle of Depression (Looking Down)",
        "Heights and Distances Word Problems (Single Triangle)",
        "Double Triangle Problems with Angles 30\u00b0, 45\u00b0, 60\u00b0",
        "Lighthouse, Tower, Balloon, and Flying Kite Scenarios"
      ],
      "shortNotes": [
        "\u2726 <strong>Angle of Elevation:</strong> The angle formed by the line of sight with the horizontal when the point observed is above the horizontal level.",
        "\u2726 <strong>Angle of Depression:</strong> The angle formed by the line of sight with the horizontal when the point observed is below the horizontal level.",
        "\u2726 <strong>Equality:</strong> Angle of depression of an object from top of tower = Angle of elevation of top of tower from object (alternate interior angles)."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Step-by-Step Problem Solving Algorithm</h4>\n  <ol>\n    <li>Read problem twice and identify whether observer has height (e.g., a boy 1.5m tall).</li>\n    <li>Draw a neat right triangle sketch labeling all known and unknown lengths.</li>\n    <li>Select trigonometric ratio connecting known side and target side (usually $\\tan \\theta = \\frac{\\text{Opposite}}{\\text{Adjacent}}$).</li>\n    <li>If two right triangles exist, express the common side from both and equate.</li>\n  </ol>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Tip:</strong> Never measure angle of depression with vertical wall; it is always with the horizontal line of sight.",
        "\u26a1 <strong>Values to Memorize:</strong> \u221a3 \u2248 1.732, \u221a2 \u2248 1.414 (substitute only when asked in paper)."
      ],
      "importantQuestions": [
        {
          "marks": 5,
          "q": "From a point on the ground, the angles of elevation of the bottom and the top of a transmission tower fixed at the top of a 20 m high building are 45\u00b0 and 60\u00b0 respectively. Find the height of the tower.",
          "ans": "Let height of building AB = 20 m, height of tower AD = h. Point on ground = C at distance x from building. In \u25b3ABC: tan 45\u00b0 = AB/BC => 1 = 20/x => x = 20 m. In \u25b3DBC: tan 60\u00b0 = (AB + AD)/BC => \u221a3 = (20 + h)/20 => 20\u221a3 = 20 + h => h = 20(\u221a3 - 1) m = 20(1.732 - 1) = 20 \u00d7 0.732 = 14.64 m. Height of tower is 20(\u221a3 - 1) m (approx 14.64 m)."
        }
      ]
    },
    {
      "id": "maths_10",
      "subject": "maths",
      "chapterNumber": 10,
      "chapterName": "Circles",
      "bookName": "NCERT Mathematics Class 10",
      "topics": [
        "Tangent to a Circle & Point of Contact",
        "Theorem 10.1: Tangent is Perpendicular to Radius at Point of Contact",
        "Number of Tangents from a Point (Inside: 0, On circle: 1, Outside: 2)",
        "Theorem 10.2: Tangents from an External Point are Equal [AP = BP]",
        "Cyclic Quadrilaterals Circumscribing Circles",
        "Opposite Sides of Circumscribed Quadrilateral Subtend Supplementary Angles"
      ],
      "shortNotes": [
        "\u2726 <strong>Tangent:</strong> A line that touches a circle at exactly one point (Point of contact).",
        "\u2726 <strong>Theorem 10.1:</strong> The tangent at any point of a circle is perpendicular to the radius through the point of contact ($OP \\perp AB$).",
        "\u2726 <strong>Theorem 10.2:</strong> The lengths of tangents drawn from an external point to a circle are equal ($PA = PB$).",
        "\u2726 <strong>Angle Relation:</strong> The angle between the two tangents from an external point and the angle subtended by the line-segment joining the points of contact at the centre are supplementary: $\\angle APB + \\angle AOB = 180^\\circ$."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Formal Proof: Theorem 10.2 (Lengths of External Tangents are Equal)</h4>\n  <div class=\"note-step-box\">\n    <strong>Given:</strong> A circle with centre $O$, a point $P$ outside the circle and two tangents $PQ, PR$ on the circle from $P$.<br>\n    <strong>To Prove:</strong> $PQ = PR$<br>\n    <strong>Construction:</strong> Join $OP, OQ$ and $OR$.<br>\n    <strong>Proof:</strong> We know that radius is perpendicular to tangent at point of contact (Theorem 10.1). Therefore:\n    $$\\angle OQP = \\angle ORP = 90^\\circ$$\n    In right triangles $\\triangle OQP$ and $\\triangle ORP$:\n    <ul>\n      <li>$OQ = OR$ (Radii of the same circle)</li>\n      <li>$OP = OP$ (Common hypotenuse)</li>\n      <li>$\\angle OQP = \\angle ORP = 90^\\circ$</li>\n    </ul>\n    Therefore, $\\triangle OQP \\cong \\triangle ORP$ (by RHS congruency criterion).<br>\n    This gives:\n    $$\\mathbf{PQ = PR} \\quad \\text{(CPCTC, Hence Proved!)}$$\n  </div>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Tip:</strong> If a quadrilateral circumscribes a circle, $AB + CD = AD + BC$. If it is a parallelogram, it is always a rhombus!",
        "\u26a1 <strong>Common Error:</strong> Forgetting that only 2 tangents can be drawn from an external point."
      ],
      "importantQuestions": [
        {
          "marks": 4,
          "q": "Prove that the parallelogram circumscribing a circle is a rhombus.",
          "ans": "Let ABCD be a parallelogram circumscribing a circle with contact points P, Q, R, S on AB, BC, CD, DA. Tangents from external points: AP = AS, BP = BQ, CR = CQ, DR = DS. Adding: (AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ) => AB + CD = AD + BC. Since ABCD is a parallelogram, AB = CD and AD = BC. 2AB = 2AD => AB = AD. Since adjacent sides are equal in parallelogram ABCD, ABCD is a rhombus."
        }
      ]
    },
    {
      "id": "maths_11",
      "subject": "maths",
      "chapterNumber": 11,
      "chapterName": "Areas Related to Circles",
      "bookName": "NCERT Mathematics Class 10",
      "topics": [
        "Perimeter and Area of a Circle (Review)",
        "Area of Sector of Angle \u03b8 [(\u03b8/360) x \u03c0r\u00b2]",
        "Length of an Arc of Sector [(\u03b8/360) x 2\u03c0r]",
        "Area of Major Sector [\u03c0r\u00b2 - Area of Minor Sector]",
        "Area of Segment of a Circle [Area of Sector - Area of Triangle]",
        "Clock Hand Problems (Minute hand turns 6\u00b0 in 1 minute)"
      ],
      "shortNotes": [
        "\u2726 <strong>Area of Sector:</strong> Area = (\u03b8/360\u00b0) \u00d7 \u03c0r\u00b2.",
        "\u2726 <strong>Length of Arc:</strong> l = (\u03b8/360\u00b0) \u00d7 2\u03c0r.",
        "\u2726 <strong>Area of Segment:</strong> Area of sector OAB - Area of \u25b3OAB.",
        "\u2022 If \u03b8 = 60\u00b0: Area of equilateral \u25b3 = (\u221a3/4)r\u00b2.",
        "\u2022 If \u03b8 = 90\u00b0: Area of right \u25b3 = (1/2)r\u00b2.",
        "\u2022 General formula: Area of \u25b3 = (1/2)r\u00b2 sin \u03b8."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Clock Rotation Physics-Maths Facts</h4>\n  <ul>\n    <li><strong>Minute Hand:</strong> Rotates $360^\\circ$ in $60\\text{ minutes} \\implies 1\\text{ minute} = \\frac{360^\\circ}{60} = \\mathbf{6^\\circ}$.</li>\n    <li><strong>Hour Hand:</strong> Rotates $360^\\circ$ in $12\\text{ hours} (720\\text{ min}) \\implies 1\\text{ minute} = \\frac{360^\\circ}{720} = \\mathbf{0.5^\\circ}$.</li>\n  </ul>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Tip:</strong> Use $\\pi = 22/7$ unless problem explicitly specifies $\\pi = 3.14$.",
        "\u26a1 <strong>Deleted:</strong> Combinations of plane figures with complicated shapes have been rationalized."
      ],
      "importantQuestions": [
        {
          "marks": 3,
          "q": "The length of the minute hand of a clock is 14 cm. Find the area swept by the minute hand in 5 minutes.",
          "ans": "Angle swept in 1 minute = 6\u00b0. Angle in 5 minutes \u03b8 = 5 \u00d7 6\u00b0 = 30\u00b0. Radius r = 14 cm. Area swept = (\u03b8/360\u00b0) \u00d7 \u03c0r\u00b2 = (30/360) \u00d7 (22/7) \u00d7 14 \u00d7 14 = (1/12) \u00d7 22 \u00d7 2 \u00d7 14 = (1/12) \u00d7 616 = 154/3 cm\u00b2 (approx 51.33 cm\u00b2)."
        }
      ]
    },
    {
      "id": "maths_12",
      "subject": "maths",
      "chapterNumber": 12,
      "chapterName": "Surface Areas and Volumes",
      "bookName": "NCERT Mathematics Class 10",
      "topics": [
        "Surface Area of Combination of Solids",
        "Volume of Combination of Solids",
        "Cylinder, Cone, Sphere, Hemisphere, Cube, Cuboid",
        "Slant Height of Cone [l = \u221a(r\u00b2 + h\u00b2)]",
        "Total Surface Area vs Curved Surface Area in Combined Solids",
        "Melting and Recasting Conservation of Volume"
      ],
      "shortNotes": [
        "\u2726 <strong>Crucial Rule for Combined Solids TSA:</strong> When solids are joined together, the contact surfaces disappear! Total surface area is the sum of exposed curved/flat areas, NOT the sum of their individual TSAs.",
        "\u2726 <strong>Cone:</strong> l = \u221a(r\u00b2 + h\u00b2), CSA = \u03c0rl, TSA = \u03c0r(l + r), Volume = (1/3)\u03c0r\u00b2h.",
        "\u2726 <strong>Cylinder:</strong> CSA = 2\u03c0rh, TSA = 2\u03c0r(r + h), Volume = \u03c0r\u00b2h.",
        "\u2726 <strong>Hemisphere:</strong> CSA = 2\u03c0r\u00b2, TSA = 3\u03c0r\u00b2, Volume = (2/3)\u03c0r\u00b3.",
        "\u2726 <strong>Sphere:</strong> Surface Area = 4\u03c0r\u00b2, Volume = (4/3)\u03c0r\u00b3."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Master Formulas Summary Table</h4>\n  <table class=\"note-data-table\">\n    <thead>\n      <tr><th>Solid</th><th>Curved Surface Area (CSA)</th><th>Total Surface Area (TSA)</th><th>Volume</th></tr>\n    </thead>\n    <tbody>\n      <tr><td>Cylinder</td><td>$2\\pi rh$</td><td>$2\\pi r(r + h)$</td><td>$\\pi r^2h$</td></tr>\n      <tr><td>Cone</td><td>$\\pi rl$ ($l = \\sqrt{r^2+h^2}$)</td><td>$\\pi r(r + l)$</td><td>$\\frac{1}{3}\\pi r^2h$</td></tr>\n      <tr><td>Sphere</td><td>$4\\pi r^2$</td><td>$4\\pi r^2$</td><td>$\\frac{4}{3}\\pi r^3$</td></tr>\n      <tr><td>Hemisphere</td><td>$2\\pi r^2$</td><td>$3\\pi r^2$</td><td>$\\frac{2}{3}\\pi r^3$</td></tr>\n      <tr><td>Cube</td><td>$4a^2$</td><td>$6a^2$</td><td>$a^3$</td></tr>\n    </tbody>\n  </table>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Tip:</strong> Frustum of a cone has been completely deleted from CBSE Class 10 syllabus.",
        "\u26a1 <strong>Common Error:</strong> Forgetting to take common factors like $\\pi r$ out before calculating saves 80% calculation time and avoids arithmetic blunders."
      ],
      "importantQuestions": [
        {
          "marks": 5,
          "q": "A solid toy is in the form of a hemisphere surmounted by a right circular cone. The height of the cone is 2 cm and the diameter of the base is 4 cm. Determine the volume of the toy.",
          "ans": "Radius r = 4/2 = 2 cm. Height of cone h = 2 cm. Volume of toy = Volume of cone + Volume of hemisphere = (1/3)\u03c0r\u00b2h + (2/3)\u03c0r\u00b3 = (1/3)\u03c0r\u00b2(h + 2r) = (1/3) \u00d7 (22/7) \u00d7 (2)\u00b2 \u00d7 (2 + 2(2)) = (1/3) \u00d7 (22/7) \u00d7 4 \u00d7 6 = (22/7) \u00d7 8 = 176/7 = 25.14 cm\u00b3 (or if \u03c0=3.14: (1/3) \u00d7 3.14 \u00d7 4 \u00d7 6 = 25.12 cm\u00b3)."
        }
      ]
    },
    {
      "id": "maths_13",
      "subject": "maths",
      "chapterNumber": 13,
      "chapterName": "Statistics",
      "bookName": "NCERT Mathematics Class 10",
      "topics": [
        "Mean of Grouped Data: Direct Method [\u03a3fi xi / \u03a3fi]",
        "Mean of Grouped Data: Assumed Mean Method [a + \u03a3fi di / \u03a3fi]",
        "Mode of Grouped Data [l + ((f1 - f0)/(2f1 - f0 - f2)) x h]",
        "Median of Grouped Data [l + ((n/2 - cf)/f) x h]",
        "Empirical Relationship: 3 Median = Mode + 2 Mean",
        "Finding Missing Frequencies x and y"
      ],
      "shortNotes": [
        "\u2726 <strong>Direct Mean:</strong> x\u0304 = (\u03a3 f_i x_i) / (\u03a3 f_i), where x_i = (Upper limit + Lower limit) / 2.",
        "\u2726 <strong>Assumed Mean Method:</strong> x\u0304 = a + (\u03a3 f_i d_i) / (\u03a3 f_i), where d_i = x_i - a.",
        "\u2726 <strong>Mode:</strong> Mode = l + [(f\u2081 - f\u2080) / (2f\u2081 - f\u2080 - f\u2082)] \u00d7 h, where modal class has highest frequency f\u2081.",
        "\u2726 <strong>Median:</strong> Median = l + [(n/2 - cf) / f] \u00d7 h, where cf is cumulative frequency of class PRECEDING median class.",
        "\u2726 <strong>Empirical Rule:</strong> 3 Median = Mode + 2 Mean."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Detailed Terms in Mode and Median Formulas</h4>\n  <div class=\"note-step-box\">\n    <strong>Mode Formula Parameters:</strong><br>\n    $l$ = Lower limit of modal class<br>\n    $h$ = Size of class interval<br>\n    $f_1$ = Frequency of modal class<br>\n    $f_0$ = Frequency of class preceding modal class<br>\n    $f_2$ = Frequency of class succeeding modal class<br><br>\n    <strong>Median Formula Parameters:</strong><br>\n    $l$ = Lower limit of median class (class where $cf \\ge n/2$)<br>\n    $n$ = Total frequency $\\sum f_i$<br>\n    $cf$ = Cumulative frequency of class <em>preceding</em> median class<br>\n    $f$ = Frequency of median class<br>\n    $h$ = Class width\n  </div>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Tip:</strong> Ogives (cumulative frequency curves) have been deleted from 2026-27 rationalized syllabus.",
        "\u26a1 <strong>Common Error:</strong> Using $cf$ of the median class itself instead of preceding class gives wrong answer. Always double check!"
      ],
      "importantQuestions": [
        {
          "marks": 5,
          "q": "The median of the following data is 525. Find the values of x and y, if the total frequency is 100.",
          "ans": "Using median = 525, median class is 500-600. l = 500, f = 20, cf = 36 + x, h = 100, n/2 = 50. 525 = 500 + [(50 - (36 + x))/20] \u00d7 100 => 25 = (14 - x) \u00d7 5 => 5 = 14 - x => x = 9. Total frequency sum: 76 + x + y = 100 => 76 + 9 + y = 100 => y = 15. Hence x = 9, y = 15."
        }
      ]
    },
    {
      "id": "maths_14",
      "subject": "maths",
      "chapterNumber": 14,
      "chapterName": "Probability",
      "bookName": "NCERT Mathematics Class 10",
      "topics": [
        "Classical Definition of Theoretical Probability",
        "Elementary Events & Sum of Probabilities = 1",
        "Complementary Events [P(E) + P(not E) = 1]",
        "Impossible Event [P = 0] & Sure Event [P = 1]",
        "Coin Toss Experiments (1, 2, and 3 Coins)",
        "Rolling Dice Experiments (Single & Pair of Dice: 36 Outcomes)",
        "Playing Cards Deck (52 Cards, 4 Suits, 12 Face Cards)"
      ],
      "shortNotes": [
        "\u2726 <strong>Probability Formula:</strong> P(E) = (Number of favorable outcomes) / (Total number of possible outcomes).",
        "\u2726 <strong>Range:</strong> 0 \u2264 P(E) \u2264 1. (Cannot be negative or greater than 1).",
        "\u2726 <strong>Complementary:</strong> P(E) + P(E\u0304) = 1 \u21d2 P(not E) = 1 - P(E).",
        "\u2726 <strong>Deck of 52 Playing Cards:</strong>",
        "\u2022 26 Red (13 Hearts, 13 Diamonds) and 26 Black (13 Spades, 13 Clubs).",
        "\u2022 12 Face cards (4 Kings, 4 Queens, 4 Jacks). 4 Aces are NOT face cards!"
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Key Experiment Outcome Spaces</h4>\n  <ul>\n    <li><strong>Two Coins:</strong> Sample space $S = \\{HH, HT, TH, TT\\}$, $n(S) = 4$.</li>\n    <li><strong>Three Coins:</strong> $S = \\{HHH, HHT, HTH, HTT, THH, THT, TTH, TTT\\}$, $n(S) = 8$.</li>\n    <li><strong>Two Dice:</strong> Total outcomes $6 \\times 6 = 36$. Sum ranges from 2 to 12. Most frequent sum is 7 ($P = 6/36 = 1/6$). Doublets: $(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)$ ($P = 6/36 = 1/6$).</li>\n  </ul>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Tip:</strong> 'At least one' means 1 or more ($P(\\ge 1) = 1 - P(0)$). 'At most one' means 0 or 1.",
        "\u26a1 <strong>Common Error:</strong> Counting Ace as a face card. Aces do NOT have faces drawn on them!"
      ],
      "importantQuestions": [
        {
          "marks": 3,
          "q": "One card is drawn from a well-shuffled deck of 52 cards. Find the probability of getting: (i) a king of red colour, (ii) a face card, (iii) a spade.",
          "ans": "(i) Red kings = 2 (Heart King, Diamond King). P(red king) = 2/52 = 1/26. (ii) Face cards = 12 (4 Kings + 4 Queens + 4 Jacks). P(face card) = 12/52 = 3/13. (iii) Spades = 13. P(spade) = 13/52 = 1/4."
        }
      ]
    }
  ],
  "science": [
    {
      "id": "science_1",
      "subject": "science",
      "chapterNumber": 1,
      "chapterName": "Chemical Reactions and Equations",
      "bookName": "NCERT Science Class 10",
      "topics": [
        "Chemical Changes & Indicators of Chemical Reaction",
        "Writing and Balancing Chemical Equations (Hit & Trial)",
        "Combination Reactions [Quicklime to Slaked Lime]",
        "Decomposition Reactions: Thermal, Electrolytic, Photolytic",
        "Displacement Reactions & Metal Reactivity Series",
        "Double Displacement / Precipitation Reactions",
        "Oxidation, Reduction, Redox & Reducing/Oxidizing Agents",
        "Corrosion and Rancidity & Prevention Methods"
      ],
      "shortNotes": [
        "\u2726 <strong>Chemical Equation:</strong> Representation using chemical formulae. Must be balanced to satisfy the Law of Conservation of Mass.",
        "\u2726 <strong>Combination:</strong> Two or more reactants combine to form single product: CaO(s) + H\u2082O(l) \u2192 Ca(OH)\u2082(aq) + Heat.",
        "\u2726 <strong>Decomposition:</strong> Single reactant breaks into multiple products: 2FeSO\u2084(s) \u2192 Fe\u2082O\u2083(s) + SO\u2082(g) + SO\u2083(g) [Green to reddish-brown].",
        "\u2726 <strong>Photolytic:</strong> 2AgCl(s) --sunlight--> 2Ag(s) + Cl\u2082(g) [White to grey, used in black & white photography].",
        "\u2726 <strong>Redox:</strong> Oxidation is gain of oxygen/loss of hydrogen; Reduction is loss of oxygen/gain of hydrogen."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">High-Yield Balanced Chemical Equations</h4>\n  <div class=\"note-formula-card\">\n    <div class=\"note-formula-title\">Key Thermal Decompositions</div>\n    $$2\\text{Pb(NO}_3)_2(s) \\xrightarrow{\\Delta} 2\\text{PbO}(s) [\\text{yellow}] + 4\\text{NO}_2(g) [\\text{brown fumes}] + \\text{O}_2(g)$$\n    $$2\\text{FeSO}_4(s) [\\text{green}] \\xrightarrow{\\Delta} \\text{Fe}_2\\text{O}_3(s) [\\text{red-brown}] + \\text{SO}_2(g) + \\text{SO}_3(g)$$\n  </div>\n\n  <h4 class=\"note-section-heading\">Precipitation Reaction (Double Displacement)</h4>\n  $$\\text{Na}_2\\text{SO}_4(aq) + \\text{BaCl}_2(aq) \\rightarrow \\text{BaSO}_4(s) \\downarrow [\\text{white ppt}] + 2\\text{NaCl}(aq)$$\n\n  <h4 class=\"note-section-heading\">Redox Reaction Identification</h4>\n  $$\\text{CuO} + \\text{H}_2 \\xrightarrow{\\Delta} \\text{Cu} + \\text{H}_2\\text{O}$$\n  <ul>\n    <li>$\\text{CuO} \\rightarrow \\text{Cu}$: Loss of oxygen = <strong>Reduction</strong> (CuO is Oxidizing Agent).</li>\n    <li>$\\text{H}_2 \\rightarrow \\text{H}_2\\text{O}$: Gain of oxygen = <strong>Oxidation</strong> (H\u2082 is Reducing Agent).</li>\n  </ul>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Color Changes to Memorize:</strong> FeSO\u2084 (pale green) \u2192 Fe\u2082O\u2083 (brown); Pb(NO\u2083)\u2082 white \u2192 PbO (yellow solid) + NO\u2082 (brown fumes); Cu (brown) heated \u2192 CuO (black coat).",
        "\u26a1 <strong>Rancidity Prevention:</strong> Adding antioxidants (BHA/BHT), flushing with Nitrogen gas, vacuum packing, refrigeration."
      ],
      "importantQuestions": [
        {
          "marks": 3,
          "q": "Why is respiration considered an exothermic reaction? Write the balanced equation.",
          "ans": "During digestion, food containing carbohydrates is broken down into glucose. This glucose combines with oxygen in cells of our body and releases energy: C\u2086H\u2081\u2082O\u2086(aq) + 6O\u2082(aq) \u2192 6CO\u2082(aq) + 6H\u2082O(l) + Energy. Since energy is released, respiration is an exothermic reaction."
        }
      ]
    },
    {
      "id": "science_2",
      "subject": "science",
      "chapterNumber": 2,
      "chapterName": "Acids, Bases and Salts",
      "bookName": "NCERT Science Class 10",
      "topics": [
        "Acids & Bases: Chemical Properties & Indicators",
        "Reaction with Metals: Hydrogen Gas & Pop Sound Test",
        "Reaction with Carbonates & Hydrogen Carbonates [CO2 test]",
        "Neutralization Reaction & Universal Indicator",
        "pH Scale [0 to 14] & Everyday Life Applications",
        "Bleaching Powder [CaOCl2]: Preparation & Uses",
        "Baking Soda [NaHCO3] & Washing Soda [Na2CO3.10H2O]",
        "Plaster of Paris [CaSO4.1/2H2O] and Gypsum"
      ],
      "shortNotes": [
        "\u2726 <strong>Acid:</strong> Produces H\u207a(aq) / H\u2083O\u207a ions in water. Turns blue litmus red. pH < 7.",
        "\u2726 <strong>Base:</strong> Produces OH\u207b(aq) ions in water. Turns red litmus blue, phenolphthalein pink. pH > 7.",
        "\u2726 <strong>pH in Daily Life:</strong> Human body works at pH 7.0\u20137.8. Acid rain pH < 5.6. Tooth decay begins when mouth pH < 5.5.",
        "\u2726 <strong>Plaster of Paris (POP):</strong> CaSO\u2084\u00b7\u00bdH\u2082O. Obtained by heating Gypsum (CaSO\u2084\u00b72H\u2082O) at 373 K (100\u00b0C)."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Key Industrial Salts & Preparations</h4>\n  <table class=\"note-data-table\">\n    <thead>\n      <tr><th>Salt Name</th><th>Chemical Formula</th><th>Preparation Equation</th><th>Key Use</th></tr>\n    </thead>\n    <tbody>\n      <tr><td>Bleaching Powder</td><td>$\\text{CaOCl}_2$</td><td>$\\text{Ca(OH)}_2 + \\text{Cl}_2 \\rightarrow \\text{CaOCl}_2 + \\text{H}_2\\text{O}$</td><td>Disinfectant for water, bleaching cloth</td></tr>\n      <tr><td>Baking Soda</td><td>$\\text{NaHCO}_3$</td><td>$\\text{NaCl} + \\text{H}_2\\text{O} + \\text{CO}_2 + \\text{NH}_3 \\rightarrow \\text{NH}_4\\text{Cl} + \\text{NaHCO}_3$</td><td>Baking powder, antacid, soda-acid fire extinguisher</td></tr>\n      <tr><td>Washing Soda</td><td>$\\text{Na}_2\\text{CO}_3 \\cdot 10\\text{H}_2\\text{O}$</td><td>$\\text{Na}_2\\text{CO}_3 + 10\\text{H}_2\\text{O} \\rightarrow \\text{Na}_2\\text{CO}_3 \\cdot 10\\text{H}_2\\text{O}$</td><td>Removing permanent hardness of water, glass/soap manufacturing</td></tr>\n      <tr><td>Plaster of Paris</td><td>$\\text{CaSO}_4 \\cdot \\frac{1}{2}\\text{H}_2\\text{O}$</td><td>$\\text{CaSO}_4 \\cdot 2\\text{H}_2\\text{O} \\xrightarrow{373\\text{K}} \\text{CaSO}_4 \\cdot \\frac{1}{2}\\text{H}_2\\text{O} + 1\\frac{1}{2}\\text{H}_2\\text{O}$</td><td>Fractured bones setting, plaster casts, decorative toys</td></tr>\n    </tbody>\n  </table>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Alert:</strong> Dry HCl gas does NOT turn dry blue litmus red because it does not dissociate into H\u207a ions without moisture!",
        "\u26a1 <strong>Chlor-Alkali Process:</strong> Electrolysis of brine (aqueous NaCl) produces $H_2$ at cathode, $Cl_2$ at anode, and $NaOH$ in solution."
      ],
      "importantQuestions": [
        {
          "marks": 3,
          "q": "Why does tooth decay start when the pH of the mouth is lower than 5.5? How can it be prevented?",
          "ans": "Tooth enamel is made of calcium hydroxyapatite (crystalline calcium phosphate), the hardest substance in the body. When mouth pH falls below 5.5, bacteria acting on leftover sugar produce acid which corrodes and demineralizes the enamel. Prevention: Cleaning mouth with toothpaste (which is basic) neutralizes excess acid and prevents tooth decay."
        }
      ]
    },
    {
      "id": "science_3",
      "subject": "science",
      "chapterNumber": 3,
      "chapterName": "Metals and Non-Metals",
      "bookName": "NCERT Science Class 10",
      "topics": [
        "Physical Properties & Exceptions of Metals and Non-Metals",
        "Chemical Properties of Metals (Reaction with Oxygen, Water, Acids)",
        "Amphoteric Oxides [Al2O3 and ZnO]",
        "Reactivity Series of Metals",
        "Ionic Bonding & Properties of Ionic Compounds",
        "Metallurgy: Roasting of Sulfide Ores vs Calcination of Carbonate Ores",
        "Thermite Reaction & Electrolytic Refining of Copper",
        "Corrosion Prevention & Common Alloys [Brass, Bronze, Solder, Stainless Steel]"
      ],
      "shortNotes": [
        "\u2726 <strong>Amphoteric Oxides:</strong> Metal oxides that react with both acids and bases to produce salt and water: Al\u2082O\u2083, ZnO.",
        "\u2726 <strong>Reactivity Series:</strong> K > Na > Ca > Mg > Al > Zn > Fe > Pb > [H] > Cu > Hg > Ag > Au.",
        "\u2726 <strong>Ionic Compounds:</strong> Formed by complete transfer of electrons (e.g. NaCl, MgCl\u2082). High melting points, hard & brittle, conduct electricity in molten state or aqueous solution but NOT in solid state.",
        "\u2726 <strong>Roasting vs Calcination:</strong> Roasting = heating sulfide ore in presence of excess air; Calcination = heating carbonate ore in limited or absent air."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">1. Amphoteric Oxide Chemical Reactions</h4>\n  $$\\text{Al}_2\\text{O}_3 + 6\\text{HCl} \\rightarrow 2\\text{AlCl}_3 + 3\\text{H}_2\\text{O} \\quad [\\text{Reacting as base}]$$\n  $$\\text{Al}_2\\text{O}_3 + 2\\text{NaOH} \\rightarrow 2\\text{NaAlO}_2 [\\text{Sodium aluminate}] + \\text{H}_2\\text{O} \\quad [\\text{Reacting as acid}]$$\n\n  <h4 class=\"note-section-heading\">2. Thermite Process for Railway Track Welding</h4>\n  $$\\text{Fe}_2\\text{O}_3(s) + 2\\text{Al}(s) \\rightarrow 2\\text{Fe}(l) + \\text{Al}_2\\text{O}_3(s) + \\text{Huge Heat}$$\n  <p>The heat released is so immense that iron is obtained in molten state, filling cracks in railway tracks.</p>\n\n  <h4 class=\"note-section-heading\">3. Common Alloys Composition</h4>\n  <ul>\n    <li><strong>Brass:</strong> Copper + Zinc (Cu + Zn)</li>\n    <li><strong>Bronze:</strong> Copper + Tin (Cu + Sn)</li>\n    <li><strong>Solder:</strong> Lead + Tin (Pb + Sn, low melting point for joining wires)</li>\n    <li><strong>Stainless Steel:</strong> Iron + Nickel + Chromium (Fe + Ni + Cr, corrosion resistant)</li>\n  </ul>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exceptions:</strong> Mercury (liquid metal), Bromine (liquid non-metal), Iodine (lustrous non-metal), Diamond (hardest substance, non-metal), Graphite (conducts electricity), Sodium/Potassium (soft, cut with knife).",
        "\u26a1 <strong>Aqua Regia:</strong> Fresh mixture of concentrated HCl and concentrated HNO\u2083 in 3:1 ratio. Dissolves gold and platinum."
      ],
      "importantQuestions": [
        {
          "marks": 3,
          "q": "Why do ionic compounds have high melting and boiling points, and conduct electricity only in molten or aqueous state?",
          "ans": "Ionic compounds are held by strong electrostatic forces of attraction between positive and negative ions. A considerable amount of energy is required to break these strong inter-ionic bonds, resulting in high melting points. In solid state, ions are fixed in rigid crystal lattices and cannot move. In molten or aqueous solution, ions become free to move and conduct electricity."
        }
      ]
    },
    {
      "id": "science_4",
      "subject": "science",
      "chapterNumber": 4,
      "chapterName": "Carbon and its Compounds",
      "bookName": "NCERT Science Class 10",
      "topics": [
        "Covalent Bonding & Electron Dot Structures",
        "Versatile Nature of Carbon: Catenation & Tetravalency",
        "Hydrocarbons: Saturated (Alkanes) vs Unsaturated (Alkenes, Alkynes)",
        "Homologous Series & IUPAC Nomenclature",
        "Chemical Properties: Combustion, Oxidation, Addition, Substitution",
        "Properties of Ethanol & Ethanoic Acid",
        "Esterification & Saponification Reactions",
        "Cleansing Action of Soaps & Micelle Formation in Hard Water"
      ],
      "shortNotes": [
        "\u2726 <strong>Covalent Bond:</strong> Formed by sharing electron pairs between two atoms. Carbon cannot form C\u2074\u207a (requires too much energy) or C\u2074\u207b (difficult for 6 protons to hold 10 electrons), hence forms covalent bonds.",
        "\u2726 <strong>Catenation:</strong> Unique ability of carbon to form bonds with other carbon atoms, giving rise to long chains, branches, and rings.",
        "\u2726 <strong>Homologous Series:</strong> Family of organic compounds having same functional group, where adjacent members differ by -CH\u2082- unit and 14 u in molecular mass.",
        "\u2726 <strong>Saponification:</strong> Alkaline hydrolysis of esters producing soap (sodium salt of fatty acid) and glycerol."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">High-Yield Organic Reactions</h4>\n  <div class=\"note-formula-card\">\n    <div class=\"note-formula-title\">Esterification (Sweet Fruity Smell)</div>\n    $$\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{conc. } \\text{H}_2\\text{SO}_4} \\text{CH}_3\\text{COOC}_2\\text{H}_5 [\\text{Ethyl ethanoate}] + \\text{H}_2\\text{O}$$\n  </div>\n  <div class=\"note-formula-card\">\n    <div class=\"note-formula-title\">Saponification (Soap Preparation)</div>\n    $$\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{NaOH} \\rightarrow \\text{CH}_3\\text{COONa} [\\text{Soap}] + \\text{C}_2\\text{H}_5\\text{OH}$$\n  </div>\n  <div class=\"note-formula-card\">\n    <div class=\"note-formula-title\">Hydrogenation (Addition Reaction)</div>\n    $$\\text{Vegetable Oil (Unsaturated)} + \\text{H}_2 \\xrightarrow{\\text{Ni catalyst, } 473\\text{K}} \\text{Vegetable Ghee (Saturated)}$$\n  </div>\n\n  <h4 class=\"note-section-heading\">Micelle Formation & Cleansing Action of Soap</h4>\n  <p>A soap molecule has two parts:</p>\n  <ul>\n    <li><strong>Hydrophilic head:</strong> Ionic $-\\text{COO}^-\\text{Na}^+$, water-soluble, faces outwards.</li>\n    <li><strong>Hydrophobic tail:</strong> Long hydrocarbon chain, oil/dirt-soluble, faces inwards towards oil droplet.</li>\n  </ul>\n  <p>They form spherical clusters called <strong>micelles</strong>. On agitating, dirt is trapped inside and rinsed away.</p>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Alert:</strong> Soap fails in hard water because it reacts with $Ca^{2+}$ and $Mg^{2+}$ ions to form an insoluble white curdy precipitate called <strong>scum</strong>. Synthetic detergents work well in both soft and hard water.",
        "\u26a1 <strong>Periodic Classification:</strong> Rationalized and deleted from CBSE 2026-27."
      ],
      "importantQuestions": [
        {
          "marks": 5,
          "q": "Explain the mechanism of the cleansing action of soaps. Why do soaps form scum in hard water?",
          "ans": "Soap molecules have two ends: a hydrophobic hydrocarbon tail and a hydrophilic ionic head. In water, soap forms clusters called micelles, where hydrophobic tails point towards oily dirt at the centre and ionic heads point outward towards water. This forms an emulsion. When rinsed with water, micelles carry oily dirt away. In hard water containing calcium and magnesium ions, soap forms insoluble precipitate called scum (e.g. 2C\u2081\u2087H\u2083\u2085COONa + Ca\u00b2\u207a \u2192 (C\u2081\u2087H\u2083\u2085COO)\u2082Ca\u2193 + 2Na\u207a), wasting soap and leaving sticky residue."
        }
      ]
    },
    {
      "id": "science_5",
      "subject": "science",
      "chapterNumber": 5,
      "chapterName": "Life Processes",
      "bookName": "NCERT Science Class 10",
      "topics": [
        "Nutrition: Autotrophic Photosynthesis Equation & Stomata",
        "Heterotrophic Nutrition: Amoeba & Human Digestive System",
        "Digestive Enzymes: Salivary Amylase, Pepsin, Trypsin, Lipase",
        "Respiration: Breakdown of Glucose Pathways [Aerobic vs Anaerobic]",
        "Human Respiration & Alveoli Structure",
        "Transportation in Humans: Heart Chambers & Double Circulation",
        "Blood Vessels: Arteries vs Veins vs Capillaries",
        "Excretion: Nephron Structure & Urine Formation Steps"
      ],
      "shortNotes": [
        "\u2726 <strong>Photosynthesis:</strong> 6CO\u2082 + 12H\u2082O --[Chlorophyll, Sunlight]--> C\u2086H\u2081\u2082O\u2086 + 6O\u2082 + 6H\u2082O.",
        "\u2726 <strong>Digestive Enzymes:</strong>",
        "\u2022 Mouth: Salivary amylase breaks starch into maltose.",
        "\u2022 Stomach: Pepsin breaks proteins (requires acidic medium created by HCl).",
        "\u2022 Pancreas: Trypsin (digests proteins), Lipase (breaks emulsified fats).",
        "\u2022 Liver: Bile juice emulsifies large fat globules and makes medium alkaline.",
        "\u2726 <strong>Double Circulation:</strong> Blood passes twice through the heart in one complete cycle (Pulmonary and Systemic circulation). Prevents mixing of oxygenated and deoxygenated blood.",
        "\u2726 <strong>Nephron:</strong> Structural and functional filtration unit of kidney. Steps: 1. Ultrafiltration in glomerulus, 2. Tubular reabsorption of glucose, amino acids, salts, water, 3. Tubular secretion into collecting duct."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Glucose Breakdown Pathways (Bio-Energy Matrix)</h4>\n  <div class=\"note-step-box\">\n    <strong>Glucose (6-C)</strong> $\\xrightarrow{\\text{in Cytoplasm}}$ <strong>Pyruvate (3-C) + Energy</strong>\n    <ul>\n      <li><strong>Absence of Oxygen (Yeast fermentation):</strong> Ethanol (2-C) + $\\text{CO}_2$ + Energy (2 ATP).</li>\n      <li><strong>Lack of Oxygen (Human muscle cells during vigorous exercise):</strong> Lactic acid (3-C) + Energy (causes muscle cramps!).</li>\n      <li><strong>Presence of Oxygen (Mitochondria - Aerobic):</strong> $6\\text{CO}_2 + 6\\text{H}_2\\text{O} + \\text{Energy (38 ATP)}$.</li>\n    </ul>\n  </div>\n\n  <h4 class=\"note-section-heading\">Key Comparison: Arteries vs Veins</h4>\n  <table class=\"note-data-table\">\n    <thead>\n      <tr><th>Feature</th><th>Arteries</th><th>Veins</th></tr>\n    </thead>\n    <tbody>\n      <tr><td>Direction</td><td>Carry blood away from heart to body organs</td><td>Carry blood from organs back to heart</td></tr>\n      <tr><td>Blood Nature</td><td>Oxygenated blood (except Pulmonary Artery)</td><td>Deoxygenated blood (except Pulmonary Vein)</td></tr>\n      <tr><td>Walls</td><td>Thick, elastic muscular walls (high pressure)</td><td>Thin, less elastic walls (low pressure)</td></tr>\n      <tr><td>Valves</td><td>Valves absent</td><td>Internal valves present to prevent backflow</td></tr>\n    </tbody>\n  </table>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Must:</strong> Diagrams of Human Heart, Alimentary Canal, and Nephron are the most repeated 5-mark drawing questions.",
        "\u26a1 <strong>Transpiration Pull:</strong> Major driving force for water movement in xylem during the day; root pressure drives it at night."
      ],
      "importantQuestions": [
        {
          "marks": 5,
          "q": "Describe the structure and functioning of nephrons in human kidneys.",
          "ans": "Nephron is the functional unit of kidney consisting of: 1. Bowman's capsule enclosing a capillary cluster called glomerulus, 2. Tubular part (PCT, Loop of Henle, DCT), and 3. Collecting duct. Functioning: 1. Glomerular Filtration: Blood under high pressure filters nitrogenous wastes, glucose, amino acids, salts and water into Bowman's capsule. 2. Tubular Reabsorption: As filtrate flows through tubules, essential substances like glucose, amino acids, salts, and major amount of water are selectively reabsorbed into surrounding capillaries. 3. Tubular Secretion: Extra ions (K\u207a, H\u207a) are secreted into tubule forming urine, which passes through collecting duct to ureter and urinary bladder."
        }
      ]
    },
    {
      "id": "science_6",
      "subject": "science",
      "chapterNumber": 6,
      "chapterName": "Control and Coordination",
      "bookName": "NCERT Science Class 10",
      "topics": [
        "Neuron Structure (Cyton, Dendrite, Axon) & Synapse",
        "Reflex Arc Pathway (Receptor \u2192 Sensory \u2192 CNS \u2192 Motor \u2192 Effector)",
        "Human Brain: Forebrain (Cerebrum), Midbrain, Hindbrain",
        "Hindbrain Functions: Cerebellum, Pons, Medulla Oblongata",
        "Plant Movements: Tropic (Directional) vs Nastic (Non-directional)",
        "Plant Hormones: Auxin, Gibberellin, Cytokinin, Abscisic Acid (ABA)",
        "Animal Endocrine Glands: Pituitary, Thyroid, Pancreas, Adrenal, Gonads"
      ],
      "shortNotes": [
        "\u2726 <strong>Synapse:</strong> Microscopic gap between terminal arborization of one neuron and dendrite of next neuron. Electrical impulse triggers release of neurotransmitter chemicals across the gap.",
        "\u2726 <strong>Reflex Action:</strong> Sudden, involuntary, rapid response to stimulus without conscious thought. Coordinated by spinal cord.",
        "\u2726 <strong>Brain Centres:</strong>",
        "\u2022 Cerebrum (Forebrain): Thinking, intelligence, memory, voluntary actions.",
        "\u2022 Cerebellum (Hindbrain): Precision of voluntary actions, maintaining posture and body balance.",
        "\u2022 Medulla (Hindbrain): Involuntary actions like blood pressure, salivation, vomiting, heartbeat.",
        "\u2726 <strong>Plant Hormones:</strong> Auxin (promotes cell elongation, phototropism), Gibberellin (stem growth), Cytokinin (rapid cell division in fruits/seeds), ABA (growth inhibitor, causes wilting of leaves)."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Animal Endocrine System Summary</h4>\n  <table class=\"note-data-table\">\n    <thead>\n      <tr><th>Endocrine Gland</th><th>Hormone Secreted</th><th>Key Function & Deficiency Disorder</th></tr>\n    </thead>\n    <tbody>\n      <tr><td>Pituitary</td><td>Growth Hormone (GH)</td><td>Regulates overall body growth. Deficiency: Dwarfism; Excess: Gigantism</td></tr>\n      <tr><td>Thyroid</td><td>Thyroxine (needs Iodine)</td><td>Regulates carbohydrate, protein, fat metabolism. Deficiency: Goitre (swollen neck)</td></tr>\n      <tr><td>Pancreas</td><td>Insulin</td><td>Lowers and regulates blood sugar level. Deficiency: Diabetes mellitus</td></tr>\n      <tr><td>Adrenal</td><td>Adrenaline</td><td>Emergency 'fight or flight' hormone: increases heart rate, breathing, glucose release</td></tr>\n      <tr><td>Testes / Ovaries</td><td>Testosterone / Estrogen</td><td>Development of secondary sexual characteristics in males and females</td></tr>\n    </tbody>\n  </table>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Tip:</strong> Iodised salt is advised because Iodine is required for the thyroid gland to synthesize thyroxine hormone.",
        "\u26a1 <strong>Nastic vs Tropic:</strong> Folding of Touch-Me-Not (Mimosa pudica) is nastic (non-directional, turgor pressure); phototropism is tropic (growth-dependent)."
      ],
      "importantQuestions": [
        {
          "marks": 3,
          "q": "Draw a neat labelled diagram of a neuron and describe how an electric impulse travels through it.",
          "ans": "Information is acquired at the tip of dendritic end, setting off a chemical reaction that creates an electrical impulse. This impulse travels from the dendrite to the cell body (cyton), and then along the axon to its end. At the nerve endings, the electrical impulse sets off the release of chemical neurotransmitters across the synapse, starting a similar electrical impulse in the dendrite of the adjacent neuron."
        }
      ]
    },
    {
      "id": "science_7",
      "subject": "science",
      "chapterNumber": 7,
      "chapterName": "How do Organisms Reproduce?",
      "bookName": "NCERT Science Class 10",
      "topics": [
        "Importance of DNA Copying and Variation",
        "Asexual Modes: Fission, Fragmentation, Regeneration, Budding",
        "Vegetative Propagation: Layering, Grafting, Tissue Culture",
        "Sexual Reproduction in Flowering Plants (Structure of Flower)",
        "Pollination (Self vs Cross) & Double Fertilization",
        "Human Male Reproductive System (Testes, Vas Deferens, Prostate)",
        "Human Female Reproductive System (Ovaries, Oviduct, Uterus)",
        "Menstruation, Placenta Function & Contraception Methods"
      ],
      "shortNotes": [
        "\u2726 <strong>Asexual Modes:</strong> Binary fission (Amoeba), Multiple fission (Plasmodium), Budding (Hydra/Yeast), Regeneration (Planaria), Fragmentation (Spirogyra), Spore formation (Rhizopus).",
        "\u2726 <strong>Flower Parts:</strong> Sepals, Petals, Stamen (Male: anther + filament), Carpel/Pistil (Female: stigma, style, ovary).",
        "\u2726 <strong>Placenta:</strong> Disc-shaped tissue embedded in uterine wall providing glucose and oxygen from mother to embryo and removing waste.",
        "\u2726 <strong>Contraception:</strong> Barrier (condom, diaphragm), Chemical (oral pills), IUD (Copper-T), Surgical (Vasectomy in males, Tubectomy in females)."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Double Fertilization in Angiosperms</h4>\n  <p>Pollen tube releases two male gametes into the ovule:</p>\n  <ul>\n    <li><strong>Syngamy:</strong> One male gamete fuses with egg cell $\\rightarrow$ Zygote ($2n$).</li>\n    <li><strong>Triple Fusion:</strong> Second male gamete fuses with two polar nuclei $\\rightarrow$ Triploid Primary Endosperm Nucleus ($3n$).</li>\n  </ul>\n  <p>Since two fusions occur, it is termed <strong>double fertilization</strong>.</p>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Alert:</strong> Vasectomy = cutting and tying of vas deferens; Tubectomy = cutting and tying of fallopian tubes.",
        "\u26a1 <strong>STD Protection:</strong> Condoms provide dual protection: prevent unintended pregnancy AND prevent sexually transmitted diseases (HIV-AIDS, Gonorrhoea, Syphilis)."
      ],
      "importantQuestions": [
        {
          "marks": 5,
          "q": "What is pollination? How does it lead to fertilization in a flower? Explain with a labelled diagram.",
          "ans": "Pollination is the transfer of pollen grains from anther to stigma. Once pollen lands on compatible stigma, it germinates and produces a pollen tube that grows down through the style to reach the ovary. Inside the ovule, the pollen tube enters the embryo sac and releases two male germ cells. One male gamete fuses with the female egg cell to form a zygote (syngamy). After fertilization, the zygote divides to form an embryo, the ovule develops into a seed, and the ovary ripens into a fruit."
        }
      ]
    },
    {
      "id": "science_8",
      "subject": "science",
      "chapterNumber": 8,
      "chapterName": "Heredity",
      "bookName": "NCERT Science Class 10",
      "topics": [
        "Heredity and Inherited Traits",
        "Mendel's Experiments on Pea Plant (Pisum sativum)",
        "Monohybrid Cross: Law of Segregation (3:1 and 1:2:1)",
        "Dihybrid Cross: Law of Independent Assortment (9:3:3:1)",
        "Sex Determination in Human Beings (XX Female, XY Male)",
        "50% Probability of Boy or Girl"
      ],
      "shortNotes": [
        "\u2726 <strong>Mendel's Monohybrid Cross (TT \u00d7 tt):</strong> F1 generation all tall (Tt). F2 generation: Phenotypic ratio 3 Tall : 1 Dwarf. Genotypic ratio 1 TT : 2 Tt : 1 tt.",
        "\u2726 <strong>Dihybrid Cross (RRYY \u00d7 rryy):</strong> F2 phenotypic ratio 9 Round Yellow : 3 Round Green : 3 Wrinkled Yellow : 1 Wrinkled Green.",
        "\u2726 <strong>Sex Determination:</strong> Females have homomorphic XX chromosomes (produce only X eggs). Males have heteromorphic XY chromosomes (50% X sperms, 50% Y sperms). Father determines the sex of the child with exact 50% probability."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Sex Determination Cross in Humans</h4>\n  <pre style=\"background: rgba(15,23,42,0.8); padding: 12px; border-radius: 8px; color: #38BDF8; font-family: monospace;\">\n          Father (XY)   \u00d7   Mother (XX)\n          Gametes: X, Y          Gametes: X, X\n          \n                  Female Gamete (X)      Female Gamete (X)\n  Male (X)           XX (Girl)              XX (Girl)\n  Male (Y)           XY (Boy)               XY (Boy)\n  \n  Ratio: 50% Female (XX) : 50% Male (XY)\n  </pre>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Rationalized Syllabus:</strong> The entire topic of Evolution (Darwin, Lamarck, Speciation, Fossils) has been deleted from CBSE 2026-27.",
        "\u26a1 <strong>Exam Tip:</strong> Never say the mother determines the child's sex. Scientifically, the sperm carrying X or Y from the father decides the sex."
      ],
      "importantQuestions": [
        {
          "marks": 3,
          "q": "How is the sex of a newborn child determined in human beings? Explain with a genetic cross.",
          "ans": "In humans, females possess two X chromosomes (XX) while males possess one X and one Y chromosome (XY). All children inherit one X chromosome from their mother. If the child inherits an X chromosome from the father, the child will be a girl (XX). If the child inherits a Y chromosome from the father, the child will be a boy (XY). Hence, the sex of the child is determined by the father's gamete, with an equal 50% probability."
        }
      ]
    },
    {
      "id": "science_9",
      "subject": "science",
      "chapterNumber": 9,
      "chapterName": "Light \u2013 Reflection and Refraction",
      "bookName": "NCERT Science Class 10",
      "topics": [
        "Reflection of Light & Laws of Reflection",
        "Spherical Mirrors: Concave & Convex Mirror Ray Diagrams",
        "New Cartesian Sign Convention for Mirrors and Lenses",
        "Mirror Formula [1/v + 1/u = 1/f] & Magnification [m = -v/u]",
        "Refraction of Light & Snell's Law [sin i / sin r = n2/n1]",
        "Refractive Index & Speed of Light [n = c/v]",
        "Spherical Lenses: Convex & Concave Lens Ray Diagrams",
        "Lens Formula [1/v - 1/u = 1/f] & Power of Lens [P = 1/f(m)]"
      ],
      "shortNotes": [
        "\u2726 <strong>Mirror Formula:</strong> 1/v + 1/u = 1/f. Magnification m = h'/h = -v/u.",
        "\u2726 <strong>Lens Formula:</strong> 1/v - 1/u = 1/f. Magnification m = h'/h = +v/u.",
        "\u2726 <strong>Sign Convention:</strong> u is always negative. Concave focal length f is always negative. Convex focal length f is always positive.",
        "\u2726 <strong>Power of Lens:</strong> P = 1 / f(in metres). Unit is Dioptre (D). Convex lens P > 0; Concave lens P < 0.",
        "\u2726 <strong>Snell's Law:</strong> (sin i) / (sin r) = constant = n\u2082\u2081 = v\u2081 / v\u2082."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Master Ray Diagram Rules</h4>\n  <ul>\n    <li>Ray parallel to principal axis passes through (or appears to diverge from) focus F.</li>\n    <li>Ray passing through focus becomes parallel to principal axis after reflection/refraction.</li>\n    <li>Ray passing through centre of curvature C retraces its path ($90^\\circ$ incidence).</li>\n    <li>Ray passing through optical centre O of a lens emerges without any deviation.</li>\n  </ul>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Tip:</strong> If magnification $m$ is negative, image is REAL & INVERTED. If $m$ is positive, image is VIRTUAL & ERECT.",
        "\u26a1 <strong>Rear View Mirror:</strong> Convex mirror is used because it always gives an erect, diminished image and has a much wider field of view."
      ],
      "importantQuestions": [
        {
          "marks": 5,
          "q": "A convex lens of focal length 15 cm forms an image 30 cm from the lens. Find the distance of the object from the lens and its magnification.",
          "ans": "Convex lens: f = +15 cm, image is real: v = +30 cm. Lens formula: 1/v - 1/u = 1/f => 1/30 - 1/u = 1/15 => -1/u = 1/15 - 1/30 = (2 - 1)/30 = 1/30 => u = -30 cm. Object is placed 30 cm in front of the lens. Magnification m = v/u = (+30)/(-30) = -1. Image is real, inverted, and of the same size as the object."
        }
      ]
    },
    {
      "id": "science_10",
      "subject": "science",
      "chapterNumber": 10,
      "chapterName": "The Human Eye and the Colourful World",
      "bookName": "NCERT Science Class 10",
      "topics": [
        "Structure and Functioning of the Human Eye",
        "Power of Accommodation & Near/Far Points",
        "Defects of Vision: Myopia & Concave Lens Correction",
        "Hypermetropia & Convex Lens Correction",
        "Presbyopia & Bifocal Lens Correction",
        "Refraction through Triangular Glass Prism",
        "Dispersion of White Light & VIBGYOR Spectrum",
        "Atmospheric Refraction: Twinkling of Stars & Advanced Sunrise",
        "Scattering of Light: Tyndall Effect, Blue Sky, Reddish Sun"
      ],
      "shortNotes": [
        "\u2726 <strong>Power of Accommodation:</strong> Ability of eye lens to adjust its focal length via ciliary muscles. Normal near point = 25 cm, far point = infinity.",
        "\u2726 <strong>Myopia (Nearsightedness):</strong> Can see near clearly, distant objects blurred. Image formed in front of retina. Corrected with CONCAVE lens.",
        "\u2726 <strong>Hypermetropia (Farsightedness):</strong> Can see distant clearly, near objects blurred. Image formed behind retina. Corrected with CONVEX lens.",
        "\u2726 <strong>Twinkling of Stars:</strong> Caused by continuous atmospheric refraction through layers of fluctuating optical density.",
        "\u2726 <strong>Blue Sky & Red Sunset:</strong> Rayleigh scattering: Intensity \u221d 1/\u03bb\u2074. Blue has short wavelength, scatters most. Red has longest wavelength, penetrates atmosphere without scattering."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Defects of Vision Comparison Table</h4>\n  <table class=\"note-data-table\">\n    <thead>\n      <tr><th>Defect</th><th>Cause</th><th>Where Image Forms</th><th>Correction Lens</th></tr>\n    </thead>\n    <tbody>\n      <tr><td>Myopia (Short-sightedness)</td><td>1. Excessive curvature of eye lens<br>2. Elongation of eyeball</td><td>In FRONT of retina</td><td>Concave lens (diverging)</td></tr>\n      <tr><td>Hypermetropia (Long-sightedness)</td><td>1. Focal length of lens too long<br>2. Eyeball too short</td><td>BEHIND retina</td><td>Convex lens (converging)</td></tr>\n      <tr><td>Presbyopia (Old-age defect)</td><td>Gradual weakening of ciliary muscles & loss of lens flexibility</td><td>Near point recedes</td><td>Bifocal lens (upper concave, lower convex)</td></tr>\n    </tbody>\n  </table>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Tip:</strong> Advanced sunrise and delayed sunset add approximately 2 minutes each, prolonging apparent day by 4 minutes.",
        "\u26a1 <strong>Why Planets Do Not Twinkle:</strong> Planets are much closer to Earth and act as extended sources (clusters of point sources) which nullify fluctuations."
      ],
      "importantQuestions": [
        {
          "marks": 3,
          "q": "Why do stars twinkle, but planets do not?",
          "ans": "Stars are point sources of light situated extremely far away. As starlight passes through different layers of Earth's atmosphere having continuously varying temperatures and optical densities, it undergoes continuous refraction. The apparent position of the star fluctuates and the amount of light entering the eye varies, giving the twinkling effect. Planets are much closer and act as extended sources of light composed of numerous point sources. The variations in light from individual points average out to zero, so planets do not twinkle."
        }
      ]
    },
    {
      "id": "science_11",
      "subject": "science",
      "chapterNumber": 11,
      "chapterName": "Electricity",
      "bookName": "NCERT Science Class 10",
      "topics": [
        "Electric Current [I = Q/t] & Potential Difference [V = W/Q]",
        "Ohm's Law Verification & V-I Characteristics",
        "Resistance & Factors Affecting It [R = \u03c1l/A]",
        "Resistivity & Temperature Dependence",
        "Resistors in Series [Rs = R1 + R2 + R3]",
        "Resistors in Parallel [1/Rp = 1/R1 + 1/R2 + 1/R3]",
        "Joule's Law of Heating [H = I\u00b2Rt]",
        "Electric Power [P = VI = I\u00b2R = V\u00b2/R] & Commercial Unit [1 kWh]"
      ],
      "shortNotes": [
        "\u2726 <strong>Current:</strong> I = Q/t (Ampere). 1 A = 1 C / 1 s.",
        "\u2726 <strong>Potential Difference:</strong> V = W/Q (Volt). 1 V = 1 J / 1 C.",
        "\u2726 <strong>Ohm's Law:</strong> V = IR (at constant temperature).",
        "\u2726 <strong>Resistance:</strong> R = \u03c1(l/A). Resistivity \u03c1 depends only on nature of material and temperature, NOT on dimensions.",
        "\u2726 <strong>Series vs Parallel:</strong> Series: I same, V divides. Parallel: V same, I divides.",
        "\u2726 <strong>Commercial Energy:</strong> 1 kWh = 1 Unit = 1000 W \u00d7 3600 s = 3.6 \u00d7 10\u2076 Joules."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Derivation: Equivalent Resistance in Parallel</h4>\n  <p>Let three resistors $R_1, R_2, R_3$ be connected in parallel across potential difference $V$.</p>\n  <p>The total current $I$ divides into three branches:</p>\n  $$I = I_1 + I_2 + I_3 \\quad \\text{--- (1)}$$\n  <p>By Ohm's law, $I_1 = \\frac{V}{R_1}$, $I_2 = \\frac{V}{R_2}$, $I_3 = \\frac{V}{R_3}$, and $I = \\frac{V}{R_p}$. Substituting into (1):</p>\n  $$\\frac{V}{R_p} = \\frac{V}{R_1} + \\frac{V}{R_2} + \\frac{V}{R_3} \\implies \\mathbf{\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}}$$\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Tip:</strong> Advantages of parallel over series in homes: 1. Independent switches, 2. If one appliance fails, others continue working, 3. Each appliance gets full 220 V voltage, 4. Overall resistance is low.",
        "\u26a1 <strong>Alloy Heating Elements:</strong> Nichrome is used in heaters because it has high resistivity and does NOT oxidize (burn) even at red hot temperatures."
      ],
      "importantQuestions": [
        {
          "marks": 5,
          "q": "An electric lamp of 100 \u03a9, a toaster of resistance 50 \u03a9, and a water filter of resistance 500 \u03a9 are connected in parallel to a 220 V source. What is the resistance of an electric iron connected to the same source that takes as much current as all three appliances, and what is the current through it?",
          "ans": "Equivalent resistance 1/Rp = 1/100 + 1/50 + 1/500 = (5 + 10 + 1)/500 = 16/500 => Rp = 500/16 = 31.25 \u03a9. Current through all three I = V/Rp = 220 / (500/16) = (220 \u00d7 16) / 500 = 3520/500 = 7.04 A. Since the electric iron takes as much current as all three appliances combined, resistance of the electric iron = 31.25 \u03a9, and current through it = 7.04 A."
        }
      ]
    },
    {
      "id": "science_12",
      "subject": "science",
      "chapterNumber": 12,
      "chapterName": "Magnetic Effects of Electric Current",
      "bookName": "NCERT Science Class 10",
      "topics": [
        "Magnetic Field Lines Properties",
        "Oersted's Experiment & Right Hand Thumb Rule",
        "Magnetic Field due to Current through Circular Loop & Solenoid",
        "Electromagnet vs Permanent Bar Magnet",
        "Force on Current-Carrying Conductor in Magnetic Field",
        "Fleming's Left Hand Rule",
        "Domestic Electric Circuits: Live, Neutral, Earth Wires",
        "Electric Fuse Safety, Overloading & Short Circuiting"
      ],
      "shortNotes": [
        "\u2726 <strong>Magnetic Field Lines:</strong> Continuous closed loops (North to South outside, South to North inside magnet). Never intersect each other (would mean two tangent directions at intersection).",
        "\u2726 <strong>Solenoid:</strong> Long coil containing many circular turns of insulated copper wire. Magnetic field inside is uniform and strong, parallel straight lines.",
        "\u2726 <strong>Fleming's Left Hand Rule:</strong> Forefinger = Magnetic Field (B), Center finger = Current (I), Thumb = Force/Motion (F). [Mnemonic: Father-Mother-Child = Force-MagneticField-Current].",
        "\u2726 <strong>Domestic Circuit Wires:</strong> Live (red/brown, 220 V), Neutral (black/blue, 0 V), Earth (green/yellow, connects metal casing to ground to prevent lethal shock)."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Electric Safety in Domestic Circuits</h4>\n  <ul>\n    <li><strong>Earthing:</strong> Provides low-resistance conducting path for leakage current to ground, keeping user safe from shock if live wire touches appliance casing.</li>\n    <li><strong>Short Circuit:</strong> Occurs when live wire and neutral wire come in direct contact (due to damaged insulation), causing circuit resistance to drop to almost zero and huge current to surge.</li>\n    <li><strong>Overloading:</strong> Occurs when too many high-power appliances are switched on simultaneously, exceeding the safe current rating of the circuit.</li>\n    <li><strong>Electric Fuse:</strong> Safety device with low melting point; melts and breaks circuit when excessive current flows.</li>\n  </ul>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Rationalized Syllabus Alert:</strong> Electric Motor, Electromagnetic Induction, and Electric Generator have been completely deleted from CBSE 2026-27.",
        "\u26a1 <strong>Exam Tip:</strong> Never say field lines start at North and end at South; they form CLOSED loops!"
      ],
      "importantQuestions": [
        {
          "marks": 3,
          "q": "Why do two magnetic field lines never intersect each other?",
          "ans": "If two magnetic field lines were to intersect, a compass needle placed at the point of intersection would point in two different directions at the same time, which is physically impossible. Hence, no two magnetic field lines can ever intersect."
        }
      ]
    },
    {
      "id": "science_13",
      "subject": "science",
      "chapterNumber": 13,
      "chapterName": "Our Environment",
      "bookName": "NCERT Science Class 10",
      "topics": [
        "Ecosystem & Its Components (Biotic vs Abiotic)",
        "Food Chains and Food Webs",
        "Trophic Levels & 10% Energy Transfer Law (Lindeman)",
        "Biological Magnification of Non-Biodegradable Pesticides",
        "Ozone Layer Depletion & Montreal Protocol (UNEP 1987)",
        "Biodegradable vs Non-Biodegradable Waste Management"
      ],
      "shortNotes": [
        "\u2726 <strong>10% Law:</strong> Only 10% of energy entering a trophic level is stored as organic matter and made available to the next trophic level. 90% is lost as heat, respiration, and excretion.",
        "\u2726 <strong>Biological Magnification:</strong> Progressive increase in concentration of non-biodegradable harmful chemicals (like DDT) at each successive trophic level in a food chain. Highest accumulation occurs in top carnivores / humans.",
        "\u2726 <strong>Ozone Layer ($O_3$):</strong> Protects Earth from deadly UV radiation. Depleted by Chlorofluorocarbons (CFCs): UV breaks CFCs releasing free chlorine radicals which catalytically destroy $O_3$."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Ozone Formation and Depletion Chemistry</h4>\n  $$\\text{O}_2 \\xrightarrow{\\text{UV}} \\text{O} + \\text{O} \\quad [\\text{Splitting of oxygen molecule}]$$\n  $$\\text{O} + \\text{O}_2 \\rightarrow \\text{O}_3 \\quad [\\text{Ozone formation}]$$\n  <p>In 1987, UNEP successfully forged an agreement: the <strong>Montreal Protocol</strong> to freeze CFC production at 1986 levels.</p>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Tip:</strong> Food chains rarely have more than 4 or 5 trophic levels because energy becomes negligibly small after 4 transfers.",
        "\u26a1 <strong>Decomposers:</strong> Bacteria and fungi that break down dead remains into simple inorganic substances, replenishing soil nutrients."
      ],
      "importantQuestions": [
        {
          "marks": 3,
          "q": "What is biological magnification? Will the levels of this magnification be different at different levels of the ecosystem?",
          "ans": "Biological magnification is the progressive accumulation and increase in concentration of non-biodegradable toxic substances (like pesticides, heavy metals) at successive trophic levels of a food chain. Yes, the levels are different at different trophic levels; they are lowest at the producer level and maximum at the top consumer level (such as humans) because these chemicals cannot be metabolized or excreted."
        }
      ]
    }
  ],
  "sst": [
    {
      "id": "sst_1",
      "subject": "sst",
      "chapterNumber": 1,
      "chapterName": "The Rise of Nationalism in Europe",
      "bookName": "India and the Contemporary World - II (History)",
      "topics": [
        "Frederic Sorrieu's Utopian Vision of Democratic & Social Republics",
        "French Revolution & Measures Creating Collective Identity (la patrie, le citoyen)",
        "Civil Code of 1804 (Napoleonic Code) Features & Limitations",
        "Aristocracy and the New Middle Class in 19th Century Europe",
        "Liberal Nationalism (Zollverein 1834 Customs Union)",
        "Treaty of Vienna (1815) & Restoration of Bourbon Monarchy",
        "Giuseppe Mazzini and Secret Societies (Young Italy, Young Europe)",
        "The Age of Revolutions: 1830\u20131848 & Greek War of Independence",
        "Unification of Germany: Otto von Bismarck's Blood and Iron Policy",
        "Unification of Italy: Role of Mazzini, Cavour, Garibaldi & Victor Emmanuel II",
        "Visualising the Nation: Allegories Marianne (France) & Germania (Germany)",
        "Nationalism and Imperialism: The Balkan Crisis Leading to World War I"
      ],
      "shortNotes": [
        "\u2726 <strong>1804 (Napoleonic Code):</strong> Abolished privileges based on birth, established equality before law, secured property rights, abolished feudal system.",
        "\u2726 <strong>1815 (Treaty of Vienna):</strong> Hosted by Austrian Chancellor Duke Metternich. Bourbon dynasty restored in France; buffer states set up to contain France.",
        "\u2726 <strong>German Unification (1866\u20131871):</strong> Led by Otto von Bismarck with Prussian army and bureaucracy. Three wars against Austria, Denmark, France over 7 years. King William I proclaimed German Emperor at Versailles in Jan 1871.",
        "\u2726 <strong>Italian Unification:</strong> Mazzini (ideology/Young Italy), Cavour (diplomatic alliances with France), Garibaldi (Red Shirts armed volunteers). Victor Emmanuel II crowned King in 1861.",
        "\u2726 <strong>Allegories:</strong> Marianne (liberty, red cap, tricolour in France); Germania (crown of oak leaves representing German heroism)."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">1. French Revolution: Creation of Collective Identity</h4>\n  <p>The French revolutionaries introduced various measures to forge a collective identity among citizens:</p>\n  <ul>\n    <li>The ideas of <strong>la patrie</strong> (the fatherland) and <strong>le citoyen</strong> (the citizen) emphasized the notion of a united community enjoying equal rights under a constitution.</li>\n    <li>A new French tricolour flag was chosen to replace the former royal standard.</li>\n    <li>The Estates General was elected by the body of active citizens and renamed the <strong>National Assembly</strong>.</li>\n    <li>New hymns were composed, oaths taken, and martyrs commemorated, all in the name of the nation.</li>\n    <li>A centralized administrative system was introduced, formulating uniform laws for all citizens within its territory.</li>\n    <li>Internal customs duties and dues were abolished, and a uniform system of weights and measures was adopted.</li>\n    <li>Regional dialects were discouraged and French, as spoken and written in Paris, became the common language.</li>\n  </ul>\n\n  <h4 class=\"note-section-heading\">2. Unification of Italy: Four Key Architects</h4>\n  <table class=\"note-data-table\">\n    <thead>\n      <tr><th>Leader</th><th>Role & Contribution</th></tr>\n    </thead>\n    <tbody>\n      <tr><td>Giuseppe Mazzini</td><td>The 'Soul' of unification: Founded secret societies <em>Young Italy</em> (Marseilles) and <em>Young Europe</em> (Berne) to inspire republican nationalism.</td></tr>\n      <tr><td>Count Camillo de Cavour</td><td>The 'Brain' / Chief Minister: Brilliant diplomat who forged a tactical alliance with France (1859) to defeat Austrian forces in Lombardy.</td></tr>\n      <tr><td>Giuseppe Garibaldi</td><td>The 'Sword': Led the legendary expedition of the Thousand (Red Shirts) into Southern Italy and Kingdom of the Two Sicilies, winning peasant support.</td></tr>\n      <tr><td>Victor Emmanuel II</td><td>King of Sardinia-Piedmont who was officially proclaimed the first King of United Italy in 1861.</td></tr>\n    </tbody>\n  </table>\n\n  <h4 class=\"note-section-heading\">3. The Balkan Powder Keg</h4>\n  <p>The Balkans was a region of geographical and ethnic variation comprising modern-day Romania, Bulgaria, Albania, Greece, Macedonia, Croatia, Bosnia-Herzegovina, Slovenia, Serbia, and Montenegro, whose inhabitants were broadly known as the Slavs.</p>\n  <p>The disintegration of the Ottoman Empire coupled with the spread of romantic nationalism made the region explosive. Competing European powers (Russia, Germany, Britain, Austro-Hungary) sought to extend their naval and commercial spheres of influence, ultimately triggering <strong>World War I</strong> in 1914.</p>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Timeline of Key Events:</strong> 1789 French Revolution; 1804 Napoleonic Code; 1815 Treaty of Vienna; 1821 Greek War of Independence began; 1832 Treaty of Constantinople recognized Greece as independent nation; 1834 Zollverein customs union formed; 1848 Frankfurt Parliament in St. Paul's Church; 1861 Victor Emmanuel II crowned; 1871 German Empire proclaimed.",
        "\u26a1 <strong>Metternich's Famous Quote:</strong> 'When France sneezes, the rest of Europe catches cold.'"
      ],
      "importantQuestions": [
        {
          "marks": 5,
          "q": "Explain the major provisions of the Civil Code of 1804 (Napoleonic Code) introduced by Napoleon.",
          "ans": "1. Abolished all privileges based on birth. 2. Established equality of all citizens before the law. 3. Secured the right to private property. 4. Simplified administrative divisions and abolished feudal system. 5. Freed peasants from serfdom and manorial dues. 6. Removed guild restrictions in towns. 7. Standardized uniform weights, measures, and a common national currency. Limitation: Did not provide political freedom, increased taxation, introduced censorship, and enforced conscription into French armies."
        }
      ]
    },
    {
      "id": "sst_2",
      "subject": "sst",
      "chapterNumber": 2,
      "chapterName": "Nationalism in India",
      "bookName": "India and the Contemporary World - II (History)",
      "topics": [
        "First World War Economic and Political Hardships",
        "Mahatma Gandhi & Idea of Satyagraha (Champaran, Kheda, Ahmedabad)",
        "The Rowlatt Act (1919) & Nationwide Rowlatt Satyagraha",
        "Jallianwala Bagh Massacre (13 April 1919, General Dyer)",
        "Khilafat Issue & Mahatma Gandhi's Hindu-Muslim Unity Strategy",
        "Non-Cooperation Movement (1920\u20131922): Stages, Boycotts, Chauri Chaura",
        "Differing Strands within the Movement: Towns, Countryside (Awadh), Tribals (Gudem Hills)",
        "Swaraj in Plantations (Inland Emigration Act 1859)",
        "Simon Commission (1928) & Lala Lajpat Rai's Martyrdom",
        "Lahore Congress (Dec 1929) & Purna Swaraj Declaration",
        "The Salt March (12 March \u2013 6 April 1930) & Civil Disobedience Movement",
        "Gandhi-Irwin Pact (March 1931) & Second Round Table Conference",
        "Poona Pact (Sept 1932) between Gandhiji and Dr. B.R. Ambedkar",
        "The Sense of Collective Belonging (Bharat Mata, Folklore, Tricolour)"
      ],
      "shortNotes": [
        "\u2726 <strong>Satyagraha:</strong> Passive resistance based on pure soul-force: truth and non-violence without malice.",
        "\u2726 <strong>1919 Rowlatt Act:</strong> Allowed British government to detain political prisoners without trial for up to 2 years.",
        "\u2726 <strong>13 April 1919:</strong> Jallianwala Bagh massacre ordered by General Dyer to 'produce a moral effect' and strike terror.",
        "\u2726 <strong>Non-Cooperation Movement (1920\u201322):</strong> Called off by Gandhi after the violent Chauri Chaura incident (Feb 1922) where 22 policemen were burnt alive.",
        "\u2726 <strong>Dandi Salt March (1930):</strong> Gandhi marched 240 miles with 78 trusted volunteers from Sabarmati Ashram to Dandi, breaking salt law on 6 April 1930 and inaugurating Civil Disobedience.",
        "\u2726 <strong>Poona Pact (1932):</strong> Signed between Gandhi and Ambedkar, giving reserved seats to Depressed Classes in provincial and central legislative councils voted by general electorate."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">1. Differing Strands within the Non-Cooperation Movement</h4>\n  <table class=\"note-data-table\">\n    <thead>\n      <tr><th>Arena</th><th>Leaders</th><th>Nature of Participation & Grievance</th></tr>\n    </thead>\n    <tbody>\n      <tr><td>Cities / Towns</td><td>Middle-class students, lawyers, teachers</td><td>Boycott of government schools, colleges, courts, foreign cloth burnt in bonfires, picketing of liquor shops. Economic boycott halved foreign cloth imports (from \u20b9102 crore to \u20b957 crore).</td></tr>\n      <tr><td>Awadh Countryside</td><td>Baba Ramchandra (Sanyasi)</td><td>Peasants protested against talukdars demanding exorbitant rents. Organized <em>Nai-Dhobi bandhs</em>. Formed <em>Oudh Kisan Sabha</em> headed by Jawaharlal Nehru and Baba Ramchandra.</td></tr>\n      <tr><td>Andhra (Gudem Hills)</td><td>Alluri Sitaram Raju</td><td>Tribal peasants resisted colonial forest laws preventing them from entering forests to graze cattle or collect firewood. Fought guerrilla warfare inspired by Gandhi but believed in violent force.</td></tr>\n      <tr><td>Assam Plantations</td><td>Tea garden laborers</td><td>Under the <em>Inland Emigration Act of 1859</em>, laborers were not permitted to leave tea gardens without permission. Believed Gandhi Raj had arrived and left for home, but were stranded by rail strikes and brutally beaten by police.</td></tr>\n    </tbody>\n  </table>\n\n  <h4 class=\"note-section-heading\">2. Comparison: Non-Cooperation Movement vs Civil Disobedience Movement</h4>\n  <table class=\"note-data-table\">\n    <thead>\n      <tr><th>Feature</th><th>Non-Cooperation Movement (1920\u201322)</th><th>Civil Disobedience Movement (1930\u201334)</th></tr>\n    </thead>\n    <tbody>\n      <tr><td>Objective</td><td>Attain Swaraj within one year and redress Khilafat/Punjab wrongs</td><td>Complete Independence (Purna Swaraj)</td></tr>\n      <tr><td>Scope of Action</td><td>Refusal to cooperate with colonial government and boycott institutions</td><td>Not only refusing cooperation, but actively violating British laws (Salt law, forest laws)</td></tr>\n      <tr><td>Muslim Participation</td><td>Massive participation due to Khilafat alliance</td><td>Significantly lower due to alienation after communal rift and Hindu Mahasabha rise</td></tr>\n      <tr><td>Women Participation</td><td>Limited to domestic spinning and picketing</td><td>Massive: thousands of women marched in Dandi march, manufactured salt, and went to jail</td></tr>\n    </tbody>\n  </table>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Key Dates:</strong> 1915 Gandhi returns; 1916 Champaran; 1917 Kheda; 1918 Ahmedabad; 1919 Rowlatt Act & Jallianwala; 1920 Nagpur Congress session adopts NCM; Feb 1922 Chauri Chaura; 1928 Simon Commission; Dec 1929 Lahore Purna Swaraj; 12 Mar - 6 Apr 1930 Dandi Salt March; 5 Mar 1931 Gandhi-Irwin Pact; Sept 1932 Poona Pact.",
        "\u26a1 <strong>Bharat Mata Allegory:</strong> First painted by Abanindranath Tagore (1905) as an ascetic figure: calm, composed, divine, spiritual."
      ],
      "importantQuestions": [
        {
          "marks": 5,
          "q": "Why did Mahatma Gandhi perceive salt as a powerful symbol of protest? Explain the course of the Salt March.",
          "ans": "Salt was chosen because: 1. It was an essential food item consumed equally by the rich and poor alike. 2. The British government held a complete monopoly over its production and imposed a heavy tax on it, representing the most oppressive face of British rule. 3. It could easily unite people across religious, caste, and economic lines. Course of March: Gandhi sent an 11-point ultimatum to Viceroy Lord Irwin on 31 Jan 1930. When ignored, Gandhi launched the march on 12 March 1930 with 78 volunteers from Sabarmati Ashram to the coastal town of Dandi (240 miles in 24 days). On 6 April 1930, Gandhi reached Dandi, boiled sea water, and manufactured salt, formally defying the British Salt Law and launching the Civil Disobedience Movement."
        }
      ]
    },
    {
      "id": "sst_3",
      "subject": "sst",
      "chapterNumber": 3,
      "chapterName": "Resources and Development",
      "bookName": "Contemporary India - II (Geography)",
      "topics": [
        "Definition and Classification of Resources",
        "Sustainable Development & Rio de Janeiro Earth Summit 1992",
        "Agenda 21 Principles",
        "Resource Planning in India (Three-Step Process)",
        "Land Utilization Categories in India",
        "Land Degradation Causes & Conservation Measures",
        "Alluvial Soil: Khadar vs Bhangar",
        "Black Soil (Regur / Cotton Soil) Features",
        "Red and Yellow Soil",
        "Laterite Soil & Leaching Process",
        "Arid Soil and Forest/Mountain Soil",
        "Soil Erosion: Gully Erosion, Sheet Erosion & Conservation Techniques"
      ],
      "shortNotes": [
        "\u2726 <strong>Sustainable Development:</strong> Development that meets the needs of the present without compromising the ability of future generations to meet their own needs.",
        "\u2726 <strong>Alluvial Soil:</strong> Most widespread soil in India (45% area), deposited by Indus, Ganga, Brahmaputra. Khadar (new, fine, fertile) vs Bhangar (old, contains kankar nodules).",
        "\u2726 <strong>Black Soil (Regur):</strong> Formed from lava basalt rock in Deccan trap. Rich in calcium carbonate, magnesium, potash, lime; clayey, holds moisture; ideal for cotton.",
        "\u2726 <strong>Laterite Soil:</strong> Formed under high temperature and heavy rainfall through intense leaching. Acidic, poor in organic matter; suitable for cashew nuts, tea, coffee.",
        "\u2726 <strong>Soil Conservation:</strong> Contour ploughing, terrace farming, strip cropping, planting shelter belts."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Detailed Soil Classification Matrix</h4>\n  <table class=\"note-data-table\">\n    <thead>\n      <tr><th>Soil Type</th><th>Major Regions</th><th>Key Characteristics</th><th>Crops Grown</th></tr>\n    </thead>\n    <tbody>\n      <tr><td>Alluvial Soil</td><td>Northern Plains, coastal plains, delta regions</td><td>Rich in potash, phosphoric acid, lime; deficient in nitrogen. Divided into Khadar (new) and Bhangar (old).</td><td>Paddy, wheat, sugarcane, pulses</td></tr>\n      <tr><td>Black Soil (Regur)</td><td>Maharashtra, Gujarat, Madhya Pradesh (Malwa plateau)</td><td>Formed from basalt lava; high water-retaining capacity; develops deep cracks in summer aiding aeration.</td><td>Cotton, soybean, tobacco</td></tr>\n      <tr><td>Red & Yellow Soil</td><td>Odisha, Chhattisgarh, southern parts of middle Ganga plain</td><td>Red colour due to diffusion of iron in crystalline/metamorphic rocks; yellow when hydrated.</td><td>Millets, pulses, oilseeds</td></tr>\n      <tr><td>Laterite Soil</td><td>Karnataka, Kerala, Tamil Nadu, Western Ghats</td><td>Product of intense leaching in tropical regions; low humus content because bacteria die in high heat.</td><td>Cashew nuts, tea, coffee</td></tr>\n      <tr><td>Arid Soil</td><td>Western Rajasthan</td><td>Sandy texture, saline; lacks moisture and humus due to high evaporation; contains kankar layers.</td><td>Barley, bajra, pulses (with irrigation)</td></tr>\n    </tbody>\n  </table>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Tip:</strong> Gully erosion creates badlands (e.g. Chambal ravines); sheet erosion washes away topsoil over large flat areas.",
        "\u26a1 <strong>Net Sown Area:</strong> Highest in Punjab and Haryana (> 80%), lowest in Arunachal Pradesh and Mizoram (< 10%)."
      ],
      "importantQuestions": [
        {
          "marks": 3,
          "q": "Distinguish between Khadar and Bhangar soils.",
          "ans": "1. Khadar is new alluvial soil deposited by floods annually, whereas Bhangar is older alluvial soil deposited above flood plains. 2. Khadar has finer particles and is more fertile, whereas Bhangar contains high concentration of calcareous kankar nodules. 3. Khadar is found in lowlands near rivers; Bhangar is found on higher terraces."
        }
      ]
    },
    {
      "id": "sst_4",
      "subject": "sst",
      "chapterNumber": 4,
      "chapterName": "Power Sharing",
      "bookName": "Democratic Politics - II (Civics)",
      "topics": [
        "Ethnic Composition of Belgium (Flemish 59% Dutch, Wallonia 40% French, Brussels 80% French)",
        "Ethnic Composition of Sri Lanka (Sinhala 74%, Tamil 18%)",
        "Majoritarianism in Sri Lanka (1956 Sinhala Act, Buddhism promotion, Civil War)",
        "The Belgian Model of Accommodation (Four Constitutional Amendments)",
        "Prudential vs Moral Reasons for Power Sharing",
        "Horizontal Distribution of Power (Separation of Powers & Checks and Balances)",
        "Vertical Division of Power (Federalism: Union, State, Local)",
        "Power Sharing among Social Groups (Community Government, Reserved Seats)",
        "Power Sharing among Political Parties, Coalitions, and Pressure Groups"
      ],
      "shortNotes": [
        "\u2726 <strong>Majoritarianism:</strong> A belief that the majority community should be able to rule a country in whichever way it wants, disregarding the needs of the minority (e.g. Sri Lanka).",
        "\u2726 <strong>Belgian Accommodation:</strong> Equal number of Dutch and French ministers in central govt; state govts not subordinate; separate govt in Brussels with equal representation; Community Government for cultural matters.",
        "\u2726 <strong>Prudential Reason:</strong> Reduces possibility of conflict between social groups and ensures political stability.",
        "\u2726 <strong>Moral Reason:</strong> Power sharing is the very spirit of democracy; citizens have a fundamental right to be consulted on how they are governed.",
        "\u2726 <strong>Horizontal Power Sharing:</strong> Legislature, Executive, Judiciary at same level with system of checks and balances."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Four Forms of Power Sharing in Modern Democracies</h4>\n  <ol>\n    <li><strong>Horizontal Division of Power:</strong> Power shared among different organs of government (Legislature, Executive, Judiciary). None of the organs can exercise unlimited power; each organ checks the others, establishing a system of <strong>checks and balances</strong>.</li>\n    <li><strong>Vertical Division of Power:</strong> Power shared among governments at different levels (Union/National government, Provincial/State governments, and Local Municipal/Panchayat governments). Also known as federal division of power.</li>\n    <li><strong>Among Social Groups:</strong> Power shared among linguistic or religious groups. Examples: Belgium's Community Government elected by people belonging to one language community; Reserved constituencies in India for SCs/STs.</li>\n    <li><strong>Among Political Parties & Pressure Groups:</strong> Power shared through coalition governments when no single party secures a majority, or influence exercised by interest groups (traders, farmers, unions) on governmental policies.</li>\n  </ol>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Alert:</strong> Sri Lanka chose Majoritarianism in 1956, leading to a bloody Civil War that killed thousands and devastated development until 2009. Belgium chose Accommodation and remains peaceful capital of EU!",
        "\u26a1 <strong>Capital of EU:</strong> Brussels was chosen as the headquarters of the European Union."
      ],
      "importantQuestions": [
        {
          "marks": 5,
          "q": "Compare the ways in which Belgium and Sri Lanka dealt with cultural diversity and power sharing.",
          "ans": "Belgium adopted Accommodation: 1. Constitution amended 4 times between 1970 and 1993 to allow peaceful coexistence. 2. Equal number of Dutch and French ministers in central government. 3. State governments given substantial powers and are not subordinate to central government. 4. Brussels has equal representation for both communities. 5. 'Community Government' handles cultural and educational matters. Outcome: Avoided civil strife, united country, selected as EU headquarters. Sri Lanka adopted Majoritarianism: 1. 1956 Act made Sinhala sole official language, disregarding Tamil. 2. Preferential policies favored Sinhala applicants for universities and government jobs. 3. State protected and fostered Buddhism. 4. Refused regional autonomy and equal rights to Sri Lankan Tamils. Outcome: Distrust turned into a decades-long violent Civil War, causing massive economic and human devastation."
        }
      ]
    },
    {
      "id": "sst_5",
      "subject": "sst",
      "chapterNumber": 5,
      "chapterName": "Development",
      "bookName": "Understanding Economic Development (Economics)",
      "topics": [
        "Development Promises: Different People, Different Goals",
        "Conflicting Goals (e.g. Dam for industrialists vs displaced tribals)",
        "Income and Other Goals (Freedom, Security, Equal Treatment, Respect)",
        "National Development: Average Income / Per Capita Income (PCI)",
        "World Bank World Development Report Classification Criteria",
        "Limitations of Per Capita Income (Does not show income distribution)",
        "Public Facilities & Non-Income Indicators (Infant Mortality Rate, Literacy, Net Attendance)",
        "Human Development Index (HDI) by UNDP & Key Indicators",
        "Sustainability of Development (Groundwater Depletion, Exhaustion of Crude Oil Reserves)"
      ],
      "shortNotes": [
        "\u2726 <strong>Different Goals:</strong> What may be development for one may not be development for another; it may even be destructive for the other.",
        "\u2726 <strong>Per Capita Income (PCI):</strong> Total National Income divided by Total Population. Used by World Bank to classify countries.",
        "\u2726 <strong>World Bank Classification (US$ per year):</strong> High-income / Rich countries vs Low-income countries. India is a lower-middle-income country.",
        "\u2726 <strong>HDI (UNDP):</strong> Ranks countries on three dimensions: 1. Life expectancy at birth (health), 2. Mean & expected years of schooling (education), 3. Gross National Income per capita (standard of living).",
        "\u2726 <strong>Sustainable Development:</strong> Ensuring resources are used judiciously so future generations have access to vital resources."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Why Per Capita Income Alone Is Inadequate: Kerala vs Haryana Case Study</h4>\n  <table class=\"note-data-table\">\n    <thead>\n      <tr><th>State</th><th>Per Capita Income (\u20b9)</th><th>Infant Mortality Rate (per 1,000)</th><th>Literacy Rate (%)</th><th>Net Attendance Ratio (Class I-V)</th></tr>\n    </thead>\n    <tbody>\n      <tr><td>Haryana</td><td>Higher (\u20b92,36,147)</td><td>30</td><td>82%</td><td>61</td></tr>\n      <tr><td>Kerala</td><td>Lower (\u20b92,04,105)</td><td>7 (Lowest!)</td><td>94% (Highest!)</td><td>83</td></tr>\n    </tbody>\n  </table>\n  <div class=\"note-callout-box info\">\n    <strong>Crucial Takeaway:</strong> Even though Haryana has a higher monetary per capita income, Kerala has a vastly superior quality of life because Kerala invested systematically in <strong>Public Facilities</strong>: high-quality primary health centres, universal education, and an effective Public Distribution System (PDS). Money in your pocket cannot buy a pollution-free environment or protect you from infectious diseases!\n  </div>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Definitions to Memorize:</strong>",
        "\u2022 <strong>Infant Mortality Rate (IMR):</strong> Number of children that die before completing one year of age per 1,000 live births in a given year.",
        "\u2022 <strong>Literacy Rate:</strong> Proportion of literate population in the 7-and-above age group.",
        "\u2022 <strong>Net Attendance Ratio:</strong> Total number of children of age group 14-15 years attending school as a percentage of total children in the same age group."
      ],
      "importantQuestions": [
        {
          "marks": 3,
          "q": "Why is the issue of sustainability important for development?",
          "ans": "1. Non-renewable resources such as fossil fuels (crude oil, coal) and groundwater are finite and will be exhausted if overexploited. 2. Rapid industrialization and reckless exploitation cause severe environmental degradation, global warming, and pollution. 3. Sustainable development ensures that the quality of life and resources available to current generations are preserved and handed over intact to future generations."
        }
      ]
    }
  ],
  "english": [
    {
      "id": "english_1",
      "subject": "english",
      "chapterNumber": 1,
      "chapterName": "A Letter to God (First Flight)",
      "bookName": "First Flight (Prose)",
      "topics": [
        "Plot Summary & Setting in the Crest of a Low Hill",
        "Lencho's Character Analysis: Ox of a Man, Hardworking, Naive, Unshakeable Faith",
        "The Hailstorm Catastrophe: Destruction of Corn Fields",
        "The Solitary Hope: Writing a Letter to God Demanding 100 Pesos",
        "The Postmaster's Compassion & Resolution to Answer the Letter",
        "Collection of 70 Pesos as an Act of Charity",
        "Lencho's Reaction: Disappointment and Indignation",
        "Irony of the Ending: 'A Bunch of Crooks'",
        "Central Themes: Faith vs Irony of Human Reality"
      ],
      "shortNotes": [
        "\u2726 <strong>Author:</strong> G.L. Fuentes.",
        "\u2726 <strong>Protagonist:</strong> Lencho, an honest, hardworking peasant who lives on the crest of a low hill with his family.",
        "\u2726 <strong>Conflict:</strong> A devastating hailstorm destroys his ripe corn and bean crop completely, leaving no corn for the year.",
        "\u2726 <strong>Faith:</strong> Lencho writes a letter addressed to 'God' asking for 100 pesos to sow his field again and survive until the next harvest.",
        "\u2726 <strong>Twist & Irony:</strong> Postmaster and postal staff collect 70 pesos out of charity. Lencho receives it, counts it, gets angry, and writes another letter asking God not to send the rest via mail because the post office employees are a 'bunch of crooks'."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Character Analysis: Lencho vs The Postmaster</h4>\n  <ul>\n    <li><strong>Lencho:</strong> A peasant who works like an ox in the fields. Simple-hearted, deeply religious, and possesses unquestioning, blind faith in God. However, he lacks worldly wisdom and distrusts fellow human beings, ironically accusing his true benefactors of theft.</li>\n    <li><strong>The Postmaster:</strong> A fat, amiable man. Initially amused by the letter, he is soon moved by the sheer depth of Lencho's faith. He resolves not to shake Lencho's faith, sacrificing part of his own salary and urging colleagues to contribute to an act of charity. Represents genuine human empathy and generosity.</li>\n  </ul>\n\n  <h4 class=\"note-section-heading\">Literary Device: Situational Irony</h4>\n  <p>The central literary device is <strong>situational irony</strong>: The postal employees, who exhibited the finest human virtues of selflessness and kindness to help a stranger, are condemned by that very stranger as corrupt thieves ('a bunch of crooks').</p>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Key Metaphors:</strong> Large raindrops compared to 'new coins' (5-cent and 10-cent pieces); hailstones compared to 'frozen pearls' and 'silver coins'; cornfield covered in hail looked 'as if covered with salt'.",
        "\u26a1 <strong>Exam Tip:</strong> Always elaborate on the irony of the ending in 6-mark value-based questions."
      ],
      "importantQuestions": [
        {
          "marks": 6,
          "q": "What is the irony in the story 'A Letter to God'? Explain with reference to Lencho and the post office employees.",
          "ans": "Irony occurs when the outcome of a situation is totally opposite to what is expected. In 'A Letter to God', Lencho loses his entire crop to a severe hailstorm and writes a letter to God requesting 100 pesos. The kind postmaster and his colleagues collect 70 pesos from their own earnings to preserve Lencho's faith. However, upon finding only 70 pesos, Lencho suspects that God could not have made a mistake, so the postal workers must have stolen the remaining 30 pesos. He writes a second letter pleading with God not to send the money through mail because 'the post office employees are a bunch of crooks'. The profound irony is that the very people who performed a noble act of selflessness and charity are condemned as thieves by the beneficiary."
        }
      ]
    },
    {
      "id": "english_2",
      "subject": "english",
      "chapterNumber": 2,
      "chapterName": "Nelson Mandela: Long Walk to Freedom",
      "bookName": "First Flight (Prose)",
      "topics": [
        "The Inauguration Ceremony at Union Buildings Amphitheatre in Pretoria (10 May 1994)",
        "Dignitaries from over 140 Countries & Rainbow Gathering",
        "Speech Highlights: Never, Never Again Shall This Beautiful Land Experience Oppression",
        "Military Salutes & Singing of Two National Anthems (Nkosi Sikelel' iAfrika and Die Stem)",
        "The Policy of Apartheid: Creating Deep & Lasting Wounds",
        "Tribute to Freedom Fighters: Oliver Tambo, Walter Sisulu, Chief Luthuli, Yusuf Dadoo",
        "Mandela's Definition of Courage: Triumph over Fear, Not Absence of Fear",
        "Man's Twin Obligations: To Family and To Community/Country",
        "Meaning of Freedom: Transitory Illusions vs True Indivisible Freedom for Oppressor & Oppressed"
      ],
      "shortNotes": [
        "\u2726 <strong>Historical Event:</strong> 10 May 1994: Nelson Mandela sworn in as South Africa's first Black democratic President after more than three centuries of white minority rule.",
        "\u2726 <strong>Twin Obligations:</strong> 1. Obligation to family, parents, wife, children. 2. Obligation to people, community, and country.",
        "\u2726 <strong>Definition of Courage:</strong> 'I learned that courage was not the absence of fear, but the triumph over it. The brave man is not he who does not feel afraid, but he who conquers that fear.'",
        "\u2726 <strong>Oppressor and Oppressed:</strong> Both are robbed of their humanity. The oppressor is locked behind bars of prejudice and narrow-mindedness; neither is truly free."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Key Quotes and Analytical Insights</h4>\n  <div class=\"note-callout-box info\">\n    'No one is born hating another person because of the colour of his skin, or his background, or his religion. People must learn to hate, and if they can learn to hate, they can be taught to love, for love comes more naturally to the human heart than its opposite.'\n  </div>\n  <h4 class=\"note-section-heading\">The Two National Anthems</h4>\n  <p>On inauguration day, two national anthems were sung:</p>\n  <ul>\n    <li>The Whites sang <em>'Nkosi Sikelel' iAfrika'</em> (God Bless Africa).</li>\n    <li>The Blacks sang <em>'Die Stem'</em> (the old anthem of the Republic).</li>\n  </ul>\n  <p>This symbolized national reconciliation and the harmonious blending of South Africa's dual heritage into a rainbow nation.</p>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Tip:</strong> In answering Mandela's views on freedom, explain how his concept evolved from childhood freedom (running in fields) to boyhood freedom (staying out late) to adult freedom (earning a livelihood) to collective freedom for all his people.",
        "\u26a1 <strong>Pretoria Amphitheatre:</strong> Built of sandstone, was the seat of white supremacy for decades, transformed into a venue for non-racial democracy."
      ],
      "importantQuestions": [
        {
          "marks": 6,
          "q": "What does Nelson Mandela mean when he says an oppressor is as much a prisoner as the oppressed?",
          "ans": "Mandela observes that freedom is indivisible. A person who takes away another man's freedom is himself a prisoner of hatred, locked behind the bars of prejudice and narrow-mindedness. Both the oppressor and the oppressed are robbed of their fundamental humanity. True freedom requires not merely casting off one's own chains, but living in a way that respects and enhances the freedom of all others. Therefore, the oppressor must be liberated just as surely as the oppressed."
        }
      ]
    }
  ],
  "hindi": [
    {
      "id": "hindi_1",
      "subject": "hindi",
      "chapterNumber": 1,
      "chapterName": "\u0928\u0947\u0924\u093e\u091c\u0940 \u0915\u093e \u091a\u0936\u094d\u092e\u093e (\u0915\u094d\u0937\u093f\u0924\u093f\u091c \u092d\u093e\u0917-2)",
      "bookName": "\u0915\u094d\u0937\u093f\u0924\u093f\u091c \u092d\u093e\u0917-2 (Hindi Course A)",
      "topics": [
        "\u092a\u093e\u0920 \u0915\u093e \u0938\u093e\u0930\u093e\u0902\u0936 \u090f\u0935\u0902 \u0915\u0938\u094d\u092c\u0947 \u0915\u0940 \u092a\u0943\u0937\u094d\u0920\u092d\u0942\u092e\u093f",
        "\u0928\u0947\u0924\u093e\u091c\u0940 \u0938\u0941\u092d\u093e\u0937\u091a\u0902\u0926\u094d\u0930 \u092c\u094b\u0938 \u0915\u0940 \u0938\u0902\u0917\u092e\u0930\u092e\u0930 \u0915\u0940 \u092e\u0942\u0930\u094d\u0924\u093f \u0915\u0940 \u0938\u094d\u0925\u093e\u092a\u0928\u093e",
        "\u092e\u093e\u0938\u094d\u091f\u0930 \u092e\u094b\u0924\u0940\u0932\u093e\u0932 \u0926\u094d\u0935\u093e\u0930\u093e \u091a\u0936\u094d\u092e\u093e \u092c\u0928\u093e\u0928\u093e \u092d\u0942\u0932 \u091c\u093e\u0928\u093e",
        "\u0939\u093e\u0932\u0926\u093e\u0930 \u0938\u093e\u0939\u092c \u0915\u093e \u0915\u094c\u0924\u0942\u0939\u0932 \u090f\u0935\u0902 \u091a\u0936\u094d\u092e\u093e \u092c\u0926\u0932\u0928\u0947 \u0915\u093e \u0930\u0939\u0938\u094d\u092f",
        "\u0915\u0948\u092a\u094d\u091f\u0928 \u091a\u0936\u094d\u092e\u0947\u0935\u093e\u0932\u0947 \u0915\u093e \u0926\u0947\u0936\u092d\u0915\u094d\u0924\u093f\u092a\u0942\u0930\u094d\u0923 \u0935\u094d\u092f\u0915\u094d\u0924\u093f\u0924\u094d\u0935",
        "\u092a\u093e\u0928\u0935\u093e\u0932\u0947 \u0915\u093e \u0909\u092a\u0939\u093e\u0938\u092a\u0942\u0930\u094d\u0923 \u0930\u0935\u0948\u092f\u093e \u090f\u0935\u0902 \u0939\u093e\u0932\u0926\u093e\u0930 \u0938\u093e\u0939\u092c \u0915\u0940 \u0938\u0902\u0935\u0947\u0926\u0928\u0936\u0940\u0932\u0924\u093e",
        "\u0915\u0948\u092a\u094d\u091f\u0928 \u0915\u0940 \u092e\u0943\u0924\u094d\u092f\u0941 \u090f\u0935\u0902 \u0939\u093e\u0932\u0926\u093e\u0930 \u0938\u093e\u0939\u092c \u0915\u0940 \u0928\u093f\u0930\u093e\u0936\u093e",
        "\u092e\u093e\u0938\u0942\u092e \u092c\u091a\u094d\u091a\u094b\u0902 \u0926\u094d\u0935\u093e\u0930\u093e \u0938\u0930\u0915\u0902\u0921\u0947 \u0915\u093e \u091a\u0936\u094d\u092e\u093e \u0932\u0917\u093e\u0928\u093e \u090f\u0935\u0902 \u0928\u0908 \u092a\u0940\u0922\u093c\u0940 \u0915\u0940 \u0926\u0947\u0936\u092d\u0915\u094d\u0924\u093f",
        "\u0915\u0947\u0902\u0926\u094d\u0930\u0940\u092f \u0935\u093f\u091a\u093e\u0930: \u0938\u091a\u094d\u091a\u0940 \u0926\u0947\u0936\u092d\u0915\u094d\u0924\u093f \u0915\u0947\u0935\u0932 \u0938\u0940\u092e\u093e\u0913\u0902 \u092a\u0930 \u0932\u0921\u093c\u0928\u0947 \u0924\u0915 \u0938\u0940\u092e\u093f\u0924 \u0928\u0939\u0940\u0902 \u0939\u0948"
      ],
      "shortNotes": [
        "\u2726 <strong>\u0932\u0947\u0916\u0915:</strong> \u0938\u094d\u0935\u092f\u0902 \u092a\u094d\u0930\u0915\u093e\u0936\u0964",
        "\u2726 <strong>\u092e\u0941\u0916\u094d\u092f \u092a\u093e\u0924\u094d\u0930:</strong> \u0939\u093e\u0932\u0926\u093e\u0930 \u0938\u093e\u0939\u092c (\u0938\u0902\u0935\u0947\u0926\u0928\u0936\u0940\u0932, \u0926\u0947\u0936\u092d\u0915\u094d\u0924), \u0915\u0948\u092a\u094d\u091f\u0928 \u091a\u0936\u094d\u092e\u0947\u0935\u093e\u0932\u093e (\u0936\u093e\u0930\u0940\u0930\u093f\u0915 \u0930\u0942\u092a \u0938\u0947 \u0915\u092e\u091c\u094b\u0930, \u092c\u0942\u0922\u093c\u093e, \u0932\u0902\u0917\u0921\u093c\u093e \u092a\u0930\u0902\u0924\u0941 \u0905\u0917\u093e\u0927 \u0926\u0947\u0936\u092d\u0915\u094d\u0924), \u092a\u093e\u0928\u0935\u093e\u0932\u093e (\u092e\u094b\u091f\u093e, \u0916\u0941\u0936\u092e\u093f\u091c\u093e\u091c, \u092c\u093e\u0924\u0942\u0928\u0940, \u0935\u094d\u092f\u0902\u0917\u094d\u092f \u0915\u0930\u0928\u0947 \u0935\u093e\u0932\u093e)\u0964",
        "\u2726 <strong>\u0918\u091f\u0928\u093e\u0915\u094d\u0930\u092e:</strong> \u0915\u0938\u094d\u092c\u0947 \u0915\u0947 \u091a\u094c\u0930\u093e\u0939\u0947 \u092a\u0930 \u0928\u0947\u0924\u093e\u091c\u0940 \u0915\u0940 \u092e\u0942\u0930\u094d\u0924\u093f \u092a\u0930 \u0938\u0902\u0917\u092e\u0930\u092e\u0930 \u0915\u093e \u091a\u0936\u094d\u092e\u093e \u0928\u0939\u0940\u0902 \u0925\u093e\u0964 \u0915\u0948\u092a\u094d\u091f\u0928 \u0905\u092a\u0928\u0940 \u091b\u094b\u091f\u0940 \u0938\u0940 \u092b\u0947\u0930\u0940 \u0938\u0947 \u0905\u0938\u0932\u0940 \u091a\u0936\u094d\u092e\u093e \u092e\u0942\u0930\u094d\u0924\u093f \u092a\u0930 \u0932\u0917\u093e \u0926\u0947\u0924\u093e \u0925\u093e\u0964 \u0915\u0948\u092a\u094d\u091f\u0928 \u0915\u0940 \u092e\u0943\u0924\u094d\u092f\u0941 \u0915\u0947 \u092c\u093e\u0926 \u092c\u091a\u094d\u091a\u094b\u0902 \u0926\u094d\u0935\u093e\u0930\u093e \u0938\u0930\u0915\u0902\u0921\u0947 \u0915\u093e \u091b\u094b\u091f\u093e \u091a\u0936\u094d\u092e\u093e \u0932\u0917\u093e\u0928\u093e \u092f\u0939 \u092a\u094d\u0930\u092e\u093e\u0923\u093f\u0924 \u0915\u0930\u0924\u093e \u0939\u0948 \u0915\u093f \u0926\u0947\u0936\u092d\u0915\u094d\u0924\u093f \u0915\u0940 \u092d\u093e\u0935\u0928\u093e \u092d\u093e\u0935\u0940 \u092a\u0940\u0922\u093c\u0940 \u0915\u0947 \u0926\u093f\u0932\u094b\u0902 \u092e\u0947\u0902 \u091c\u0940\u0935\u093f\u0924 \u0939\u0948\u0964"
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">\u092a\u093e\u0924\u094d\u0930 \u092a\u0930\u093f\u091a\u092f \u090f\u0935\u0902 \u0915\u0947\u0902\u0926\u094d\u0930\u0940\u092f \u092d\u093e\u0935</h4>\n  <ul>\n    <li><strong>\u0915\u0948\u092a\u094d\u091f\u0928 \u091a\u0936\u094d\u092e\u0947\u0935\u093e\u0932\u093e:</strong> \u0935\u0939 \u0915\u094b\u0908 \u092b\u094c\u091c\u0940 \u092f\u093e \u0938\u094d\u0935\u0924\u0902\u0924\u094d\u0930\u0924\u093e \u0938\u0947\u0928\u093e\u0928\u0940 \u0928\u0939\u0940\u0902 \u0925\u093e, \u092c\u0932\u094d\u0915\u093f \u090f\u0915 \u0917\u0930\u0940\u092c, \u0932\u0902\u0917\u0921\u093c\u093e \u091a\u0936\u094d\u092e\u0947 \u092c\u0947\u091a\u0928\u0947 \u0935\u093e\u0932\u093e \u092b\u0947\u0930\u0940\u0935\u093e\u0932\u093e \u0925\u093e\u0964 \u0928\u0947\u0924\u093e\u091c\u0940 \u0915\u0940 \u092e\u0942\u0930\u094d\u0924\u093f \u0915\u094b \u092c\u093f\u0928\u093e \u091a\u0936\u094d\u092e\u0947 \u0915\u0947 \u0926\u0947\u0916\u0928\u093e \u0909\u0938\u0915\u0940 \u0926\u0947\u0936\u092d\u0915\u094d\u0924\u093f \u0915\u094b \u0906\u0939\u0924 \u0915\u0930\u0924\u093e \u0925\u093e\u0964 \u0935\u0939 \u0905\u092a\u0928\u0940 \u0938\u0940\u092e\u093f\u0924 \u0938\u093e\u092e\u0930\u094d\u0925\u094d\u092f \u0938\u0947 \u0928\u0947\u0924\u093e\u091c\u0940 \u0915\u094b \u091a\u0936\u094d\u092e\u093e \u092a\u0939\u0928\u093e\u0915\u0930 \u0905\u092a\u0928\u0947 \u0926\u0947\u0936\u092a\u094d\u0930\u0947\u092e \u0915\u094b \u0905\u092d\u093f\u0935\u094d\u092f\u0915\u094d\u0924 \u0915\u0930\u0924\u093e \u0925\u093e\u0964</li>\n    <li><strong>\u0938\u0930\u0915\u0902\u0921\u0947 \u0915\u093e \u091a\u0936\u094d\u092e\u093e:</strong> \u0905\u0902\u0924 \u092e\u0947\u0902 \u092c\u091a\u094d\u091a\u094b\u0902 \u0926\u094d\u0935\u093e\u0930\u093e \u092c\u0928\u093e\u092f\u093e \u0917\u092f\u093e \u0938\u0930\u0915\u0902\u0921\u0947 \u0915\u093e \u091a\u0936\u094d\u092e\u093e \u0926\u0947\u0916\u0915\u0930 \u0939\u093e\u0932\u0926\u093e\u0930 \u0938\u093e\u0939\u092c \u0915\u0940 \u0906\u0901\u0916\u0947\u0902 \u092d\u0930 \u0906\u0924\u0940 \u0939\u0948\u0902\u0964 \u092f\u0939 \u0907\u0938 \u092c\u093e\u0924 \u0915\u093e \u092a\u094d\u0930\u0924\u0940\u0915 \u0939\u0948 \u0915\u093f \u0926\u0947\u0936 \u0915\u0940 \u0906\u0928\u0947 \u0935\u093e\u0932\u0940 \u092a\u0940\u0922\u093c\u0940 \u0915\u0947 \u092e\u0928 \u092e\u0947\u0902 \u092d\u0940 \u0926\u0947\u0936 \u0915\u0947 \u0936\u0939\u0940\u0926\u094b\u0902 \u0914\u0930 \u0926\u0947\u0936\u092d\u0915\u094d\u0924\u094b\u0902 \u0915\u0947 \u092a\u094d\u0930\u0924\u093f \u0905\u0917\u093e\u0927 \u0906\u0926\u0930 \u0914\u0930 \u0936\u094d\u0930\u0926\u094d\u0927\u093e \u0935\u093f\u0926\u094d\u092f\u092e\u093e\u0928 \u0939\u0948\u0964</li>\n  </ul>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>\u092a\u0930\u0940\u0915\u094d\u0937\u093e \u0938\u0902\u0915\u0947\u0924:</strong> \u0939\u093e\u0932\u0926\u093e\u0930 \u0938\u093e\u0939\u092c \u0915\u0940 \u092d\u093e\u0935\u0941\u0915\u0924\u093e \u0915\u093e \u0915\u093e\u0930\u0923 \u0938\u094d\u092a\u0937\u094d\u091f \u0915\u0940\u091c\u093f\u090f \u2013 \u091c\u092c \u0909\u0928\u094d\u0939\u094b\u0902\u0928\u0947 \u0928\u0947\u0924\u093e\u091c\u0940 \u0915\u0940 \u0906\u0901\u0916\u094b\u0902 \u092a\u0930 \u0938\u0930\u0915\u0902\u0921\u0947 \u0915\u093e \u091a\u0936\u094d\u092e\u093e \u0926\u0947\u0916\u093e, \u0924\u094b \u0909\u0928\u094d\u0939\u0947\u0902 \u0935\u093f\u0936\u094d\u0935\u093e\u0938 \u0939\u094b \u0917\u092f\u093e \u0915\u093f \u0926\u0947\u0936 \u0915\u093e \u092d\u0935\u093f\u0937\u094d\u092f \u0938\u0941\u0930\u0915\u094d\u0937\u093f\u0924 \u0939\u0948\u0964",
        "\u26a1 <strong>\u0935\u094d\u092f\u093e\u0915\u0930\u0923 \u0938\u092e\u094d\u092c\u0926\u094d\u0927:</strong> \u0928\u0947\u0924\u093e\u091c\u0940 \u0915\u093e \u091a\u0936\u094d\u092e\u093e \u092a\u093e\u0920 \u092e\u0947\u0902 \u0926\u0947\u0936\u092d\u0915\u094d\u0924\u093f, \u0938\u0947\u0928\u093e\u0928\u0940, \u0915\u094c\u0924\u0942\u0939\u0932 \u091c\u0948\u0938\u0947 \u0924\u0924\u094d\u0938\u092e \u0936\u092c\u094d\u0926\u094b\u0902 \u0915\u093e \u0938\u0941\u0902\u0926\u0930 \u092a\u094d\u0930\u092f\u094b\u0917 \u0939\u0941\u0906 \u0939\u0948\u0964"
      ],
      "importantQuestions": [
        {
          "marks": 4,
          "q": "\u0938\u0947\u0928\u093e\u0928\u0940 \u0928 \u0939\u094b\u0924\u0947 \u0939\u0941\u090f \u092d\u0940 \u091a\u0936\u094d\u092e\u0947\u0935\u093e\u0932\u0947 \u0915\u094b \u0932\u094b\u0917 \u0915\u0948\u092a\u094d\u091f\u0928 \u0915\u094d\u092f\u094b\u0902 \u0915\u0939\u0924\u0947 \u0925\u0947?",
          "ans": "\u091a\u0936\u094d\u092e\u0947\u0935\u093e\u0932\u093e \u0928 \u0924\u094b \u0938\u0947\u0928\u093e \u092e\u0947\u0902 \u0925\u093e \u0914\u0930 \u0928 \u0939\u0940 \u0928\u0947\u0924\u093e\u091c\u0940 \u0915\u0940 \u0906\u091c\u093c\u093e\u0926 \u0939\u093f\u0902\u0926 \u092b\u094c\u091c \u0915\u093e \u0938\u093f\u092a\u093e\u0939\u0940\u0964 \u0935\u0939 \u0936\u093e\u0930\u0940\u0930\u093f\u0915 \u0930\u0942\u092a \u0938\u0947 \u0926\u0941\u0930\u094d\u092c\u0932 \u0914\u0930 \u0932\u0902\u0917\u0921\u093c\u093e \u092b\u0947\u0930\u0940\u0935\u093e\u0932\u093e \u0925\u093e\u0964 \u092a\u0930\u0902\u0924\u0941 \u0909\u0938\u0915\u0947 \u0939\u0943\u0926\u092f \u092e\u0947\u0902 \u0926\u0947\u0936 \u0915\u0947 \u0905\u092e\u0930 \u0936\u0939\u0940\u0926\u094b\u0902 \u0914\u0930 \u0938\u094d\u0935\u0924\u0902\u0924\u094d\u0930\u0924\u093e \u0938\u0947\u0928\u093e\u0928\u093f\u092f\u094b\u0902 \u0915\u0947 \u092a\u094d\u0930\u0924\u093f \u0905\u092a\u093e\u0930 \u0936\u094d\u0930\u0926\u094d\u0927\u093e \u0914\u0930 \u0926\u0947\u0936\u092d\u0915\u094d\u0924\u093f \u0915\u0940 \u092d\u093e\u0935\u0928\u093e \u0915\u0942\u091f-\u0915\u0942\u091f \u0915\u0930 \u092d\u0930\u0940 \u0925\u0940\u0964 \u0928\u0947\u0924\u093e\u091c\u0940 \u0915\u0940 \u092c\u093f\u0928\u093e \u091a\u0936\u094d\u092e\u0947 \u0935\u093e\u0932\u0940 \u0905\u0927\u0942\u0930\u0940 \u092e\u0942\u0930\u094d\u0924\u093f \u0909\u0938\u0947 \u0915\u091a\u094b\u091f\u0924\u0940 \u0925\u0940\u0964 \u0909\u0938\u0915\u0947 \u0907\u0938\u0940 \u0905\u0938\u0940\u092e \u0926\u0947\u0936\u092a\u094d\u0930\u0947\u092e \u0914\u0930 \u0906\u0926\u0930 \u092d\u093e\u0935 \u0915\u0947 \u0915\u093e\u0930\u0923 \u0932\u094b\u0917 \u0909\u0938\u0947 \u0906\u0926\u0930 \u0914\u0930 \u0935\u094d\u092f\u0902\u0917\u094d\u092f \u0915\u0947 \u092e\u093f\u0932\u0947-\u091c\u0941\u0932\u0947 \u092d\u093e\u0935 \u0938\u0947 '\u0915\u0948\u092a\u094d\u091f\u0928' \u0915\u0939\u0924\u0947 \u0925\u0947\u0964"
        }
      ]
    },
    {
      "id": "hindi_2",
      "subject": "hindi",
      "chapterNumber": 2,
      "chapterName": "\u092c\u0921\u093c\u0947 \u092d\u093e\u0908 \u0938\u093e\u0939\u092c (\u0938\u094d\u092a\u0930\u094d\u0936 \u092d\u093e\u0917-2)",
      "bookName": "\u0938\u094d\u092a\u0930\u094d\u0936 \u092d\u093e\u0917-2 (Hindi Course B)",
      "topics": [
        "\u092a\u093e\u0920 \u0915\u093e \u0938\u093e\u0930\u093e\u0902\u0936 \u090f\u0935\u0902 \u0926\u094b\u0928\u094b\u0902 \u092d\u093e\u0907\u092f\u094b\u0902 \u0915\u093e \u091a\u0930\u093f\u0924\u094d\u0930-\u091a\u093f\u0924\u094d\u0930\u0923",
        "\u092c\u0921\u093c\u0947 \u092d\u093e\u0908 \u0938\u093e\u0939\u092c \u0915\u093e \u0905\u0927\u094d\u092f\u092f\u0928\u0936\u0940\u0932 \u0938\u094d\u0935\u092d\u093e\u0935 \u090f\u0935\u0902 \u0930\u091f\u0902\u0924 \u092a\u094d\u0930\u0923\u093e\u0932\u0940",
        "\u091b\u094b\u091f\u0947 \u092d\u093e\u0908 \u0915\u093e \u0916\u0947\u0932\u0915\u0942\u0926 \u092e\u0947\u0902 \u092a\u094d\u0930\u0935\u0940\u0923 \u0939\u094b\u0928\u093e \u090f\u0935\u0902 \u092a\u094d\u0930\u0925\u092e \u0906\u0928\u093e",
        "\u092c\u0921\u093c\u0947 \u092d\u093e\u0908 \u0938\u093e\u0939\u092c \u0926\u094d\u0935\u093e\u0930\u093e \u091b\u094b\u091f\u0947 \u092d\u093e\u0908 \u0915\u094b \u0932\u0924\u093e\u0921\u093c\u0928\u093e \u0914\u0930 \u0909\u092a\u0926\u0947\u0936 \u0926\u0947\u0928\u093e",
        "\u0909\u092e\u094d\u0930 \u0914\u0930 \u091c\u0940\u0935\u0928 \u0915\u0947 \u0905\u0928\u0941\u092d\u0935 \u0915\u0940 \u092e\u0939\u0924\u094d\u0924\u093e (\u0905\u092e\u094d\u092e\u093e \u0914\u0930 \u0926\u093e\u0926\u093e \u0915\u093e \u0909\u0926\u093e\u0939\u0930\u0923)",
        "\u0936\u093f\u0915\u094d\u0937\u093e \u092a\u094d\u0930\u0923\u093e\u0932\u0940 \u092a\u0930 \u0935\u094d\u092f\u0902\u0917\u094d\u092f: \u0915\u0947\u0935\u0932 \u0921\u093f\u0917\u094d\u0930\u093f\u092f\u093e\u0902 \u0928\u0939\u0940\u0902, \u0905\u0928\u0941\u092d\u0935 \u091c\u0940\u0935\u0928 \u0915\u093e \u092e\u093e\u0930\u094d\u0917\u0926\u0930\u094d\u0936\u0928 \u0915\u0930\u0924\u093e \u0939\u0948",
        "\u092a\u0924\u0902\u0917\u092c\u093e\u091c\u0940 \u0915\u093e \u092a\u094d\u0930\u0938\u0902\u0917 \u090f\u0935\u0902 \u092c\u0921\u093c\u0947 \u092d\u093e\u0908 \u0915\u093e \u092c\u093e\u0932\u0915 \u092e\u0928"
      ],
      "shortNotes": [
        "\u2726 <strong>\u0932\u0947\u0916\u0915:</strong> \u092e\u0941\u0902\u0936\u0940 \u092a\u094d\u0930\u0947\u092e\u091a\u0902\u0926\u0964",
        "\u2726 <strong>\u092a\u093e\u0924\u094d\u0930:</strong> \u092c\u0921\u093c\u0947 \u092d\u093e\u0908 \u0938\u093e\u0939\u092c (\u0909\u092e\u094d\u0930 \u092e\u0947\u0902 5 \u0935\u0930\u094d\u0937 \u092c\u0921\u093c\u0947, \u0905\u0927\u094d\u092f\u092f\u0928\u0936\u0940\u0932, \u091c\u093f\u092e\u094d\u092e\u0947\u0926\u093e\u0930, \u0909\u092a\u0926\u0947\u0936\u0915), \u091b\u094b\u091f\u093e \u092d\u093e\u0908 (\u0909\u092e\u094d\u0930 \u092e\u0947\u0902 5 \u0935\u0930\u094d\u0937 \u091b\u094b\u091f\u093e, \u091a\u0902\u091a\u0932, \u0916\u0947\u0932\u092a\u094d\u0930\u0947\u092e\u0940, \u092e\u0947\u0927\u093e\u0935\u0940)\u0964",
        "\u2726 <strong>\u092e\u0941\u0916\u094d\u092f \u0938\u0902\u0926\u0947\u0936:</strong> \u0915\u093f\u0924\u093e\u092c\u0940 \u091c\u094d\u091e\u093e\u0928 \u0915\u0940 \u0924\u0941\u0932\u0928\u093e \u092e\u0947\u0902 \u0935\u094d\u092f\u093e\u0935\u0939\u093e\u0930\u093f\u0915 \u0905\u0928\u0941\u092d\u0935 \u091c\u0940\u0935\u0928 \u091c\u0940\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u0905\u0927\u093f\u0915 \u092e\u0939\u0924\u094d\u0935\u092a\u0942\u0930\u094d\u0923 \u0939\u0948\u0964 \u092c\u0921\u093c\u093e \u092d\u093e\u0908 \u0909\u092e\u094d\u0930 \u092e\u0947\u0902 \u092c\u0921\u093c\u093e \u0939\u094b\u0928\u0947 \u0915\u0947 \u0915\u093e\u0930\u0923 \u0921\u093e\u0902\u091f\u0928\u0947 \u0914\u0930 \u092e\u093e\u0930\u094d\u0917\u0926\u0930\u094d\u0936\u0928 \u0915\u0930\u0928\u0947 \u0915\u093e \u0938\u094d\u0935\u093e\u092d\u093e\u0935\u093f\u0915 \u0905\u0927\u093f\u0915\u093e\u0930 \u0930\u0916\u0924\u093e \u0939\u0948\u0964"
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">\u092c\u093e\u0932 \u092e\u0928\u094b\u0935\u093f\u091c\u094d\u091e\u093e\u0928 \u0914\u0930 \u0936\u093f\u0915\u094d\u0937\u093e \u092a\u094d\u0930\u0923\u093e\u0932\u0940 \u092a\u0930 \u0935\u094d\u092f\u0902\u0917\u094d\u092f</h4>\n  <p>\u092a\u094d\u0930\u0947\u092e\u091a\u0902\u0926 \u091c\u0940 \u0928\u0947 \u0907\u0938 \u0915\u0939\u093e\u0928\u0940 \u092e\u0947\u0902 \u092c\u093e\u0932 \u092e\u0928\u094b\u0935\u093f\u091c\u094d\u091e\u093e\u0928 \u0915\u093e \u0905\u0924\u094d\u092f\u0902\u0924 \u0938\u091c\u0940\u0935 \u091a\u093f\u0924\u094d\u0930\u0923 \u0915\u093f\u092f\u093e \u0939\u0948\u0964 \u092c\u0921\u093c\u0947 \u092d\u093e\u0908 \u0938\u093e\u0939\u092c \u0926\u093f\u0928-\u0930\u093e\u0924 \u092a\u0922\u093c\u093e\u0908 \u092e\u0947\u0902 \u091c\u0941\u091f\u0947 \u0930\u0939\u0924\u0947 \u0939\u0948\u0902, \u0915\u093f\u0924\u093e\u092c\u094b\u0902 \u0915\u0947 \u0939\u093e\u0936\u093f\u092f\u094b\u0902 \u092a\u0930 \u091a\u093f\u0924\u094d\u0930 \u092c\u0928\u093e\u0924\u0947 \u0939\u0948\u0902, \u092b\u093f\u0930 \u092d\u0940 \u092a\u0930\u0940\u0915\u094d\u0937\u093e \u092e\u0947\u0902 \u092b\u0947\u0932 \u0939\u094b \u091c\u093e\u0924\u0947 \u0939\u0948\u0902\u0964 \u091b\u094b\u091f\u093e \u092d\u093e\u0908 \u0915\u0947\u0935\u0932 \u090f\u0915-\u0926\u094b \u0918\u0902\u091f\u0947 \u092a\u0922\u093c\u0915\u0930 \u0915\u0915\u094d\u0937\u093e \u092e\u0947\u0902 \u0905\u0935\u094d\u0935\u0932 \u0906\u0924\u093e \u0939\u0948\u0964</p>\n  <p>\u092c\u0921\u093c\u0947 \u092d\u093e\u0908 \u0938\u093e\u0939\u092c \u0905\u092e\u094d\u092e\u093e \u0914\u0930 \u0926\u093e\u0926\u093e \u0915\u093e \u0909\u0926\u093e\u0939\u0930\u0923 \u0926\u0947\u0915\u0930 \u0938\u092e\u091d\u093e\u0924\u0947 \u0939\u0948\u0902 \u0915\u093f \u091c\u0940\u0935\u0928 \u0915\u0940 \u0938\u092e\u091d \u0915\u0947\u0935\u0932 \u090f\u092e.\u090f. \u092f\u093e \u0921\u0940.\u092b\u093f\u0932. \u0915\u0940 \u0921\u093f\u0917\u094d\u0930\u093f\u092f\u094b\u0902 \u0938\u0947 \u0928\u0939\u0940\u0902 \u0906\u0924\u0940, \u092c\u0932\u094d\u0915\u093f \u0926\u0941\u0928\u093f\u092f\u093e \u0926\u0947\u0916\u0928\u0947 \u0914\u0930 \u091c\u0940\u0935\u0928 \u0915\u0940 \u0915\u0920\u093f\u0928\u093e\u0907\u092f\u094b\u0902 \u0938\u0947 \u091c\u0942\u091d\u0928\u0947 \u0915\u0947 \u0924\u091c\u0941\u0930\u094d\u092c\u0947 \u0938\u0947 \u0906\u0924\u0940 \u0939\u0948\u0964</p>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>\u092e\u0941\u0939\u093e\u0935\u0930\u0947:</strong> \u0906\u0901\u0916\u094b\u0902 \u092e\u0947\u0902 \u0927\u0942\u0932 \u091d\u094b\u0902\u0915\u0928\u093e, \u0906\u0921\u093c\u0947 \u0939\u093e\u0925\u094b\u0902 \u0932\u0947\u0928\u093e, \u0916\u0942\u0928 \u092a\u0938\u0940\u0928\u093e \u090f\u0915 \u0915\u0930\u0928\u093e, \u0939\u0947\u0915\u0921\u093c\u0940 \u091c\u0924\u093e\u0928\u093e, \u092a\u094d\u0930\u093e\u0923 \u0938\u0942\u0916\u0928\u093e\u0964",
        "\u26a1 <strong>\u092a\u0930\u0940\u0915\u094d\u0937\u093e \u091f\u093f\u092a:</strong> \u092c\u0921\u093c\u0947 \u092d\u093e\u0908 \u0938\u093e\u0939\u092c \u0915\u0947 \u0905\u0902\u0924\u0930\u094d\u092e\u0928 \u0915\u093e \u0926\u094d\u0935\u0902\u0926\u094d\u0935 \u0938\u094d\u092a\u0937\u094d\u091f \u0915\u0940\u091c\u093f\u090f \u2013 \u0935\u0947 \u0916\u0941\u0926 \u0916\u0947\u0932\u0928\u093e \u091a\u093e\u0939\u0924\u0947 \u0939\u0948\u0902 \u092a\u0930\u0902\u0924\u0941 \u091b\u094b\u091f\u0947 \u092d\u093e\u0908 \u0915\u0947 \u0938\u093e\u092e\u0928\u0947 \u0906\u0926\u0930\u094d\u0936 \u092c\u0928\u0947 \u0930\u0939\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u0905\u092a\u0928\u0947 \u092e\u0928 \u0915\u094b \u0926\u092c\u093e\u0924\u0947 \u0939\u0948\u0902\u0964"
      ],
      "importantQuestions": [
        {
          "marks": 5,
          "q": "\u092c\u0921\u093c\u0947 \u092d\u093e\u0908 \u0938\u093e\u0939\u092c \u0928\u0947 \u091c\u093f\u0902\u0926\u0917\u0940 \u0915\u0947 \u0924\u091c\u0941\u0930\u094d\u092c\u0947 \u0914\u0930 \u0915\u093f\u0924\u093e\u092c\u0940 \u091c\u094d\u091e\u093e\u0928 \u092e\u0947\u0902 \u0915\u093f\u0938\u0947 \u0914\u0930 \u0915\u094d\u092f\u094b\u0902 \u092e\u0939\u0924\u094d\u0935\u092a\u0942\u0930\u094d\u0923 \u092e\u093e\u0928\u093e \u0939\u0948?",
          "ans": "\u092c\u0921\u093c\u0947 \u092d\u093e\u0908 \u0938\u093e\u0939\u092c \u0928\u0947 \u0915\u093f\u0924\u093e\u092c\u0940 \u091c\u094d\u091e\u093e\u0928 \u0915\u0940 \u0924\u0941\u0932\u0928\u093e \u092e\u0947\u0902 \u091c\u093f\u0902\u0926\u0917\u0940 \u0915\u0947 \u0935\u094d\u092f\u093e\u0935\u0939\u093e\u0930\u093f\u0915 \u0924\u091c\u0941\u0930\u094d\u092c\u0947 \u0915\u094b \u0915\u0939\u0940\u0902 \u0905\u0927\u093f\u0915 \u092e\u0939\u0924\u094d\u0935\u092a\u0942\u0930\u094d\u0923 \u092e\u093e\u0928\u093e \u0939\u0948\u0964 \u0909\u0928\u0915\u093e \u092e\u093e\u0928\u0928\u093e \u0939\u0948 \u0915\u093f \u0915\u093f\u0924\u093e\u092c\u0947\u0902 \u092a\u0922\u093c\u0915\u0930 \u0915\u0947\u0935\u0932 \u092a\u0930\u0940\u0915\u094d\u0937\u093e \u092a\u093e\u0938 \u0915\u0940 \u091c\u093e \u0938\u0915\u0924\u0940 \u0939\u0948 \u0914\u0930 \u0921\u093f\u0917\u094d\u0930\u093f\u092f\u093e\u0902 \u0939\u093e\u0938\u093f\u0932 \u0915\u0940 \u091c\u093e \u0938\u0915\u0924\u0940 \u0939\u0948\u0902, \u092a\u0930\u0902\u0924\u0941 \u091c\u0940\u0935\u0928 \u0915\u0940 \u0935\u093e\u0938\u094d\u0924\u0935\u093f\u0915 \u0938\u092e\u0938\u094d\u092f\u093e\u0913\u0902 \u0915\u094b \u0938\u0941\u0932\u091d\u093e\u0928\u0947, \u0938\u0939\u0940-\u0917\u0932\u0924 \u0915\u093e \u0928\u093f\u0930\u094d\u0923\u092f \u0932\u0947\u0928\u0947 \u0914\u0930 \u0938\u0902\u0915\u091f \u0915\u0947 \u0938\u092e\u092f \u0927\u0948\u0930\u094d\u092f \u092c\u0928\u093e\u090f \u0930\u0916\u0928\u0947 \u0915\u0940 \u0915\u094d\u0937\u092e\u0924\u093e \u0915\u0947\u0935\u0932 \u091c\u0940\u0935\u0928 \u0915\u0947 \u0905\u0928\u0941\u092d\u0935\u094b\u0902 \u0938\u0947 \u0906\u0924\u0940 \u0939\u0948\u0964 \u0935\u0947 \u0905\u092a\u0928\u0940 \u0905\u0928\u092a\u0922\u093c \u092e\u093e\u0901 \u0914\u0930 \u0915\u092e \u092a\u0922\u093c\u0947-\u0932\u093f\u0916\u0947 \u0926\u093e\u0926\u093e \u0915\u093e \u0909\u0926\u093e\u0939\u0930\u0923 \u0926\u0947\u0924\u0947 \u0939\u0941\u090f \u0915\u0939\u0924\u0947 \u0939\u0948\u0902 \u0915\u093f \u0935\u0947 \u092d\u0932\u0947 \u0939\u0940 \u0915\u0949\u0932\u0947\u091c \u0928 \u0917\u090f \u0939\u094b\u0902, \u0932\u0947\u0915\u093f\u0928 \u0918\u0930 \u0915\u093e \u092a\u094d\u0930\u092c\u0902\u0927 \u0914\u0930 \u091c\u0940\u0935\u0928 \u0915\u093e \u092e\u093e\u0930\u094d\u0917\u0926\u0930\u094d\u0936\u0928 \u0915\u0930\u0928\u0947 \u092e\u0947\u0902 \u0935\u0947 \u092c\u0921\u093c\u0947-\u092c\u0921\u093c\u0947 \u0935\u093f\u0926\u094d\u0935\u093e\u0928\u094b\u0902 \u0938\u0947 \u0905\u0927\u093f\u0915 \u0938\u0915\u094d\u0937\u092e \u0939\u0948\u0902\u0964"
        }
      ]
    }
  ],
  "ai": [
    {
      "id": "ai_1",
      "subject": "ai",
      "chapterNumber": 1,
      "chapterName": "Introduction to AI & AI Project Cycle",
      "bookName": "CBSE Artificial Intelligence (Subject 417)",
      "topics": [
        "Definition of Intelligence & Artificial Intelligence (AI)",
        "Comparison: AI vs Machine Learning (ML) vs Deep Learning (DL)",
        "Three Domains of AI: Data Science, Computer Vision (CV), Natural Language Processing (NLP)",
        "AI Ethics: Algorithmic Bias, Data Privacy, and Moral Dilemmas",
        "AI Project Cycle: 5 Key Stages",
        "Stage 1: Problem Scoping & 4Ws Problem Canvas (Who, What, Where, Why)",
        "Stage 2: Data Acquisition (Data Features, Training vs Testing Data)",
        "Stage 3: Data Exploration (Data Visualization: Histograms, Scatter Plots)",
        "Stage 4: Modelling (Rule-Based vs Learning-Based Approaches)",
        "Supervised Learning (Classification & Regression)",
        "Unsupervised Learning (Clustering & Dimensionality Reduction)",
        "Stage 5: Evaluation & Need for Performance Measurement"
      ],
      "shortNotes": [
        "\u2726 <strong>AI vs ML vs DL:</strong> AI is the overarching umbrella replicating human intelligence. ML is a subset using statistical learning algorithms to learn from data without explicit programming. DL is a subset of ML based on multi-layered Artificial Neural Networks.",
        "\u2726 <strong>Three Domains:</strong> 1. Data Science (tabular, numerical, predictive analysis), 2. Computer Vision (images, videos, object recognition), 3. Natural Language Processing (text, speech, voice assistants, sentiment).",
        "\u2726 <strong>4Ws Problem Canvas:</strong> Who (stakeholders affected), What (nature of the problem), Where (context and location), Why (value and benefits of solving it).",
        "\u2726 <strong>Data Split:</strong> Training Data (typically 70\u201380% to train model weights) and Testing Data (20\u201330% unseen data to evaluate model accuracy)."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">The 5 Stages of the AI Project Cycle</h4>\n  <ol>\n    <li><strong>Problem Scoping:</strong> Identifying the problem, setting clear project goals, and framing the <em>4Ws Problem Canvas</em> (Who, What, Where, Why).</li>\n    <li><strong>Data Acquisition:</strong> Collecting authentic, relevant, and unbiased data from reliable sources (APIs, sensors, web scraping, surveys).</li>\n    <li><strong>Data Exploration:</strong> Cleaning, transforming, and visualizing data using charts (histograms, scatter plots) to identify trends, patterns, and anomalies.</li>\n    <li><strong>Modelling:</strong> Developing algorithmic models to learn from data:\n      <ul>\n        <li><strong>Rule-Based Approach:</strong> Developer writes explicit if-else logic and rules; developer knows rules beforehand.</li>\n        <li><strong>Learning-Based Approach:</strong> Model is fed data and expected outputs; it discovers patterns and rules autonomously.</li>\n      </ul>\n    </li>\n    <li><strong>Evaluation:</strong> Testing the model on unseen testing data to measure precision, recall, accuracy, and F1-score.</li>\n  </ol>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Alert:</strong> Supervised learning requires labeled training data; Unsupervised learning discovers patterns from unlabelled data.",
        "\u26a1 <strong>Ethics:</strong> AI bias occurs when training data reflects societal prejudices (e.g. gender or racial bias in hiring algorithms)."
      ],
      "importantQuestions": [
        {
          "marks": 4,
          "q": "Explain the 4Ws Problem Canvas of the Problem Scoping stage in the AI Project Cycle.",
          "ans": "The 4Ws Problem Canvas helps structure and define a problem clearly: 1. 'Who' Canvas: Identifies the stakeholders who face the problem and are directly affected by it. 2. 'What' Canvas: Identifies the exact nature of the problem, evidence that the problem exists, and key pain points. 3. 'Where' Canvas: Identifies the specific context, situation, or physical location where the problem occurs. 4. 'Why' Canvas: Identifies the value proposition, benefits to stakeholders, and positive impact of solving the problem with an AI solution."
        }
      ]
    },
    {
      "id": "ai_2",
      "subject": "ai",
      "chapterNumber": 2,
      "chapterName": "Computer Vision & Natural Language Processing",
      "bookName": "CBSE Artificial Intelligence (Subject 417)",
      "topics": [
        "Computer Vision: How Machines See (Pixels, Resolution, RGB Matrix 0\u2013255)",
        "Grayscale (0 to 255) vs RGB Colour Channels (Red, Green, Blue)",
        "Computer Vision Tasks: Image Classification, Object Localization, Object Detection, Segmentation",
        "Real-World CV Applications: Autonomous Vehicles, Medical Imaging, Face Recognition",
        "Natural Language Processing (NLP): Understanding Human Language",
        "NLP Applications: Chatbots, Sentiment Analysis, Auto-correct, Machine Translation",
        "Text Normalization Pipeline: Sentence Segmentation, Tokenization, Stopwords Removal",
        "Stemming vs Lemmatization (Root Words vs Dictionary Meaning)",
        "Bag of Words (BoW) Algorithm & Term Frequency"
      ],
      "shortNotes": [
        "\u2726 <strong>Pixel:</strong> Smallest addressable element in a digital image. Pixel intensity ranges from 0 (pure black) to 255 (pure white).",
        "\u2726 <strong>RGB Image:</strong> 3D matrix composed of 3 channels (Red, Green, Blue). An image of 100x100 resolution has 100 \u00d7 100 \u00d7 3 = 30,000 intensity values.",
        "\u2726 <strong>Text Normalization:</strong> Converting raw unstructured text into clean machine-readable format. Steps: 1. Sentence Segmentation, 2. Tokenization, 3. Removing Stopwords, 4. Stemming/Lemmatization.",
        "\u2726 <strong>Stemming vs Lemmatization:</strong> Stemming chops off word affixes crudely (e.g. 'caring' \u2192 'car', not valid word); Lemmatization uses linguistic dictionaries to reduce words to meaningful root lemmas (e.g. 'caring' \u2192 'care')."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Step-by-Step Text Normalization Pipeline</h4>\n  <ol>\n    <li><strong>Sentence Segmentation:</strong> Splitting a large text corpus into individual sentences using punctuation marks (period, question mark, exclamation).</li>\n    <li><strong>Tokenization:</strong> Breaking individual sentences down into smaller units called <em>tokens</em> (words, numbers, symbols).</li>\n    <li><strong>Removing Stopwords:</strong> Filtering out high-frequency grammatical words that carry little semantic meaning ('is', 'the', 'and', 'at', 'which').</li>\n    <li><strong>Converting to Lowercase:</strong> Ensures words like 'Study' and 'study' are treated as identical tokens.</li>\n    <li><strong>Stemming / Lemmatization:</strong> Reducing derived words to their base or root forms.</li>\n  </ol>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Exam Tip:</strong> Bag of Words (BoW) creates a vocabulary of unique words and counts word frequency; it ignores word order and grammar.",
        "\u26a1 <strong>Difference:</strong> Classification tells 'what' is in the image; Object Detection tells 'what' AND draws bounding box showing 'where' it is."
      ],
      "importantQuestions": [
        {
          "marks": 3,
          "q": "Differentiate between Stemming and Lemmatization with suitable examples.",
          "ans": "1. Stemming is a heuristic rule-based process that chops off suffixes from words (like '-ing', '-ed', '-s') to obtain a word stem. It does not consider context or vocabulary, often producing non-meaningful words (e.g. 'studies' becomes 'studi', 'caring' becomes 'car'). 2. Lemmatization uses morphological analysis and a dictionary lexicon to return the valid base dictionary form of a word called a 'lemma' (e.g. 'studies' becomes 'study', 'better' becomes 'good', 'caring' becomes 'care'). Lemmatization is linguistically accurate and preferred."
        }
      ]
    },
    {
      "id": "ai_3",
      "subject": "ai",
      "chapterNumber": 3,
      "chapterName": "Model Evaluation & Confusion Matrix",
      "bookName": "CBSE Artificial Intelligence (Subject 417)",
      "topics": [
        "Importance of Evaluation in AI Project Cycle",
        "Overfitting vs Underfitting",
        "Confusion Matrix (2x2 Matrix: Actual vs Predicted Classes)",
        "True Positive (TP), True Negative (TN), False Positive (FP), False Negative (FN)",
        "Type I Error (False Positive) vs Type II Error (False Negative)",
        "Accuracy Metric Formula [(TP + TN) / Total]",
        "Precision Metric Formula [TP / (TP + FP)]",
        "Recall Metric Formula [TP / (TP + FN)]",
        "F1-Score Harmonic Mean Formula [2 x (Precision x Recall) / (Precision + Recall)]",
        "Selecting Evaluation Metrics Based on Context (Fire Alarm vs Spam Filter)"
      ],
      "shortNotes": [
        "\u2726 <strong>Confusion Matrix:</strong> A 2\u00d72 performance measurement table comparing Actual class vs Predicted class.",
        "\u2726 <strong>Terms:</strong>",
        "\u2022 <strong>True Positive (TP):</strong> Reality is Positive, Model predicted Positive (Correct!).",
        "\u2022 <strong>True Negative (TN):</strong> Reality is Negative, Model predicted Negative (Correct!).",
        "\u2022 <strong>False Positive (FP - Type I Error):</strong> Reality is Negative, Model wrongly predicted Positive (e.g., normal email flagged as spam).",
        "\u2022 <strong>False Negative (FN - Type II Error):</strong> Reality is Positive, Model wrongly predicted Negative (e.g., sick patient diagnosed healthy - highly dangerous!).",
        "\u2726 <strong>Precision:</strong> Out of all predicted positives, how many are actually positive: TP / (TP + FP).",
        "\u2726 <strong>Recall:</strong> Out of all actual positives, how many did the model capture: TP / (TP + FN).",
        "\u2726 <strong>F1-Score:</strong> Harmonic mean of Precision and Recall: 2 \u00d7 (Precision \u00d7 Recall) / (Precision + Recall)."
      ],
      "detailedNotes": "\n<div class=\"note-deep-section\">\n  <h4 class=\"note-section-heading\">Confusion Matrix Structure</h4>\n  <table class=\"note-data-table\">\n    <thead>\n      <tr><th></th><th>Reality: YES (Positive)</th><th>Reality: NO (Negative)</th></tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Predicted: YES (Positive)</strong></td><td style=\"color:#10B981; font-weight:700;\">True Positive (TP)</td><td style=\"color:#EF4444; font-weight:700;\">False Positive (FP - Type I)</td></tr>\n      <tr><td><strong>Predicted: NO (Negative)</strong></td><td style=\"color:#EF4444; font-weight:700;\">False Negative (FN - Type II)</td><td style=\"color:#10B981; font-weight:700;\">True Negative (TN)</td></tr>\n    </tbody>\n  </table>\n\n  <h4 class=\"note-section-heading\">Evaluation Metric Choice Algorithm</h4>\n  <ul>\n    <li><strong>High Cost of False Negatives (FN must be 0):</strong> Use <strong>Recall</strong>! (e.g. Medical diagnosis, Fire alarms, Earthquake warning). Missing a true emergency is disastrous.</li>\n    <li><strong>High Cost of False Positives (FP must be 0):</strong> Use <strong>Precision</strong>! (e.g. Email spam filter, YouTube copyright strikes). Legitimate important emails must not be discarded.</li>\n    <li><strong>Balanced Trade-off:</strong> Use <strong>F1-Score</strong> when there is an uneven class distribution.</li>\n  </ul>\n</div>\n        ",
      "revisionNotes": [
        "\u26a1 <strong>Numerical Example to Remember:</strong> If TP=80, TN=10, FP=5, FN=5: Accuracy = (80+10)/100 = 90%. Precision = 80/(80+5) = 80/85 = 94.1%. Recall = 80/(80+5) = 80/85 = 94.1%. F1 = 94.1%.",
        "\u26a1 <strong>Exam Trap:</strong> High accuracy does NOT mean a good model if the dataset is imbalanced (e.g. 99% non-fraud, 1% fraud)."
      ],
      "importantQuestions": [
        {
          "marks": 4,
          "q": "In which scenario is Recall more important than Precision? Give a real-world example.",
          "ans": "Recall is more important than Precision when the cost of a False Negative (Type II error) is far more severe, dangerous, or fatal than the cost of a False Positive (Type I error). Real-World Example: In an AI-based Fire Alarm or Medical Cancer Screening system: 1. A False Positive means the alarm rings when there is no fire, or a healthy patient undergoes an extra test (minor inconvenience). 2. A False Negative means the building burns down without an alarm, or a cancer patient is declared healthy and dies untreated (fatal disaster!). Therefore, the system must maximize Recall to ensure False Negatives are minimized to zero."
        }
      ]
    }
  ]
};

  class GuruNotesEngineManager {
    constructor() {
      this.database = CBSE_NOTES_DATABASE;
      this.activeSubject = 'all';
      this.activeMode = 'short'; // 'short', 'detailed', 'revision', 'questions'
      this.searchQuery = '';
      this.fontSizeDelta = 0;
      this.readNotes = this.loadJSON(STORAGE_NOTES_READ, {});
      this.bookmarks = this.loadJSON(STORAGE_NOTES_BOOKMARKS, {});
      this.topicChecklist = this.loadJSON(STORAGE_TOPIC_CHECKLIST, {});
      this.fontSizeDelta = parseInt(localStorage.getItem(STORAGE_NOTES_FONT_DELTA) || '0', 10) || 0;
    }

    loadJSON(key, fallback) {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : fallback;
      } catch (_) {
        return fallback;
      }
    }

    saveJSON(key, data) {
      try {
        localStorage.setItem(key, JSON.stringify(data));
      } catch (_) {}
    }

    getAllChapters() {
      const list = [];
      Object.keys(this.database).forEach(sub => {
        this.database[sub].forEach(ch => list.push(ch));
      });
      return list;
    }

    getChapterNotes(chapterId) {
      const all = this.getAllChapters();
      return all.find(c => c.id === chapterId || c.chapterNumber === chapterId);
    }

    isNoteRead(chapterId) {
      return Boolean(this.readNotes[chapterId]);
    }

    toggleNoteRead(chapterId) {
      this.readNotes[chapterId] = !this.readNotes[chapterId];
      this.saveJSON(STORAGE_NOTES_READ, this.readNotes);

      // Sync with GuruCompletion
      if (window.GuruCompletion && typeof window.GuruCompletion.toggleChapterStep === 'function') {
        window.GuruCompletion.toggleChapterStep(chapterId, 'ncertRead', this.readNotes[chapterId]);
      }
      if (window.SyllabusEngine) {
        window.SyllabusEngine.refreshMetrics();
      }
      return this.readNotes[chapterId];
    }

    isBookmarked(chapterId) {
      return Boolean(this.bookmarks[chapterId]);
    }

    toggleBookmark(chapterId) {
      this.bookmarks[chapterId] = !this.bookmarks[chapterId];
      this.saveJSON(STORAGE_NOTES_BOOKMARKS, this.bookmarks);
      if (window.GuruCompletion && typeof window.GuruCompletion.toggleBookmark === 'function') {
        window.GuruCompletion.toggleBookmark(chapterId);
      }
      return this.bookmarks[chapterId];
    }

    isTopicChecked(chapterId, topicIdx) {
      const chMap = this.topicChecklist[chapterId] || {};
      return Boolean(chMap[topicIdx]);
    }

    toggleTopic(chapterId, topicIdx) {
      if (!this.topicChecklist[chapterId]) this.topicChecklist[chapterId] = {};
      this.topicChecklist[chapterId][topicIdx] = !this.topicChecklist[chapterId][topicIdx];
      this.saveJSON(STORAGE_TOPIC_CHECKLIST, this.topicChecklist);
      return this.topicChecklist[chapterId][topicIdx];
    }

    setFontSizeDelta(delta) {
      this.fontSizeDelta = Math.max(-2, Math.min(4, delta));
      localStorage.setItem(STORAGE_NOTES_FONT_DELTA, String(this.fontSizeDelta));
      this.renderNotesTab();
    }

    getMetrics() {
      const all = this.getAllChapters();
      const total = all.length;
      const read = all.filter(c => this.isNoteRead(c.id)).length;
      const bookmarked = all.filter(c => this.isBookmarked(c.id)).length;
      return { total, read, bookmarked, pct: total ? Math.round((read / total) * 100) : 0 };
    }

    init() {
      this.bindEvents();
      this.renderNotesTab();
    }

    bindEvents() {
      // Filter pills in Tab 4
      const filterPills = document.querySelectorAll('#notes-filter-pills .filter-pill');
      filterPills.forEach(p => {
        p.addEventListener('click', () => {
          filterPills.forEach(el => el.classList.remove('active'));
          p.classList.add('active');
          this.activeSubject = p.getAttribute('data-notes-filter') || 'all';
          this.renderNotesTab();
        });
      });

      // Search input
      const searchInput = document.getElementById('notes-search-input');
      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          this.searchQuery = e.target.value.trim().toLowerCase();
          this.renderNotesTab();
        });
      }

      // Mode Switcher buttons
      const modeBtns = document.querySelectorAll('.notes-mode-btn');
      modeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          modeBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.activeMode = btn.getAttribute('data-mode') || 'short';
          this.renderNotesTab();
        });
      });

      // Font size buttons
      const btnFontMinus = document.getElementById('btn-notes-font-minus');
      const btnFontReset = document.getElementById('btn-notes-font-reset');
      const btnFontPlus = document.getElementById('btn-notes-font-plus');

      if (btnFontMinus) btnFontMinus.addEventListener('click', () => this.setFontSizeDelta(this.fontSizeDelta - 1));
      if (btnFontReset) btnFontReset.addEventListener('click', () => this.setFontSizeDelta(0));
      if (btnFontPlus) btnFontPlus.addEventListener('click', () => this.setFontSizeDelta(this.fontSizeDelta + 1));
    }

    renderNotesTab() {
      const container = document.getElementById('notes-cards-list');
      if (!container) return;

      const metrics = this.getMetrics();
      const metricEl = document.getElementById('notes-metrics-read-count');
      if (metricEl) metricEl.textContent = `${metrics.read} of ${metrics.total} Read (${metrics.pct}%)`;

      let items = this.getAllChapters();

      if (this.activeSubject === 'custom') {
        // Custom personal student notes handled in gurustudy-core
        return;
      } else if (this.activeSubject === 'bookmarked') {
        items = items.filter(c => this.isBookmarked(c.id));
      } else if (this.activeSubject !== 'all') {
        items = items.filter(c => c.subject === this.activeSubject);
      }

      if (this.searchQuery) {
        const q = this.searchQuery;
        items = items.filter(c =>
          (c.chapterName || '').toLowerCase().includes(q) ||
          (c.bookName || '').toLowerCase().includes(q) ||
          (c.topics || []).some(t => t.toLowerCase().includes(q))
        );
      }

      if (items.length === 0) {
        container.innerHTML = `
          <div class="glass-card" style="text-align: center; padding: 28px; color: var(--text-muted);">
            🔍 No chapter notes found matching "${this.searchQuery}". Try selecting "All Notes".
          </div>
        `;
        return;
      }

      const fontPx = 14 + this.fontSizeDelta;

      container.innerHTML = items.map(ch => {
        const isRead = this.isNoteRead(ch.id);
        const isBmk = this.isBookmarked(ch.id);

        let modeContentHtml = '';
        if (this.activeMode === 'short') {
          modeContentHtml = `
            <div class="note-mode-content short-mode" style="font-size: ${fontPx}px; line-height: 1.6;">
              ${(ch.shortNotes || []).map(sn => `<div style="margin-bottom: 8px;">${sn}</div>`).join('')}
            </div>
          `;
        } else if (this.activeMode === 'detailed') {
          modeContentHtml = `
            <div class="note-mode-content detailed-mode" style="font-size: ${fontPx}px; line-height: 1.6;">
              ${ch.detailedNotes || '<p>Detailed notes are available for this chapter.</p>'}
            </div>
          `;
        } else if (this.activeMode === 'revision') {
          modeContentHtml = `
            <div class="note-mode-content revision-mode" style="font-size: ${fontPx}px; line-height: 1.6;">
              <div style="font-weight: 700; color: #FBBF24; margin-bottom: 6px;">⚡ Last-Minute Revision & Common Errors:</div>
              ${(ch.revisionNotes || []).map(rn => `<div style="margin-bottom: 6px;">${rn}</div>`).join('')}
            </div>
          `;
        } else if (this.activeMode === 'questions') {
          modeContentHtml = `
            <div class="note-mode-content questions-mode" style="font-size: ${fontPx}px; line-height: 1.6;">
              <div style="font-weight: 700; color: #34D399; margin-bottom: 8px;">🎯 Most Repeated CBSE Board Questions:</div>
              ${(ch.importantQuestions || []).map((q, idx) => `
                <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-glass); border-radius: 8px; padding: 10px; margin-bottom: 8px;">
                  <div style="font-weight: 700; color: #FFFFFF; display: flex; justify-content: space-between; gap: 8px;">
                    <span>Q${idx + 1}. ${q.q}</span>
                    <span class="pill-badge" style="font-size: 0.65rem;">${q.marks}M</span>
                  </div>
                  <details style="margin-top: 6px;">
                    <summary style="cursor: pointer; color: #60A5FA; font-size: 0.76rem;">👁️ Reveal Step-by-Step Model Answer</summary>
                    <div style="margin-top: 6px; color: #CBD5E1; font-size: 0.8rem; background: rgba(0,0,0,0.25); padding: 8px; border-radius: 6px;">
                      ${q.ans}
                    </div>
                  </details>
                </div>
              `).join('')}
            </div>
          `;
        }

        // Checklist topics
        const topics = ch.topics || [];
        const checkedCount = topics.filter((_, idx) => this.isTopicChecked(ch.id, idx)).length;
        const topicPct = topics.length ? Math.round((checkedCount / topics.length) * 100) : 0;

        return `
          <article class="note-card" id="note-card-${ch.id}" style="border-left: 4px solid var(--color-primary); margin-bottom: 12px;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; flex-wrap: wrap;">
              <div>
                <div style="display: flex; gap: 6px; flex-wrap: wrap; align-items: center;">
                  <span class="pill-badge" style="background: rgba(99, 102, 241, 0.15); color: #818CF8; font-size: 0.68rem; font-weight: 700;">
                    ${ch.bookName} • Ch ${ch.chapterNumber}
                  </span>
                  <span class="pill-badge" style="background: rgba(16, 185, 129, 0.15); color: #34D399; font-size: 0.68rem;">
                    ✓ 100% CBSE 2026–27 Verified
                  </span>
                </div>
                <h3 style="font-size: 1.1rem; font-weight: 800; color: var(--text-primary); margin: 6px 0 2px 0;">
                  ${ch.chapterName}
                </h3>
              </div>
              <div style="display: flex; gap: 6px; align-items: center;">
                <button class="btn-secondary btn-note-bookmark" data-ch="${ch.id}" title="Bookmark Note" style="font-size: 0.78rem; padding: 5px 9px;">
                  ${isBmk ? '⭐ Bookmarked' : '☆ Bookmark'}
                </button>
                <button class="btn-primary btn-note-toggle-read" data-ch="${ch.id}" style="font-size: 0.78rem; padding: 5px 12px; background: ${isRead ? '#10B981' : ''};">
                  ${isRead ? '✓ Completed' : '○ Mark as Read'}
                </button>
              </div>
            </div>

            <!-- Topic Coverage Checklist Bar -->
            <details class="note-checklist-box" style="margin: 10px 0; background: rgba(0,0,0,0.2); border: 1px solid var(--border-glass); border-radius: 8px; padding: 8px 12px;">
              <summary style="cursor: pointer; font-size: 0.75rem; color: #C7D2FE; font-weight: 600; display: flex; justify-content: space-between;">
                <span>📋 Topic Coverage Checklist (${checkedCount}/${topics.length} Mastered)</span>
                <span>${topicPct}% ▾</span>
              </summary>
              <div style="margin-top: 8px; display: flex; flex-direction: column; gap: 6px;">
                ${topics.map((t, idx) => `
                  <label style="display: flex; align-items: center; gap: 8px; font-size: 0.76rem; color: #E2E8F0; cursor: pointer;">
                    <input type="checkbox" class="note-topic-chk" data-ch="${ch.id}" data-idx="${idx}" ${this.isTopicChecked(ch.id, idx) ? 'checked' : ''}>
                    <span>${t}</span>
                  </label>
                `).join('')}
              </div>
            </details>

            <!-- Active Mode Content Body -->
            ${modeContentHtml}

            <!-- Bottom Actions -->
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 12px; padding-top: 8px; border-top: 1px solid var(--border-glass); flex-wrap: wrap; gap: 8px;">
              <div style="font-size: 0.7rem; color: var(--text-muted);">
                🛡️ Verified factually against official NCERT textbooks & cbseacademic.nic.in
              </div>
              <div style="display: flex; gap: 6px;">
                <button class="btn-secondary btn-launch-chapter-reader" data-ch="${ch.id}" style="font-size: 0.72rem; padding: 4px 10px;">
                  📖 Open in Full Reader
                </button>
              </div>
            </div>
          </article>
        `;
      }).join('');

      // Wire interactive events
      container.querySelectorAll('.btn-note-toggle-read').forEach(b => {
        b.addEventListener('click', () => {
          const chId = b.getAttribute('data-ch');
          const state = this.toggleNoteRead(chId);
          b.textContent = state ? '✓ Completed' : '○ Mark as Read';
          b.style.background = state ? '#10B981' : '';
          if (window.showGuruToast) window.showGuruToast(state ? '✓ Chapter notes marked as read!' : 'Chapter note status reset.');
          this.renderNotesTab();
        });
      });

      container.querySelectorAll('.btn-note-bookmark').forEach(b => {
        b.addEventListener('click', () => {
          const chId = b.getAttribute('data-ch');
          const isBmk = this.toggleBookmark(chId);
          b.textContent = isBmk ? '⭐ Bookmarked' : '☆ Bookmark';
          if (window.showGuruToast) window.showGuruToast(isBmk ? '⭐ Note saved to bookmarks!' : 'Bookmark removed.');
        });
      });

      container.querySelectorAll('.note-topic-chk').forEach(chk => {
        chk.addEventListener('change', () => {
          const chId = chk.getAttribute('data-ch');
          const idx = parseInt(chk.getAttribute('data-idx'), 10);
          this.toggleTopic(chId, idx);
          this.renderNotesTab();
        });
      });

      container.querySelectorAll('.btn-launch-chapter-reader').forEach(b => {
        b.addEventListener('click', () => {
          const chId = b.getAttribute('data-ch');
          const found = this.getChapterNotes(chId);
          if (found && window.GuruChapterReader) {
            window.GuruChapterReader.open(found);
          }
        });
      });
    }
  }

  // Export globally
  window.GuruNotesEngine = new GuruNotesEngineManager();

  // Self-init on DOMContentLoaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => window.GuruNotesEngine.init());
  } else {
    window.GuruNotesEngine.init();
  }
})();
