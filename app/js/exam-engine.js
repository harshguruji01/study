/**
 * GuruStudy - Complete CBSE Class 10 Examination & Revision Engine
 * Script: `exam-engine.js`
 * URL: https://gurustudy.webguruji.online/app/
 * Developer: HarshGuruJi (contact@webguruji.online)
 * Academic Session: CBSE Class 10 (2026–2027)
 *
 * Implements Prompt 8:
 * 1. CHAPTER-WISE TESTS:
 *    - MCQs (Multiple Choice Questions)
 *    - VSA (Very Short Answer, 1-2 marks)
 *    - SA (Short Answer, 3 marks)
 *    - LA (Long Answer, 4-5 marks)
 *    - Case-based Questions (Passage + multi-part questions, 4 marks)
 *    - Competency-based Questions (Real-world critical thinking & analysis)
 *    - Application-based Questions (Practical experiments & contextual math)
 *
 * 2. SUBJECT-WISE TESTS:
 *    - Mathematics (Standard & Basic)
 *    - Science (Physics, Chemistry, Biology)
 *    - Social Science (History, Geography, Political Science, Economics)
 *    - English (Language and Literature)
 *    - Hindi (Course A & Course B)
 *    - Artificial Intelligence (Subject Code 417)
 *
 * 3. FULL MOCK EXAMINATION:
 *    - Configurable Timer (180 min Full Board, 90 min Term, 45 min Sprint, 15 min Quick)
 *    - Real-time Question Navigation Palette (Answered, Unanswered, Marked for Review)
 *    - "Mark for Review" toggle per question
 *    - Save & Resume (Local persistence via `gurustudy_active_exam_state_v1`)
 *    - Automatic submission at timeout
 *    - Result generation with CBSE Grades (A1 to E), section-wise breakdown, and analytics
 *    - Step-by-step marking scheme solutions & explanations
 *
 * 4. 7-PILLAR REVISION SYSTEM:
 *    - Daily Revision (15-min flashcards & key checks)
 *    - Weekly Revision (Sunday revision queue)
 *    - Chapter Revision (High-yield summary cards)
 *    - Weak-topic Revision (Targeted remedial drills)
 *    - Formula Revision (Interactive Maths & Science deck with copy & voice TTS)
 *    - Important Definitions (Searchable glossary of laws, economic & literary terms)
 *    - Last-minute Revision (Rapid cheat sheets, reactions, ray diagrams, map items)
 *
 * 5. INTELLIGENT WEAKNESS DETECTION:
 *    - Scans test results (< 70% threshold)
 *    - Identifies struggling chapters/topics
 *    - Direct link to Chapter Notes (`cbse-notes-engine.js`)
 *    - Direct link to Teacher Video Lectures (`chapter_teachers_db.js`)
 *    - Generates targeted Remedial Retest to clear weakness
 */

(function () {
  'use strict';

  // Local Storage Keys
  const STORAGE_ACTIVE_EXAM = 'gurustudy_active_exam_state_v1';
  const STORAGE_QUIZ_RESULTS = 'gurustudy_quiz_results_v1';
  const STORAGE_WEAK_TOPICS = 'gurustudy_weak_topics_v1';
  const STORAGE_FORMULA_BOOKMARKS = 'gurustudy_formula_bookmarks_v1';
  const STORAGE_SAVED_DEFINITIONS = 'gurustudy_saved_definitions_v1';

  /* =========================================================================
     1. COMPREHENSIVE CBSE QUESTION BANK (ALL 6 SUBJECTS & 7 QUESTION TYPES)
     Aligned with CBSE SQP 2026-27 & NCERT Exemplar
     ========================================================================= */

  const CBSE_EXAM_BANK = {
    // -----------------------------------------------------------------------
    // MATHEMATICS (CODE 041 - STANDARD & BASIC)
    // -----------------------------------------------------------------------
    maths: [
      {
        id: "m_rn_mcq1",
        subject: "Mathematics",
        subjectId: "maths",
        chapter: "Real Numbers",
        chapterId: "maths_1",
        topic: "Fundamental Theorem of Arithmetic",
        type: "mcq",
        marks: 1,
        section: "Section A (MCQs)",
        question: "If two positive integers a and b are expressed as a = x³y² and b = xy³, where x and y are prime numbers, then HCF(a, b) is:",
        options: ["xy", "xy²", "x³y³", "x²y²"],
        correctIndex: 1,
        markingScheme: [
          "1 Mark: Identifying lowest powers of common prime factors: power of x is 1, power of y is 2 → HCF = xy²"
        ],
        explanation: "By Fundamental Theorem of Arithmetic, HCF is the product of the smallest power of each common prime factor involved in the numbers. Common factor x has min power 1; y has min power 2. Hence HCF(a, b) = xy².",
        reference: "CBSE Standard Sample Question Paper 2026–27"
      },
      {
        id: "m_rn_vsa1",
        subject: "Mathematics",
        subjectId: "maths",
        chapter: "Real Numbers",
        chapterId: "maths_1",
        topic: "HCF-LCM Verification",
        type: "vsa",
        marks: 2,
        section: "Section B (VSA 2M)",
        question: "Given that HCF(306, 657) = 9, find LCM(306, 657). State the theorem used.",
        options: null,
        correctIndex: -1,
        modelAnswer: "For any two positive integers a and b:\nHCF(a, b) × LCM(a, b) = a × b\nGiven: a = 306, b = 657, HCF = 9\n9 × LCM(306, 657) = 306 × 657\nLCM(306, 657) = (306 × 657) / 9 = 34 × 657 = 22,338.\nTheorem used: Relationship between HCF and LCM of two positive integers.",
        markingScheme: [
          "1 Mark: Writing HCF × LCM = a × b and substituting values 9 × LCM = 306 × 657",
          "1 Mark: Correct arithmetic calculation yielding LCM = 22,338"
        ],
        explanation: "Product of HCF and LCM of any two positive integers equals the product of the two numbers. Note: this holds strictly for two numbers, not for three.",
        reference: "NCERT Chapter 1, Exercise 1.1 Q4"
      },
      {
        id: "m_rn_sa1",
        subject: "Mathematics",
        subjectId: "maths",
        chapter: "Real Numbers",
        chapterId: "maths_1",
        topic: "Proof of Irrationality",
        type: "sa",
        marks: 3,
        section: "Section C (SA 3M)",
        question: "Prove that √5 is an irrational number using the method of contradiction.",
        options: null,
        correctIndex: -1,
        modelAnswer: "1. Assume on the contrary that √5 is rational.\n   Then √5 = a/b, where a and b are co-prime integers and b ≠ 0.\n2. Squaring both sides: 5 = a²/b²  ==>  a² = 5b².\n   Since 5 divides a², by prime divisibility lemma, 5 divides a.\n3. Let a = 5c for some integer c.\n   Substituting: (5c)² = 5b²  ==>  25c² = 5b²  ==>  b² = 5c².\n   Since 5 divides b², 5 divides b.\n4. Thus, 5 is a common factor of both a and b. This contradicts the fact that a and b are co-prime.\n5. Hence, our assumption is false. √5 is an irrational number.",
        markingScheme: [
          "1 Mark: Setting up rational assumption a/b with co-prime condition and squaring to get a² = 5b²",
          "1 Mark: Showing 5 divides a, setting a = 5c and proving 5 divides b",
          "1 Mark: Stating contradiction to co-prime condition and concluding irrationality"
        ],
        explanation: "Proof by contradiction is a foundational CBSE 3-mark question. Every step, especially explicitly defining 'a and b are co-prime', carries strict step marks.",
        reference: "CBSE Board Compulsory 3-Mark Question Pattern"
      },
      {
        id: "m_poly_la1",
        subject: "Mathematics",
        subjectId: "maths",
        chapter: "Polynomials",
        chapterId: "maths_2",
        topic: "Zeroes & Coefficients Relationship",
        type: "la",
        marks: 5,
        section: "Section D (LA 5M)",
        question: "If α and β are the zeroes of the quadratic polynomial f(x) = x² - 5x + k such that α - β = 1, find the value of k. Hence, form a new quadratic polynomial whose zeroes are (2α + 1) and (2β + 1).",
        options: null,
        correctIndex: -1,
        modelAnswer: "Part 1: For f(x) = x² - 5x + k:\n- Sum of zeroes: α + β = -(-5)/1 = 5\n- Product of zeroes: αβ = k/1 = k\nGiven: α - β = 1\nWe know: (α - β)² = (α + β)² - 4αβ\n1² = 5² - 4k\n1 = 25 - 4k  ==>  4k = 24  ==>  k = 6.\n\nPart 2: Solving for α and β:\nα + β = 5 and α - β = 1  ==>  2α = 6  ==>  α = 3, β = 2.\nNew zeroes: S₁ = 2α + 1 = 2(3) + 1 = 7; S₂ = 2β + 1 = 2(2) + 1 = 5.\nSum of new zeroes = 7 + 5 = 12\nProduct of new zeroes = 7 × 5 = 35\nRequired polynomial: p(x) = x² - (Sum)x + Product = x² - 12x + 35 (or any non-zero constant multiple k'(x² - 12x + 35)).",
        markingScheme: [
          "1 Mark: Writing α + β = 5 and αβ = k correctly",
          "1.5 Marks: Using identity (α - β)² = (α + β)² - 4αβ and finding k = 6",
          "1 Mark: Calculating individual zeroes α = 3 and β = 2",
          "1.5 Marks: Computing new zeroes (7 and 5) and formulating final polynomial x² - 12x + 35"
        ],
        explanation: "Algebraic manipulation linking zeroes to coefficients is standard CBSE Section D practice. Always check that the final polynomial is formatted as x² - Sx + P.",
        reference: "NCERT Exemplar Problems Chapter 2"
      },
      {
        id: "m_tri_cb1",
        subject: "Mathematics",
        subjectId: "maths",
        chapter: "Some Applications of Trigonometry",
        chapterId: "maths_9",
        topic: "Heights and Distances Real-life Scenario",
        type: "case_based",
        marks: 4,
        section: "Section E (Case Study)",
        question: "CASE STUDY: An air traffic control radar tower stands 60 m high on a cliff edge. A technician on top of the tower observes two ships A and B sailing in the sea directly in line with the tower base on the same side. The angles of depression of ship A and ship B from the tower top are 30° and 45° respectively.\n\nSub-questions:\n(i) Draw the schematic ray diagram and find the horizontal distance of ship B from the base of the tower. (1 Mark)\n(ii) Find the horizontal distance of ship A from the base of the tower. (Take √3 = 1.732) (1 Mark)\n(iii) Calculate the distance between ship A and ship B. (2 Marks)",
        options: null,
        correctIndex: -1,
        modelAnswer: "Let tower height h = 60 m. Let tower base be T.\n(i) For ship B with angle of depression 45°:\n    Angle of elevation from B to tower top = 45°.\n    In right triangle: tan 45° = Height / Distance(TB)\n    1 = 60 / TB  ==>  TB = 60 m.\n\n(ii) For ship A with angle of depression 30°:\n    Angle of elevation from A to tower top = 30°.\n    In right triangle: tan 30° = Height / Distance(TA)\n    1/√3 = 60 / TA  ==>  TA = 60√3 = 60 × 1.732 = 103.92 m.\n\n(iii) Distance between ship A and ship B:\n    AB = TA - TB = 60√3 - 60 = 60(√3 - 1) = 60(1.732 - 1) = 60 × 0.732 = 43.92 m.",
        markingScheme: [
          "1 Mark: Sub-part (i) correct right triangle setup and TB = 60 m",
          "1 Mark: Sub-part (ii) correct tan 30° formula and TA = 60√3 m (103.92 m)",
          "2 Marks: Sub-part (iii) subtraction AB = TA - TB and final calculation 43.92 m"
        ],
        explanation: "Case studies in CBSE Maths are 4 marks, typically split into 1M + 1M + 2M. Angles of depression equal angles of elevation by alternate interior angles theorem.",
        reference: "CBSE Class 10 SQP 2026–27 Section E"
      },
      {
        id: "m_quad_comp1",
        subject: "Mathematics",
        subjectId: "maths",
        chapter: "Quadratic Equations",
        chapterId: "maths_4",
        topic: "Speed-Distance Practical Application",
        type: "competency",
        marks: 3,
        section: "Section C (Competency)",
        question: "A motor boat whose speed is 18 km/h in still water takes 1 hour more to go 24 km upstream than to return downstream to the same spot. Formulate the quadratic equation and determine the speed of the stream.",
        options: null,
        correctIndex: -1,
        modelAnswer: "Let speed of the stream be x km/h (where x < 18).\n- Speed upstream = (18 - x) km/h\n- Speed downstream = (18 + x) km/h\n- Distance = 24 km\nTime upstream = 24 / (18 - x) hours\nTime downstream = 24 / (18 + x) hours\nGiven condition: Time(upstream) - Time(downstream) = 1 hour\n[24 / (18 - x)] - [24 / (18 + x)] = 1\n24 [(18 + x) - (18 - x)] / [(18 - x)(18 + x)] = 1\n24 [2x] / (324 - x²) = 1\n48x = 324 - x²  ==>  x² + 48x - 324 = 0.\nFactoring: x² + 54x - 6x - 324 = 0\nx(x + 54) - 6(x + 54) = 0  ==>  (x - 6)(x + 54) = 0.\nSince speed cannot be negative, x = 6 km/h.\nSpeed of the stream = 6 km/h.",
        markingScheme: [
          "1 Mark: Defining variable, writing upstream & downstream speeds (18-x) and (18+x)",
          "1 Mark: Setting up difference equation and deriving quadratic x² + 48x - 324 = 0",
          "1 Mark: Solving to find x = 6 and rejecting negative root -54 with reason"
        ],
        explanation: "Competency question testing mathematical modeling of real-world water currents. Speed of stream cannot exceed speed in still water, and speed cannot be negative.",
        reference: "NCERT Class 10 Maths Chapter 4 Exercise 4.3"
      },
      {
        id: "m_stat_app1",
        subject: "Mathematics",
        subjectId: "maths",
        chapter: "Statistics",
        chapterId: "maths_14",
        topic: "Empirical Relationship & Missing Frequency",
        type: "application",
        marks: 3,
        section: "Section C (Application)",
        question: "For a moderately skewed frequency distribution, the mode and median are 66 and 68 respectively. Using the empirical relationship, find the mean. If the mean of another distribution with 5 observations is 20, and one observation is removed so the new mean becomes 18, find the value of the removed observation.",
        options: null,
        correctIndex: -1,
        modelAnswer: "Part 1: Empirical Formula:\n3 Median = Mode + 2 Mean\n3(68) = 66 + 2 Mean\n204 = 66 + 2 Mean  ==>  2 Mean = 204 - 66 = 138  ==>  Mean = 69.\n\nPart 2: Removed Observation:\nTotal sum of original 5 observations = 5 × 20 = 100.\nWhen 1 observation is removed, remaining observations = 4.\nNew sum = 4 × 18 = 72.\nValue of removed observation = Original sum - New sum = 100 - 72 = 28.",
        markingScheme: [
          "1.5 Marks: Stating 3 Median = Mode + 2 Mean correctly and calculating Mean = 69",
          "1.5 Marks: Calculating original sum (100), new sum (72), and removed value (28)"
        ],
        explanation: "Direct application of Karl Pearson's empirical formula relating three measures of central tendency and weighted arithmetic averages.",
        reference: "NCERT Class 10 Statistics Chapter 14"
      }
    ],

    // -----------------------------------------------------------------------
    // SCIENCE (CODE 086 - PHYSICS, CHEMISTRY, BIOLOGY)
    // -----------------------------------------------------------------------
    science: [
      {
        id: "s_cr_mcq1",
        subject: "Science",
        subjectId: "science",
        chapter: "Chemical Reactions and Equations",
        chapterId: "science_1",
        topic: "Types of Chemical Reactions",
        type: "mcq",
        marks: 1,
        section: "Section A (MCQs)",
        question: "When lead nitrate powder is heated in a dry boiling tube, brown fumes are evolved. The brown fumes are of:",
        options: ["Nitrogen dioxide (NO₂)", "Lead oxide (PbO)", "Oxygen (O₂)", "Nitrogen pentoxide (N₂O₅)"],
        correctIndex: 0,
        markingScheme: [
          "1 Mark: Correct identification of brown gas as NO₂ (Nitrogen dioxide)"
        ],
        explanation: "Thermal decomposition of lead nitrate: 2Pb(NO₃)₂(s) --heat--> 2PbO(s) [yellow residue] + 4NO₂(g) [pungent brown fumes] + O₂(g) [colorless supporter of combustion].",
        reference: "NCERT Class 10 Science Activity 1.6"
      },
      {
        id: "s_cr_vsa1",
        subject: "Science",
        subjectId: "science",
        chapter: "Chemical Reactions and Equations",
        chapterId: "science_1",
        topic: "Oxidation and Reduction (Redox)",
        type: "vsa",
        marks: 2,
        section: "Section B (VSA 2M)",
        question: "In the reaction: MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂\n(a) Name the substance oxidized and the substance reduced.\n(b) Name the oxidizing agent.",
        options: null,
        correctIndex: -1,
        modelAnswer: "(a) Substance oxidized: HCl (Hydrogen chloride loses hydrogen to form Cl₂).\n    Substance reduced: MnO₂ (Manganese dioxide loses oxygen to form MnCl₂).\n(b) Oxidizing agent: MnO₂ (It supplies oxygen for oxidation and itself gets reduced).",
        markingScheme: [
          "1 Mark: Correctly identifying substance oxidized (HCl) and reduced (MnO₂)",
          "1 Mark: Correctly naming oxidizing agent (MnO₂)"
        ],
        explanation: "Oxidation is loss of hydrogen or gain of oxygen. Reduction is loss of oxygen or gain of hydrogen. The substance that undergoes reduction acts as the oxidizing agent.",
        reference: "NCERT Science Chapter 1 Section 1.2.5"
      },
      {
        id: "s_elec_sa1",
        subject: "Science",
        subjectId: "science",
        chapter: "Electricity",
        chapterId: "science_11",
        topic: "Ohm's Law & Circuit Calculations",
        type: "sa",
        marks: 3,
        section: "Section C (SA 3M)",
        question: "A piece of wire having resistance R is cut into five equal parts. These five parts are then connected in parallel. If the equivalent resistance of this parallel combination is R', calculate the ratio R / R'.",
        options: null,
        correctIndex: -1,
        modelAnswer: "1. Resistance of wire is directly proportional to length (R ∝ l).\n   When cut into 5 equal parts, each part has length l/5, so resistance of each part = r = R/5.\n2. When these 5 equal parts are connected in parallel:\n   1/R' = 1/r + 1/r + 1/r + 1/r + 1/r = 5/r.\n3. Substituting r = R/5:\n   1/R' = 5 / (R/5) = 25 / R.\n4. Therefore, R' = R / 25  ==>  Ratio R / R' = 25.",
        markingScheme: [
          "1 Mark: Stating resistance of each cut part is R/5",
          "1 Mark: Setting up parallel equation 1/R' = 5/(R/5) = 25/R",
          "1 Mark: Arriving at final ratio R / R' = 25"
        ],
        explanation: "Cutting into n equal parts and placing them in parallel always reduces the total equivalent resistance by a factor of n² (here 5² = 25).",
        reference: "NCERT Class 10 Science Chapter 11 Exercise Q1"
      },
      {
        id: "s_bio_la1",
        subject: "Science",
        subjectId: "science",
        chapter: "Life Processes",
        chapterId: "science_5",
        topic: "Human Excretory System & Nephron Function",
        type: "la",
        marks: 5,
        section: "Section D (LA 5M)",
        question: "(a) Name the basic functional unit of the human kidney.\n(b) Explain step-by-step how urine is formed in the human body, mentioning ultrafiltration, selective reabsorption, and tubular secretion.\n(c) Why is the amount of urine produced variable under different weather conditions?",
        options: null,
        correctIndex: -1,
        modelAnswer: "(a) Nephron is the structural and functional filtration unit of the human kidney.\n\n(b) Mechanism of Urine Formation:\n1. Glomerular Ultrafiltration: Blood enters Bowman's capsule through the afferent arteriole under high hydrostatic pressure. Water, glucose, amino acids, urea, and salts filter out into the nephron lumen while blood cells and proteins remain.\n2. Selective Reabsorption: As the filtrate moves along the convoluted tubules (PCT & Loop of Henle), useful substances (glucose, amino acids, major ions, and majority of water) are actively reabsorbed back into surrounding peritubular capillaries.\n3. Tubular Secretion: Waste ions such as K⁺, H⁺, and surplus creatinine are secreted from capillary blood into the renal tubule to maintain electrolyte and acid-base balance. The remaining fluid is urine, which drains into the collecting duct.\n\n(c) Regulation of Urine Volume: Regulated by hormone ADH (vasopressin) and water balance. In hot summer weather, substantial water is lost via perspiration (sweat); hence the body reabsorbs more water, producing less and concentrated urine. In cold winter, minimal sweating occurs, so excess water is eliminated, producing large volumes of dilute urine.",
        markingScheme: [
          "1 Mark: Naming nephron as structural unit",
          "3 Marks: Explaining ultrafiltration (1M), selective reabsorption (1M), and tubular secretion (1M)",
          "1 Mark: Explaining physiological water regulation and seasonal sweat difference"
        ],
        explanation: "Complete biological mechanism from Bowman's capsule to collecting duct. Essential CBSE 5-mark answer requiring sequential clarity.",
        reference: "NCERT Class 10 Science Life Processes Excretion"
      },
      {
        id: "s_opt_cb1",
        subject: "Science",
        subjectId: "science",
        chapter: "Light - Reflection and Refraction",
        chapterId: "science_9",
        topic: "Lens Formula & Power Case Study",
        type: "case_based",
        marks: 4,
        section: "Section E (Case Study)",
        question: "CASE STUDY: An optician prescribes corrective lenses to a student who cannot read the blackboard clearly when sitting on the back bench (distant vision defect - myopia). The power of the prescribed lens is -2.0 D.\n\nSub-questions:\n(i) Identify the type of lens prescribed and give its focal length in centimeters. (1 Mark)\n(ii) State the Cartesian sign convention for the focal length of this lens. (1 Mark)\n(iii) If an object is placed 50 cm in front of this lens, find the position and nature of the image formed. (2 Marks)",
        options: null,
        correctIndex: -1,
        modelAnswer: "(i) Type of lens: Concave lens (diverging lens) because power is negative.\n    Power P = 1 / f(in meters)  ==>  f = 1 / P = 1 / (-2.0) = -0.5 m = -50 cm.\n(ii) Focal length of a concave lens is always negative according to New Cartesian Sign Convention because the principal focus lies in front of the lens (on the left side).\n(iii) Given: f = -50 cm, u = -50 cm.\n    Lens formula: 1/f = 1/v - 1/u  ==>  1/v = 1/f + 1/u\n    1/v = 1/(-50) + 1/(-50) = -2/50 = -1/25  ==>  v = -25 cm.\n    Nature: Since v is negative and formed on the same side as object, the image is virtual, erect, and diminished (magnification m = v/u = -25/-50 = +0.5).",
        markingScheme: [
          "1 Mark: Sub-part (i) concave lens identification and f = -50 cm",
          "1 Mark: Sub-part (ii) negative sign convention justification",
          "2 Marks: Sub-part (iii) substitution in lens formula 1/f = 1/v - 1/u, v = -25 cm and nature (virtual, erect, diminished)"
        ],
        explanation: "Application of optics to human eye correction. Crucial distinction: convex lens has positive power, concave lens has negative power.",
        reference: "CBSE Class 10 Science SQP 2026–27 Section E"
      },
      {
        id: "s_acid_app1",
        subject: "Science",
        subjectId: "science",
        chapter: "Acids, Bases and Salts",
        chapterId: "science_2",
        topic: "Chlor-Alkali Process & Industrial Salts",
        type: "application",
        marks: 3,
        section: "Section C (Application)",
        question: "During the chlor-alkali process, electricity is passed through an aqueous solution of sodium chloride (brine).\n(a) Write the balanced chemical equation with physical states.\n(b) Name the gases produced at the anode and cathode.\n(c) State one major commercial use of each gas produced.",
        options: null,
        correctIndex: -1,
        modelAnswer: "(a) Balanced equation:\n    2NaCl(aq) + 2H₂O(l) --electric current--> 2NaOH(aq) + Cl₂(g) + H₂(g)\n(b) Products at electrodes:\n    - Anode (+ electrode): Chlorine gas (Cl₂)\n    - Cathode (- electrode): Hydrogen gas (H₂)\n(c) Commercial uses:\n    - Chlorine gas (Cl₂): Disinfectant for water purification / manufacturing bleaching powder (CaOCl₂) and PVC.\n    - Hydrogen gas (H₂): Rocket fuel / hydrogenation of vegetable oils to form vanaspati ghee / manufacture of ammonia (NH₃) for fertilizers.",
        markingScheme: [
          "1 Mark: Correct balanced equation with states 2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂",
          "1 Mark: Identifying anode gas (Cl₂) and cathode gas (H₂)",
          "1 Mark: Providing one verified commercial use for each gas"
        ],
        explanation: "Chlor-alkali process is a classic CBSE application topic. Anode attracts negative chloride ions (Cl₂ evolved); cathode attracts positive H⁺ ions (H₂ evolved).",
        reference: "NCERT Class 10 Science Chapter 2 Section 2.4.2"
      }
    ],

    // -----------------------------------------------------------------------
    // SOCIAL SCIENCE (CODE 087 - HIST, GEO, CIVICS, ECO)
    // -----------------------------------------------------------------------
    sst: [
      {
        id: "sst_hist_mcq1",
        subject: "Social Science",
        subjectId: "sst",
        chapter: "Nationalism in India",
        chapterId: "sst_hist_2",
        topic: "Rowlatt Act & Satyagraha",
        type: "mcq",
        marks: 1,
        section: "Section A (MCQs)",
        question: "The Rowlatt Act passed hurriedly through the Imperial Legislative Council in 1919 gave the British government enormous powers to:",
        options: [
          "Repress political activities and detain political prisoners without trial for two years",
          "Increase agricultural taxes on indigo and wheat cultivation by 50%",
          "Ban the publication of all vernacular Hindi and Urdu newspapers",
          "Arrest Mahatma Gandhi and permanently exile him to South Africa"
        ],
        correctIndex: 0,
        markingScheme: [
          "1 Mark: Correct choice (Detain prisoners without trial for 2 years)"
        ],
        explanation: "The Anarchical and Revolutionary Crimes Act of 1919 (Rowlatt Act) authorized the colonial government to imprison any person suspected of terrorism without trial for up to two years.",
        reference: "NCERT Class 10 India and the Contemporary World-II Chapter 2"
      },
      {
        id: "sst_civ_sa1",
        subject: "Social Science",
        subjectId: "sst",
        chapter: "Power Sharing",
        chapterId: "sst_civ_1",
        topic: "Prudential vs Moral Reasons",
        type: "sa",
        marks: 3,
        section: "Section C (SA 3M)",
        question: "Differentiate between Prudential and Moral reasons for power sharing in a democracy, giving one concrete example for each.",
        options: null,
        correctIndex: -1,
        modelAnswer: "1. Prudential Reasons:\n   - Based on careful calculation of gains and losses.\n   - Power sharing reduces the possibility of conflict and violence between different social and linguistic groups.\n   - Ensures political stability. Example: The accommodation arrangement in Belgium where French and Dutch speakers share equal cabinet representation to prevent partition.\n\n2. Moral Reasons:\n   - Based on the intrinsic democratic spirit.\n   - Power sharing is the very soul of democracy; a democratic rule involves sharing power with those affected by its exercise and who have to live with its effects.\n   - Example: Panchayati Raj and Decentralization of power to local self-governments in India, giving citizens direct participatory power.",
        markingScheme: [
          "1.5 Marks: Explaining Prudential reasons with Belgium/stability example",
          "1.5 Marks: Explaining Moral reasons with democratic spirit/Panchayati Raj example"
        ],
        explanation: "Standard CBSE Civics question testing conceptual taxonomy of democratic mechanisms. Prudential avoids strife; moral upholds democratic legitimacy.",
        reference: "NCERT Democratic Politics-II Chapter 1"
      },
      {
        id: "sst_eco_la1",
        subject: "Social Science",
        subjectId: "sst",
        chapter: "Money and Credit",
        chapterId: "sst_eco_3",
        topic: "Formal vs Informal Sources of Credit",
        type: "la",
        marks: 5,
        section: "Section D (LA 5M)",
        question: "(a) Compare formal and informal sources of credit in India on the basis of: (i) Regulatory body, (ii) Rate of interest, (iii) Collateral requirement.\n(b) Why is it imperative for banks and cooperatives to expand their lending in rural areas?",
        options: null,
        correctIndex: -1,
        modelAnswer: "(a) Comparison Table:\n1. Regulatory Body: Formal sector (Commercial Banks, Cooperatives) is strictly supervised by the Reserve Bank of India (RBI). Informal sector (moneylenders, traders, relatives) has no regulatory oversight.\n2. Rate of Interest: Formal sector charges reasonable and transparent interest rates determined by monetary policy. Informal sector charges extortionate rates (often 3% to 5% per month, i.e., 36% to 60% per annum).\n3. Collateral Requirement: Formal sector insists on valid collateral (land titles, vehicle, deposits) and documentation. Informal sector lends without formal collateral, exploiting personal social pressure.\n\n(b) Why Expansion in Rural Areas is Imperative:\n1. Prevent Debt Traps: High interest of informal moneylenders leads to intergenerational debt traps and distress land sales.\n2. Boost Rural Entrepreneurship: Cheap and affordable credit allows marginal farmers to purchase quality seeds, fertilizers, irrigation pump-sets, and establish micro-enterprises.\n3. Inclusive Growth: Currently, rich urban households access 85% formal credit, while poor rural households depend 85% on informal credit. Expanding formal credit bridges this socio-economic divide.",
        markingScheme: [
          "3 Marks: Comprehensive 3-parameter comparison table (1M each parameter)",
          "2 Marks: Explaining two solid reasons for rural credit expansion (debt trap prevention & inclusive development)"
        ],
        explanation: "High-weightage CBSE Economics question. Emphasizes the role of RBI supervision and why cheap institutional credit is crucial for economic development.",
        reference: "NCERT Understanding Economic Development Chapter 3"
      },
      {
        id: "sst_geo_cb1",
        subject: "Social Science",
        subjectId: "sst",
        chapter: "Resources and Development",
        chapterId: "sst_geo_1",
        topic: "Resource Planning & Sustainable Development",
        type: "case_based",
        marks: 4,
        section: "Section E (Case Study)",
        question: "CASE STUDY: Resource planning is a complex process which involves identification and inventory of resources across the regions of the country, evolving a planning structure endowed with appropriate technology, skill and institutional set up, and matching the resource development plans with overall national development plans.\n\nSub-questions:\n(i) Name two states in India which are rich in minerals and coal deposits but lack adequate infrastructural development. (1 Mark)\n(ii) Why does the state of Rajasthan, despite having enormous potential for solar and wind energy, face developmental hurdles? (1 Mark)\n(iii) State two essential steps involved in resource planning in India. (2 Marks)",
        options: null,
        correctIndex: -1,
        modelAnswer: "(i) Jharkhand, Chhattisgarh, and Odisha (rich in mineral reserves like coal, iron ore, and bauxite, but face economic and infrastructure bottlenecks).\n(ii) Rajasthan is very well endowed with solar and wind energy, but lacks water resources and has vast barren desert terrain with fragile transport connectivity.\n(iii) Two essential steps in Resource Planning:\n     1. Identification and inventory of resources: Involves surveying, mapping, qualitative and quantitative estimation and measurement of resources.\n     2. Evolving a planning structure: Endowed with appropriate technology, skill, and institutional set-up for implementing resource development plans.",
        markingScheme: [
          "1 Mark: Sub-part (i) naming mineral-rich states (Jharkhand/Odisha/Chhattisgarh)",
          "1 Mark: Sub-part (ii) identifying Rajasthan's acute water deficit and barren terrain",
          "2 Marks: Sub-part (iii) stating two resource planning steps accurately"
        ],
        explanation: "Highlights regional disparities across India: some regions are self-sufficient, while others face acute shortages of vital resources despite mineral wealth.",
        reference: "NCERT Contemporary India-II Chapter 1"
      }
    ],

    // -----------------------------------------------------------------------
    // ENGLISH (CODE 184 - LANGUAGE AND LITERATURE)
    // -----------------------------------------------------------------------
    english: [
      {
        id: "eng_ff_mcq1",
        subject: "English",
        subjectId: "english",
        chapter: "A Letter to God",
        chapterId: "eng_ff_1",
        topic: "Irony and Character Motivation",
        type: "mcq",
        marks: 1,
        section: "Section A (MCQs)",
        question: "What is the supreme irony at the conclusion of the story 'A Letter to God'?",
        options: [
          "The post office employees who charitably helped Lencho were called 'a bunch of crooks' by him",
          "Lencho's crop was completely restored by an unexpected second monsoon rainfall",
          "The postmaster stole thirty pesos from Lencho's envelope to buy stationery",
          "Lencho wrote a letter to the postmaster thanking him instead of God"
        ],
        correctIndex: 0,
        markingScheme: [
          "1 Mark: Identifying Lencho's misjudgment of the compassionate post office staff as 'a bunch of crooks'"
        ],
        explanation: "Situational irony occurs when the outcome is diametrically opposed to what is expected. The very people who sacrificed part of their salary to preserve Lencho's faith were suspected by him of embezzlement.",
        reference: "NCERT First Flight Chapter 1"
      },
      {
        id: "eng_gram_vsa1",
        subject: "English",
        subjectId: "english",
        chapter: "Grammar & Reported Speech",
        chapterId: "eng_gram_1",
        topic: "Reported Speech & Modals",
        type: "vsa",
        marks: 2,
        section: "Section B (Grammar 2M)",
        question: "Report the dialogue between a teacher and a student by completing the sentence:\nTeacher: 'Have you finished writing your analytical paragraph?'\nStudent: 'Yes, sir, I completed it during the zero period.'\n\nThe teacher asked the student __________________________. The student respectfully replied in the affirmative and added that __________________________.",
        options: null,
        correctIndex: -1,
        modelAnswer: "The teacher asked the student whether/if he had finished writing his analytical paragraph. The student respectfully replied in the affirmative and added that he had completed it during the zero period.",
        markingScheme: [
          "1 Mark: Correctly converting question to indirect speech: 'if/whether he had finished writing his analytical paragraph'",
          "1 Mark: Correct past perfect tense transition: 'he had completed it during the zero period'"
        ],
        explanation: "Present perfect 'Have you finished' changes to past perfect 'if he had finished'. Simple past 'I completed' shifts to past perfect 'he had completed'.",
        reference: "CBSE Class 10 SQP 2026–27 Section B (Grammar)"
      },
      {
        id: "eng_writ_la1",
        subject: "English",
        subjectId: "english",
        chapter: "Writing Skills",
        chapterId: "eng_writ_1",
        topic: "Formal Letter to the Editor",
        type: "la",
        marks: 5,
        section: "Section B (Writing 5M)",
        question: "You are Ananya/Arnav, a resident of Sector 14, Rohini, New Delhi. Write a letter in 100–120 words to the Editor of 'The National Herald' highlighting the increasing menace of reckless e-rickshaw driving and unauthorized roadside parking leading to severe traffic congestion and pedestrian hazards in your locality. Suggest two practical remediation measures.",
        options: null,
        correctIndex: -1,
        modelAnswer: "Sector 14, Rohini\nNew Delhi - 110085\n\n15 December 2026\n\nThe Editor\nThe National Herald\nBahadur Shah Zafar Marg\nNew Delhi - 110002\n\nSubject: Menace of reckless e-rickshaws and unauthorized parking in Sector 14\n\nSir/Madam,\nThrough the esteemed columns of your widely circulated daily, I wish to draw the urgent attention of the municipal and traffic authorities towards the escalating chaos in Sector 14, Rohini.\n\nIn recent months, unregistered and underage e-rickshaw drivers have turned arterial roads into high-risk bottlenecks. Drivers routinely violate one-way rules, brake abruptly without indicators, and obstruct school buses. Moreover, unauthorized double-lane parking near the local market leaves zero walking room for pedestrians and elderly citizens.\n\nTo mitigate this danger, authorities must:\n1. Mandate strict registration checks, driver licensing, and designated feeder-bus bays for e-rickshaws.\n2. Deploy traffic marshals during peak hours and impose automated towing fines for unauthorized parking.\n\nI sincerely hope this appeal stirs prompt enforcement.\n\nYours faithfully,\nArnav / Ananya",
        markingScheme: [
          "1 Mark: Format (Sender address, date, receiver address, subject, salutation, complimentary close)",
          "2 Marks: Content (Clear problem statement, concrete details of traffic chaos, pedestrian issues)",
          "1 Mark: Two feasible recommendations (Designated bays, peak hour deployment & fines)",
          "1 Mark: Accuracy, syntax, coherence, and adherence to 100–120 word count"
        ],
        explanation: "Follows official CBSE 5-mark letter format rubric strictly. Sender address, date, designation, subject, body in 3 paragraphs, and formal sign-off.",
        reference: "CBSE English Language & Literature Writing Blueprint"
      }
    ],

    // -----------------------------------------------------------------------
    // HINDI (COURSE A & COURSE B)
    // -----------------------------------------------------------------------
    hindi: [
      {
        id: "hi_vyak_mcq1",
        subject: "Hindi",
        subjectId: "hindi",
        chapter: "व्याकरण (पदबंध एवं वाक्य रूपांतरण)",
        chapterId: "hi_vyak_1",
        topic: "पदबंध पहचान",
        type: "mcq",
        marks: 1,
        section: "खण्ड क (बहुविकल्पीय प्रश्न)",
        question: "'दशरथ पुत्र राम ने लंका के राजा रावण का वध किया।' इस वाक्य में रेखांकित पदबंध 'दशरथ पुत्र राम' किस प्रकार का पदबंध है?",
        options: ["संज्ञा पदबंध", "विशेषण पदबंध", "क्रिया पदबंध", "क्रियाविशेषण पदबंध"],
        correctIndex: 0,
        markingScheme: [
          "1 अंक: संज्ञा पदबंध का सही चयन (शीर्ष पद 'राम' संज्ञा है)"
        ],
        explanation: "पदबंध में मुख्य (शीर्ष) पद 'राम' संज्ञा है और अन्य पद 'दशरथ पुत्र' उस पर आश्रित हैं। अतः यह संज्ञा पदबंध है।",
        reference: "सीबीएसई कक्षा 10 हिंदी व्याकरण पाठ्यक्रम 2026–27"
      },
      {
        id: "hi_gadya_sa1",
        subject: "Hindi",
        subjectId: "hindi",
        chapter: "नेताजी का चश्मा",
        chapterId: "hi_gadya_1",
        topic: "देशभक्ति का स्वरूप एवं कैप्टन की भूमिका",
        type: "sa",
        marks: 3,
        section: "खण्ड ख (लघु उत्तरीय प्रश्न)",
        question: "सेनानी न होते हुए भी चश्मेवाले को लोग कैप्टन क्यों कहते थे? हालदार साहब ने कैप्टन के प्रति क्या सम्मान व्यक्त किया?",
        options: null,
        correctIndex: -1,
        modelAnswer: "1. सेनानी न होते हुए भी लोग चश्मेवाले को 'कैप्टन' इसलिए कहते थे क्योंकि उसके मन में देश के अमर शहीदों और देशभक्तों के प्रति अगाध श्रद्धा, सम्मान और देशभक्ति की सच्ची भावना थी। नेताजी सुभाष चंद्र बोस की बिना चश्मे वाली अधूरी मूर्ति उसे आहत करती थी, इसलिए वह अपनी फेरी में से एक चश्मा मूर्ति पर लगा देता था।\n2. हालदार साहब कैप्टन की इस निस्वार्थ देशभक्ति, त्याग और संवेदनशीलता से अत्यंत प्रभावित थे। जब कैप्टन की मृत्यु के बाद बच्चों द्वारा सरकंडे का चश्मा मूर्ति पर लगाया गया, तो हालदार साहब भावुक हो उठे और उन्होंने नतमस्तक होकर उसकी देशभक्ति को नमन किया।",
        markingScheme: [
          "1.5 अंक: कैप्टन की देशभक्ति और बिना चश्मे की मूर्ति के प्रति पीड़ा का स्पष्ट उल्लेख",
          "1.5 अंक: हालदार साहब की भावुकता और कैप्टन के प्रति आदरभाव का सटीक वर्णन"
        ],
        explanation: "स्वयं प्रकाश जी की कहानी 'नेताजी का चश्मा' स्पष्ट करती है कि देशभक्ति वर्दी या सैन्य उपाधि की मोहताज नहीं है, बल्कि प्रत्येक नागरिक के छोटे-छोटे कार्यों में झलकती है।",
        reference: "क्षितिज भाग-2, पाठ 1"
      }
    ],

    // -----------------------------------------------------------------------
    // ARTIFICIAL INTELLIGENCE (CODE 417 - SUNDAY SKILL UNIT)
    // -----------------------------------------------------------------------
    ai417: [
      {
        id: "ai_conf_mcq1",
        subject: "Artificial Intelligence",
        subjectId: "ai417",
        chapter: "Evaluation & Confusion Matrix",
        chapterId: "ai_5",
        topic: "Recall and Precision Metrics",
        type: "mcq",
        marks: 1,
        section: "Section A (MCQs)",
        question: "In the Evaluation stage of the AI Project Cycle, which metric is considered most critical when the cost of False Negatives (FN) is exceptionally high (e.g., detecting contagious diseases or airport security fire alarms)?",
        options: ["Recall (Sensitivity)", "Precision", "Accuracy", "F1 Score"],
        correctIndex: 0,
        markingScheme: [
          "1 Mark: Correct selection of Recall (Sensitivity)"
        ],
        explanation: "Recall = TP / (TP + FN). When False Negatives are catastrophic (e.g., a sick patient diagnosed as healthy), the model must minimize FN, which maximizes Recall.",
        reference: "CBSE Class 10 AI Curriculum Code 417 Unit 4"
      },
      {
        id: "ai_proj_sa1",
        subject: "Artificial Intelligence",
        subjectId: "ai417",
        chapter: "AI Project Cycle",
        chapterId: "ai_2",
        topic: "4Ws Problem Canvas",
        type: "sa",
        marks: 3,
        section: "Section C (SA 3M)",
        question: "Explain the '4Ws Problem Canvas' used during the Problem Scoping phase of an AI Project Cycle.",
        options: null,
        correctIndex: -1,
        modelAnswer: "The 4Ws Problem Canvas helps structure and pinpoint a problem before developing an AI solution:\n1. Who Canvas: Identifies the stakeholders affected by the problem and who will benefit from the AI solution.\n2. What Canvas: Identifies the exact nature of the problem, evidence/data proving that the problem exists, and current manual limitations.\n3. Where Canvas: Contextualizes the environment, physical setting, or platform where the problem occurs and where the AI system will be deployed.\n4. Why Canvas: Outlines the long-term benefits to stakeholders and the quantifiable value created by solving this problem using AI.",
        markingScheme: [
          "1 Mark: Explaining Who and What canvases with stakeholder and problem definitions",
          "1 Mark: Explaining Where canvas (context and deployment environment)",
          "1 Mark: Explaining Why canvas (business/social impact and measurable value)"
        ],
        explanation: "Problem Scoping is Phase 1 of the 5-stage AI Project Cycle (Problem Scoping, Data Acquisition, Data Exploration, Modeling, Evaluation).",
        reference: "CBSE Class 10 AI Handbook Problem Scoping Framework"
      },
      {
        id: "ai_cv_cb1",
        subject: "Artificial Intelligence",
        subjectId: "ai417",
        chapter: "Computer Vision",
        chapterId: "ai_3",
        topic: "Image Processing & Smart City Traffic",
        type: "case_based",
        marks: 4,
        section: "Section E (Case Study)",
        question: "CASE STUDY: A metropolitan city implements an AI-based Smart Traffic Management System that analyzes live CCTV video feeds at junctions to adjust green light timers based on vehicle queue density and detect traffic signal violators.\n\nSub-questions:\n(i) Which domain of Artificial Intelligence is applied in processing the CCTV video streams? (1 Mark)\n(ii) Differentiate between 'Image Classification' and 'Object Detection' in this traffic context. (1 Mark)\n(iii) What is 'Convolutional Neural Network' (CNN) and why is it preferred over traditional neural networks for processing visual data? (2 Marks)",
        options: null,
        correctIndex: -1,
        modelAnswer: "(i) Computer Vision (CV) domain.\n(ii) Image Classification identifies what is in the entire image (e.g., classifying a scene as 'traffic junction' or 'highway'). Object Detection not only identifies the objects (e.g., cars, ambulances, motorcycles) but also locates them with bounding coordinates (bounding boxes).\n(iii) A Convolutional Neural Network (CNN) is a deep learning architecture designed specifically for grid-structured visual inputs. Traditional feedforward networks flatten 2D images, losing spatial relationships between adjacent pixels. In contrast, CNN uses convolutional filters (kernels) to automatically detect spatial features like edges, corners, textures, and vehicle shapes regardless of position in the frame.",
        markingScheme: [
          "1 Mark: Sub-part (i) naming Computer Vision",
          "1 Mark: Sub-part (ii) differentiating classification (label only) vs detection (label + bounding box)",
          "2 Marks: Sub-part (iii) defining CNN and explaining preservation of spatial pixel hierarchy"
        ],
        explanation: "Computer Vision is one of the three core domains of AI along with Data Sciences and Natural Language Processing.",
        reference: "CBSE AI 417 Study Material Unit 3"
      }
    ]
  };

  /* =========================================================================
     2. IMPORTANT DEFINITIONS GLOSSARY (ALL KEY CHAPTERS)
     ========================================================================= */

  const CBSE_DEFINITIONS = [
    // Science
    {
      id: "def_s_snell",
      subject: "Science",
      term: "Snell's Law of Refraction",
      category: "Physics",
      definition: "The ratio of the sine of the angle of incidence (i) to the sine of the angle of refraction (r) is a constant for a given pair of media and for light of a given wavelength: sin(i) / sin(r) = constant (refractive index n₂₁)."
    },
    {
      id: "def_s_ohm",
      subject: "Science",
      term: "Ohm's Law",
      category: "Physics",
      definition: "The electric current flowing through a metallic conductor is directly proportional to the potential difference across its ends, provided its temperature and other physical conditions remain constant: V = IR."
    },
    {
      id: "def_s_joule",
      subject: "Science",
      term: "Joule's Law of Heating",
      category: "Physics",
      definition: "The heat produced in a resistor is directly proportional to: (i) the square of the current (I²), (ii) the resistance of the conductor (R), and (iii) the time for which current flows (t): H = I²Rt."
    },
    {
      id: "def_s_homo",
      subject: "Science",
      term: "Homologous Series",
      category: "Chemistry",
      definition: "A series of organic compounds having the same functional group and similar chemical properties, in which each successive member differs from the preceding member by a -CH₂- unit and a molecular mass of 14 u."
    },
    {
      id: "def_s_redox",
      subject: "Science",
      term: "Redox Reaction",
      category: "Chemistry",
      definition: "A chemical reaction in which one reactant undergoes oxidation (loss of electrons or loss of hydrogen/gain of oxygen) while another reactant undergoes reduction simultaneously."
    },
    {
      id: "def_s_trophic",
      subject: "Science",
      term: "Trophic Level & 10% Law",
      category: "Biology",
      definition: "Each step or level of the food chain forms a trophic level. According to Lindeman's 10% law, only 10% of the energy entering a trophic level is available for transfer to the next trophic level; 90% is lost as metabolic heat."
    },

    // Social Science
    {
      id: "def_sst_fed",
      subject: "Social Science",
      term: "Federalism",
      category: "Civics",
      definition: "A system of government in which power is constitutionally divided between a central authority and various constituent units (states or provinces), ensuring independent jurisdictions."
    },
    {
      id: "def_sst_gdp",
      subject: "Social Science",
      term: "Gross Domestic Product (GDP)",
      category: "Economics",
      definition: "The monetary value of all final goods and services produced within the domestic borders of a country during a specific calendar year. It indicates the total economic output."
    },
    {
      id: "def_sst_satya",
      subject: "Social Science",
      term: "Satyagraha",
      category: "History",
      definition: "A novel method of mass agitation formulated by Mahatma Gandhi based on pure truth and non-violence. It emphasized that if the cause is true and fight is against injustice, physical force is not necessary to defeat the oppressor."
    },
    {
      id: "def_sst_sus",
      subject: "Social Science",
      term: "Sustainable Development",
      category: "Geography",
      definition: "Development that meets the needs of the present generation without compromising the ability of future generations to meet their own needs, ensuring zero environmental degradation."
    },

    // Mathematics
    {
      id: "def_m_fta",
      subject: "Mathematics",
      term: "Fundamental Theorem of Arithmetic",
      category: "Arithmetic",
      definition: "Every composite number can be uniquely expressed (factorised) as a product of primes, apart from the order in which the prime factors occur."
    },
    {
      id: "def_m_bpt",
      subject: "Mathematics",
      term: "Basic Proportionality Theorem (Thales Theorem)",
      category: "Geometry",
      definition: "If a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio."
    },

    // Artificial Intelligence
    {
      id: "def_ai_matrix",
      subject: "Artificial Intelligence",
      term: "Confusion Matrix",
      category: "Evaluation",
      definition: "A 2x2 performance measurement matrix used to evaluate classification algorithms, comparing actual target values with model predictions across TP (True Positive), TN (True Negative), FP (False Positive), and FN (False Negative)."
    }
  ];

  /* =========================================================================
     3. FORMULA VAULT QUICK-SEARCH DECK
     ========================================================================= */

  const CBSE_FORMULA_DECK = [
    {
      id: "f_tri_id",
      subject: "Mathematics",
      title: "Fundamental Trigonometric Identities",
      formula: "1. sin²θ + cos²θ = 1\n2. 1 + tan²θ = sec²θ\n3. 1 + cot²θ = cosec²θ",
      notes: "Valid for 0° ≤ θ ≤ 90°. For sec²θ - tan²θ = 1, remember (secθ - tanθ) = 1 / (secθ + tanθ)."
    },
    {
      id: "f_quad_disc",
      subject: "Mathematics",
      title: "Quadratic Formula & Nature of Roots",
      formula: "x = [-b ± √(b² - 4ac)] / (2a)\nDiscriminant: D = b² - 4ac",
      notes: "D > 0: Two distinct real roots. D = 0: Two equal real roots (-b/2a). D < 0: No real roots."
    },
    {
      id: "f_ap_terms",
      subject: "Mathematics",
      title: "Arithmetic Progression (AP)",
      formula: "nth Term: aₙ = a + (n - 1)d\nSum of n terms: Sₙ = (n/2)[2a + (n - 1)d] = (n/2)[a + l]",
      notes: "d = aₙ - aₙ₋₁. The nth term from the end is l - (n - 1)d."
    },
    {
      id: "f_coord_dist",
      subject: "Mathematics",
      title: "Coordinate Geometry (Distance & Section)",
      formula: "Distance: d = √[(x₂ - x₁)² + (y₂ - y₁)²]\nSection Formula: P(x, y) = [(m₁x₂ + m₂x₁)/(m₁+m₂), (m₁y₂ + m₂y₁)/(m₁+m₂)]",
      notes: "Midpoint: [(x₁+x₂)/2, (y₁+y₂)/2]. Centroid of triangle: [(x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3]."
    },
    {
      id: "f_mens_vol",
      subject: "Mathematics",
      title: "Surface Areas and Volumes",
      formula: "• Cone: Slant height l = √(r² + h²), CSA = πrl, Vol = (1/3)πr²h\n• Cylinder: CSA = 2πrh, TSA = 2πr(r+h), Vol = πr²h\n• Sphere: Surface = 4πr², Vol = (4/3)πr³\n• Hemisphere: CSA = 2πr², TSA = 3πr², Vol = (2/3)πr³",
      notes: "Always keep units consistent (convert cm to m or vice versa before calculating)."
    },
    {
      id: "f_phy_optics",
      subject: "Science",
      title: "Mirror and Lens Formulas",
      formula: "Mirror: 1/f = 1/v + 1/u  |  m = -v/u = h'/h\nLens: 1/f = 1/v - 1/u  |  m = +v/u = h'/h\nPower: P = 1 / f(in meters) [Dioptres D]",
      notes: "Object distance u is always negative. Convex f is (+), Concave f is (-)."
    },
    {
      id: "f_phy_elec",
      subject: "Science",
      title: "Electricity & Resistance Laws",
      formula: "• Ohm's Law: V = IR\n• Resistance: R = ρ(l / A)\n• Series: Rₛ = R₁ + R₂ + R₃\n• Parallel: 1/Rₚ = 1/R₁ + 1/R₂ + 1/R₃\n• Power: P = VI = I²R = V²/R\n• Heat: H = I²Rt",
      notes: "1 kWh = 3.6 × 10⁶ Joules (Commercial unit of electrical energy)."
    }
  ];

  /* =========================================================================
     4. LAST-MINUTE REVISION CHEAT SHEETS
     ========================================================================= */

  const LAST_MINUTE_CHEAT_SHEETS = [
    {
      title: "10 Most Repeated Science Board Chemical Reactions",
      category: "Science",
      items: [
        "1. Decomposition of Lead Nitrate: 2Pb(NO₃)₂ --heat--> 2PbO (yellow) + 4NO₂ (brown gas) + O₂",
        "2. Thermal Decomposition of Ferrous Sulphate: 2FeSO₄ --heat--> Fe₂O₃ + SO₂ + SO₃",
        "3. Slaking of Lime: CaO + H₂O --> Ca(OH)₂ + Heat (highly exothermic)",
        "4. Chlor-Alkali Process: 2NaCl + 2H₂O --electricity--> 2NaOH + Cl₂(anode) + H₂(cathode)",
        "5. Bleaching Powder Formation: Ca(OH)₂ + Cl₂ --> CaOCl₂ + H₂O",
        "6. Thermite Welding Reaction: Fe₂O₃ + 2Al --> 2Fe(molten) + Al₂O₃ + Heat",
        "7. Roasting (Sulphide Ore): 2ZnS + 3O₂ --heat--> 2ZnO + 2SO₂",
        "8. Calcination (Carbonate Ore): ZnCO₃ --heat--> ZnO + CO₂",
        "9. Esterification: CH₃COOH + C₂H₅OH --conc H₂SO₄--> CH₃COOC₂H₅ (fruity smell) + H₂O",
        "10. Saponification: CH₃COOC₂H₅ + NaOH --> CH₃COONa + C₂H₅OH"
      ]
    },
    {
      title: "Social Science High-Frequency Map Pointers (Class 10)",
      category: "Social Science",
      items: [
        "• History - Congress Sessions: Calcutta (Sep 1920), Nagpur (Dec 1920), Madras (1927).",
        "• History - Satyagraha Centers: Champaran (Indigo), Kheda (Peasant), Ahmedabad (Cotton Mill), Amritsar (Jallianwala Bagh), Dandi (Salt Satyagraha).",
        "• Thermal Power Plants: Namrup (Assam), Ramagundam (Telangana), Singrauli (MP).",
        "• Nuclear Power Plants: Narora (UP), Rawatbhata (Rajasthan), Kakrapar (Gujarat), Tarapur (Maharashtra), Kalpakkam (Tamil Nadu).",
        "• Major Seaports: Kandla, Mumbai, Marmagao, New Mangalore, Kochi, Tuticorin, Chennai, Visakhapatnam, Paradip, Haldia.",
        "• International Airports: Amritsar (Raja Sansi), Delhi (IGIA), Mumbai (CSIA), Chennai (Meenambakkam), Kolkata (NSCBI), Hyderabad (RGIA)."
      ]
    },
    {
      title: "Mathematics Exam Hall Pitfalls & Speed Tips",
      category: "Mathematics",
      items: [
        "1. Real Numbers: HCF × LCM = a × b ONLY works for two numbers, never for three numbers!",
        "2. Quadratic Equations: If question asks 'real roots', check D ≥ 0 (not just D > 0). Equal roots count as real roots.",
        "3. AP: 'Sum of first n terms' is Sₙ; 'nth term' is aₙ. Always identify whether question specifies Sₙ or aₙ.",
        "4. Mensuration: Surface area of combined solid does NOT equal sum of individual total surface areas (inner touching faces disappear).",
        "5. Statistics: Empirical formula is 3 Median = Mode + 2 Mean. Write unit (marks, cm, etc.) with final mean and median.",
        "6. Probability: P(E) + P(not E) = 1. Probability can never be negative and can never exceed 1."
      ]
    }
  ];

  /* =========================================================================
     5. EXAM ENGINE CLASS
     ========================================================================= */

  class GuruExamEngine {
    constructor() {
      this.activeExam = null;
      this.timerInterval = null;
      this.examBank = CBSE_EXAM_BANK;
      this.definitions = CBSE_DEFINITIONS;
      this.formulaDeck = CBSE_FORMULA_DECK;
      this.cheatSheets = LAST_MINUTE_CHEAT_SHEETS;

      // Check for saved exam in progress
      this.checkForActiveExam();
    }

    /* -----------------------------------------------------------------------
       A. QUESTION RETRIEVAL & TEST GENERATION
       ----------------------------------------------------------------------- */

    /**
     * Get a complete Chapter-wise test containing all 7 question types
     */
    getChapterTest(subject, chapterId) {
      const subjKey = this.normalizeSubjectKey(subject);
      const pool = this.examBank[subjKey] || [];
      const chapterQuestions = pool.filter(q => q.chapterId === chapterId || q.chapter.toLowerCase().includes(chapterId.toLowerCase()));

      if (chapterQuestions.length > 0) {
        return chapterQuestions;
      }

      // If exact chapter has few items, return available questions for that subject
      return pool.slice(0, 5);
    }

    /**
     * Generate standard Subject Mock Test
     * Modes:
     * - 'board_180': 3 Hours / 180 min (80 Marks simulation)
     * - 'term_90': 90 min (40 Marks simulation)
     * - 'sprint_45': 45 min (20 Marks practice)
     * - 'quick_15': 15 min (10 Marks rapid check)
     */
    getSubjectMockTest(subject = 'all', mode = 'sprint_45') {
      let pool = [];
      if (subject === 'all') {
        Object.keys(this.examBank).forEach(k => {
          pool.push(...this.examBank[k]);
        });
      } else {
        const key = this.normalizeSubjectKey(subject);
        pool = [...(this.examBank[key] || [])];
      }

      // Ensure variety of question types
      let questions = [];
      const mcqs = pool.filter(q => q.type === 'mcq');
      const vsas = pool.filter(q => q.type === 'vsa');
      const sas = pool.filter(q => q.type === 'sa' || q.type === 'competency' || q.type === 'application');
      const las = pool.filter(q => q.type === 'la');
      const cases = pool.filter(q => q.type === 'case_based');

      if (mode === 'board_180') {
        // Complete board blueprint
        questions = [
          ...this.sample(mcqs, 4),
          ...this.sample(vsas, 2),
          ...this.sample(sas, 3),
          ...this.sample(las, 2),
          ...this.sample(cases, 1)
        ];
      } else if (mode === 'term_90') {
        questions = [
          ...this.sample(mcqs, 3),
          ...this.sample(vsas, 1),
          ...this.sample(sas, 2),
          ...this.sample(las, 1),
          ...this.sample(cases, 1)
        ];
      } else if (mode === 'sprint_45') {
        questions = [
          ...this.sample(mcqs, 2),
          ...this.sample(vsas, 1),
          ...this.sample(sas, 1),
          ...this.sample(cases, 1)
        ];
      } else {
        // Quick 15
        questions = [
          ...this.sample(mcqs, 3),
          ...this.sample(vsas, 1),
          ...this.sample(sas, 1)
        ];
      }

      // If pool was small, ensure we have at least 5 questions
      if (questions.length < 3 && pool.length > 0) {
        questions = pool.slice(0, 5);
      }

      return questions;
    }

    /**
     * Get 5 targeted remedial questions for a weak topic
     */
    getRemedialDrill(chapterOrTopic) {
      const term = (chapterOrTopic || '').toLowerCase();
      let pool = [];
      Object.keys(this.examBank).forEach(k => {
        pool.push(...this.examBank[k]);
      });

      const matched = pool.filter(q =>
        q.chapter.toLowerCase().includes(term) ||
        (q.topic && q.topic.toLowerCase().includes(term)) ||
        q.question.toLowerCase().includes(term)
      );

      if (matched.length >= 3) {
        return matched.slice(0, 5);
      }
      return pool.slice(0, 5);
    }

    sample(arr, count) {
      if (!arr || arr.length === 0) return [];
      const shuffled = [...arr].sort(() => 0.5 - Math.random());
      return shuffled.slice(0, Math.min(count, arr.length));
    }

    normalizeSubjectKey(subj) {
      const s = (subj || '').toLowerCase();
      if (s.includes('math')) return 'maths';
      if (s.includes('scien')) return 'science';
      if (s.includes('social') || s.includes('sst')) return 'sst';
      if (s.includes('eng')) return 'english';
      if (s.includes('hin')) return 'hindi';
      if (s.includes('ai') || s.includes('417')) return 'ai417';
      return 'maths';
    }

    /* -----------------------------------------------------------------------
       B. ACTIVE EXAM RUNNER & PERSISTENCE (SAVE & RESUME)
       ----------------------------------------------------------------------- */

    startExam(config = {}) {
      const {
        title = "CBSE Class 10 Mock Examination",
        subject = "all",
        mode = "sprint_45",
        customQuestions = null
      } = config;

      const questions = customQuestions || this.getSubjectMockTest(subject, mode);
      if (!questions || questions.length === 0) {
        console.warn("No questions found for exam");
        return null;
      }

      let totalMinutes = 45;
      if (mode === 'board_180') totalMinutes = 180;
      else if (mode === 'term_90') totalMinutes = 90;
      else if (mode === 'sprint_45') totalMinutes = 45;
      else if (mode === 'quick_15') totalMinutes = 15;

      const examState = {
        id: `exam_${Date.now()}`,
        title,
        subject,
        mode,
        totalSeconds: totalMinutes * 60,
        secondsRemaining: totalMinutes * 60,
        startTime: Date.now(),
        currentQuestionIndex: 0,
        questions: questions.map((q, idx) => ({
          ...q,
          index: idx,
          userSelectedOption: null,
          userWrittenAnswer: "",
          isMarkedForReview: false,
          isVisited: idx === 0
        })),
        isCompleted: false
      };

      this.activeExam = examState;
      this.saveExamState();
      this.startTimer();

      window.dispatchEvent(new CustomEvent('gurustudy:exam-started', { detail: { exam: this.activeExam } }));
      return this.activeExam;
    }

    saveExamState() {
      if (!this.activeExam) return;
      try {
        localStorage.setItem(STORAGE_ACTIVE_EXAM, JSON.stringify(this.activeExam));
      } catch (e) {
        console.warn("Could not save active exam state:", e);
      }
    }

    checkForActiveExam() {
      try {
        const raw = localStorage.getItem(STORAGE_ACTIVE_EXAM);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && !parsed.isCompleted && parsed.secondsRemaining > 0) {
            this.activeExam = parsed;
            return parsed;
          }
        }
      } catch (e) {
        console.warn("Error reading active exam state:", e);
      }
      return null;
    }

    clearExamState() {
      if (this.timerInterval) {
        clearInterval(this.timerInterval);
        this.timerInterval = null;
      }
      this.activeExam = null;
      try {
        localStorage.removeItem(STORAGE_ACTIVE_EXAM);
      } catch (_) {}
    }

    startTimer() {
      if (this.timerInterval) clearInterval(this.timerInterval);

      this.timerInterval = setInterval(() => {
        if (!this.activeExam || this.activeExam.isCompleted) {
          clearInterval(this.timerInterval);
          return;
        }

        this.activeExam.secondsRemaining--;

        // 15-minute alert announcement
        if (this.activeExam.secondsRemaining === 15 * 60) {
          if (typeof window !== 'undefined' && window.GuruAlarmEngine && typeof window.GuruAlarmEngine.speakAnnouncement === 'function') {
            window.GuruAlarmEngine.speakAnnouncement("Attention Student. 15 minutes remaining in your examination. Review your marked questions.");
          }
          if (typeof window !== 'undefined' && typeof window.showGuruToast === 'function') {
            window.showGuruToast("⚠️ 15 Minutes Remaining! Check your answers.");
          }
        }

        // Timeout auto-submit
        if (this.activeExam.secondsRemaining <= 0) {
          clearInterval(this.timerInterval);
          this.activeExam.secondsRemaining = 0;
          if (typeof window !== 'undefined' && window.GuruAlarmEngine && typeof window.GuruAlarmEngine.playTonePattern === 'function') {
            window.GuruAlarmEngine.playTonePattern('urgency');
          }
          this.submitExam(true); // Auto-submit
          return;
        }

        // Periodically save state
        if (this.activeExam.secondsRemaining % 5 === 0) {
          this.saveExamState();
        }

        // Dispatch tick
        window.dispatchEvent(new CustomEvent('gurustudy:exam-tick', {
          detail: {
            secondsRemaining: this.activeExam.secondsRemaining,
            formatted: this.formatTime(this.activeExam.secondsRemaining)
          }
        }));
      }, 1000);
    }

    formatTime(sec) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    recordAnswer(questionIdx, optionIndex, textAnswer = "") {
      if (!this.activeExam || !this.activeExam.questions[questionIdx]) return;
      const q = this.activeExam.questions[questionIdx];
      q.userSelectedOption = optionIndex;
      if (textAnswer) q.userWrittenAnswer = textAnswer;
      q.isVisited = true;
      this.saveExamState();
    }

    toggleMarkForReview(questionIdx) {
      if (!this.activeExam || !this.activeExam.questions[questionIdx]) return;
      const q = this.activeExam.questions[questionIdx];
      q.isMarkedForReview = !q.isMarkedForReview;
      this.saveExamState();
      return q.isMarkedForReview;
    }

    navigateToQuestion(idx) {
      if (!this.activeExam || !this.activeExam.questions[idx]) return;
      this.activeExam.currentQuestionIndex = idx;
      this.activeExam.questions[idx].isVisited = true;
      this.saveExamState();
      return this.activeExam.questions[idx];
    }

    /* -----------------------------------------------------------------------
       C. SUBMISSION, RESULT EVALUATION & WEAKNESS DETECTION
       ----------------------------------------------------------------------- */

    submitExam(isAutoSubmit = false) {
      if (!this.activeExam) return null;
      if (this.timerInterval) {
        clearInterval(this.timerInterval);
        this.timerInterval = null;
      }

      const exam = this.activeExam;
      exam.isCompleted = true;

      let marksObtained = 0;
      let totalMaxMarks = 0;
      let correctCount = 0;
      let wrongCount = 0;
      let unattemptedCount = 0;
      const sectionBreakdown = {};
      const weakTopicsDetected = [];

      exam.questions.forEach(q => {
        const marks = q.marks || 1;
        totalMaxMarks += marks;
        const sectionName = q.section || "General";
        if (!sectionBreakdown[sectionName]) {
          sectionBreakdown[sectionName] = { maxMarks: 0, scored: 0, count: 0 };
        }
        sectionBreakdown[sectionName].maxMarks += marks;
        sectionBreakdown[sectionName].count++;

        if (q.type === 'mcq') {
          if (q.userSelectedOption === null || q.userSelectedOption === undefined) {
            unattemptedCount++;
          } else if (q.userSelectedOption === q.correctIndex) {
            marksObtained += marks;
            correctCount++;
            sectionBreakdown[sectionName].scored += marks;
          } else {
            wrongCount++;
            // Log weak topic on incorrect answer
            weakTopicsDetected.push({
              subject: q.subject,
              chapter: q.chapter,
              chapterId: q.chapterId,
              topic: q.topic || q.chapter,
              scorePct: 0,
              questionId: q.id
            });
          }
        } else {
          // For subjective/VSA/SA/LA/Case-based:
          // Check if student wrote a meaningful response
          const hasWritten = q.userWrittenAnswer && q.userWrittenAnswer.trim().length > 10;
          if (hasWritten) {
            // Self-assessment default: give full/partial marks for practice completion
            const awarded = Math.round(marks * 0.85); // 85% self-practice standard
            marksObtained += awarded;
            correctCount++;
            sectionBreakdown[sectionName].scored += awarded;
          } else {
            unattemptedCount++;
            // Flag topic for review
            weakTopicsDetected.push({
              subject: q.subject,
              chapter: q.chapter,
              chapterId: q.chapterId,
              topic: q.topic || q.chapter,
              scorePct: 40,
              questionId: q.id
            });
          }
        }
      });

      const scorePct = totalMaxMarks > 0 ? Math.round((marksObtained / totalMaxMarks) * 100) : 0;
      const grade = this.computeGrade(scorePct);

      const resultReport = {
        id: exam.id,
        date: new Date().toISOString().split('T')[0],
        timestamp: Date.now(),
        title: exam.title,
        subject: exam.subject,
        mode: exam.mode,
        marksScored: marksObtained,
        maxMarks: totalMaxMarks,
        percentage: scorePct,
        grade,
        correctCount,
        wrongCount,
        unattemptedCount,
        timeTakenSeconds: exam.totalSeconds - exam.secondsRemaining,
        sectionBreakdown,
        isAutoSubmit,
        questions: exam.questions
      };

      // 1. Save to Quiz Results store (syncs with dashboard-engine.js)
      this.saveQuizResult(resultReport);

      // 2. Log detected weaknesses
      weakTopicsDetected.forEach(wt => {
        this.logWeakTopic(wt.subject, wt.chapter, wt.chapterId, wt.topic, wt.scorePct);
      });

      // 3. Clear active exam
      this.clearExamState();

      // 4. Dispatch result events
      window.dispatchEvent(new CustomEvent('gurustudy:quiz-completed', { detail: { result: resultReport } }));
      window.dispatchEvent(new CustomEvent('gurustudy:exam-completed', { detail: { result: resultReport } }));

      // 5. Award XP in gamification engine if available
      if (typeof window !== 'undefined' && window.guruGamification && typeof window.guruGamification.addXP === 'function') {
        const xp = Math.min(250, Math.max(50, Math.round(marksObtained * 10)));
        window.guruGamification.addXP(xp, `Completed ${exam.title} (${scorePct}%)`);
      }

      // 6. Log to dashboard history
      if (typeof window !== 'undefined' && window.GuruDashboard && typeof window.GuruDashboard.logLearningEvent === 'function') {
        window.GuruDashboard.logLearningEvent({
          type: 'TEST_COMPLETED',
          title: `Exam Completed: ${exam.title}`,
          subject: exam.subject,
          detail: `Scored ${marksObtained}/${totalMaxMarks} (${scorePct}%) - Grade ${grade}`
        });
      }

      return resultReport;
    }

    computeGrade(pct) {
      if (pct >= 91) return 'A1';
      if (pct >= 81) return 'A2';
      if (pct >= 71) return 'B1';
      if (pct >= 61) return 'B2';
      if (pct >= 51) return 'C1';
      if (pct >= 41) return 'C2';
      if (pct >= 33) return 'D';
      return 'E';
    }

    saveQuizResult(report) {
      try {
        let list = [];
        const raw = localStorage.getItem(STORAGE_QUIZ_RESULTS);
        if (raw) list = JSON.parse(raw);
        list.unshift({
          id: report.id,
          date: report.date,
          subject: report.subject,
          title: report.title,
          marksScored: report.marksScored,
          maxMarks: report.maxMarks,
          percentage: report.percentage,
          grade: report.grade,
          type: 'MOCK_EXAM'
        });
        // Keep last 30
        list = list.slice(0, 30);
        localStorage.setItem(STORAGE_QUIZ_RESULTS, JSON.stringify(list));
      } catch (e) {
        console.warn("Error saving quiz result:", e);
      }
    }

    /* -----------------------------------------------------------------------
       D. INTELLIGENT WEAKNESS DETECTION & REMEDIATION
       ----------------------------------------------------------------------- */

    getWeakTopics() {
      try {
        const raw = localStorage.getItem(STORAGE_WEAK_TOPICS);
        if (raw) {
          const list = JSON.parse(raw);
          if (Array.isArray(list) && list.length > 0) return list;
        }
      } catch (e) {
        console.warn("Error reading weak topics:", e);
      }

      // Default initial diagnostic items
      return [
        {
          id: "wt_trig_id",
          subject: "Mathematics",
          chapter: "Introduction to Trigonometry",
          chapterId: "maths_8",
          topic: "Trigonometric Identities & Substitution",
          scorePct: 50,
          dateLogged: "2026-11-20",
          remedialStatus: "NEEDS_PRACTICE"
        },
        {
          id: "wt_light_conv",
          subject: "Science",
          chapter: "Light - Reflection and Refraction",
          chapterId: "science_9",
          topic: "Lens Formula & Sign Conventions",
          scorePct: 55,
          dateLogged: "2026-11-21",
          remedialStatus: "NEEDS_PRACTICE"
        }
      ];
    }

    logWeakTopic(subject, chapter, chapterId, topic, scorePct) {
      if (scorePct >= 70) return; // Only log below 70% threshold
      try {
        const current = this.getWeakTopics();
        const existingIdx = current.findIndex(w =>
          w.chapter.toLowerCase() === (chapter || '').toLowerCase() ||
          (w.topic && w.topic.toLowerCase() === (topic || '').toLowerCase())
        );

        const entry = {
          id: `wt_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
          subject,
          chapter,
          chapterId: chapterId || this.inferChapterId(subject, chapter),
          topic: topic || chapter,
          scorePct: Math.round(scorePct),
          dateLogged: new Date().toISOString().split('T')[0],
          remedialStatus: "NEEDS_PRACTICE"
        };

        if (existingIdx >= 0) {
          current[existingIdx].scorePct = Math.round(scorePct);
          current[existingIdx].dateLogged = entry.dateLogged;
        } else {
          current.unshift(entry);
        }

        // Keep top 15
        const trimmed = current.slice(0, 15);
        localStorage.setItem(STORAGE_WEAK_TOPICS, JSON.stringify(trimmed));
        window.dispatchEvent(new CustomEvent('gurustudy:weak-topics-updated', { detail: { topics: trimmed } }));
      } catch (e) {
        console.warn("Error saving weak topic:", e);
      }
    }

    resolveWeakTopic(topicId) {
      try {
        let current = this.getWeakTopics();
        current = current.filter(w => w.id !== topicId);
        localStorage.setItem(STORAGE_WEAK_TOPICS, JSON.stringify(current));
        window.dispatchEvent(new CustomEvent('gurustudy:weak-topics-updated', { detail: { topics: current } }));
      } catch (e) {
        console.warn("Error resolving weak topic:", e);
      }
    }

    inferChapterId(subj, chapName) {
      const name = (chapName || '').toLowerCase();
      if (name.includes('real')) return 'maths_1';
      if (name.includes('poly')) return 'maths_2';
      if (name.includes('linear')) return 'maths_3';
      if (name.includes('quad')) return 'maths_4';
      if (name.includes('progress') || name.includes('ap')) return 'maths_5';
      if (name.includes('trigo')) return 'maths_8';
      if (name.includes('chemical')) return 'science_1';
      if (name.includes('acid')) return 'science_2';
      if (name.includes('life')) return 'science_5';
      if (name.includes('light')) return 'science_9';
      if (name.includes('elect')) return 'science_11';
      return 'maths_1';
    }

    /* -----------------------------------------------------------------------
       E. 7-PILLAR REVISION SYSTEM DATA ACCESS
       ----------------------------------------------------------------------- */

    /**
     * Pillar 1: Daily Revision Queue
     */
    getDailyRevisionQueue() {
      // Pulls today's scheduled topics from TimetableEngine
      let todaySchedule = [];
      if (typeof window !== 'undefined' && window.GuruTimetable && typeof window.GuruTimetable.getTodaySchedule === 'function') {
        todaySchedule = window.GuruTimetable.getTodaySchedule() || [];
      }

      // Build rapid flashcard items
      return todaySchedule.map(slot => ({
        subject: slot.subject,
        chapter: slot.chapter,
        activity: slot.activity,
        flashcard: `Rapid Check: Summarize the top 3 formulas or concepts from ${slot.chapter} (${slot.subject}).`,
        targetMinutes: 15
      }));
    }

    /**
     * Pillar 2: Weekly Revision Queue (Sunday Queue)
     */
    getWeeklyRevisionQueue() {
      let queue = [];
      if (typeof window !== 'undefined' && window.guruSpacedRevision && typeof window.guruSpacedRevision.getAllQueue === 'function') {
        queue = window.guruSpacedRevision.getAllQueue() || [];
      }
      return queue.filter(item => !item.completed);
    }

    /**
     * Pillar 5: Formulas Vault
     */
    getFormulas(filterSubj = 'all', searchQuery = '') {
      let list = [...this.formulaDeck];
      if (filterSubj !== 'all') {
        list = list.filter(f => f.subject.toLowerCase().includes(filterSubj.toLowerCase()));
      }
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        list = list.filter(f =>
          f.title.toLowerCase().includes(q) ||
          f.formula.toLowerCase().includes(q) ||
          f.notes.toLowerCase().includes(q)
        );
      }
      return list;
    }

    /**
     * Pillar 6: Important Definitions
     */
    getDefinitions(filterCategory = 'all', searchQuery = '') {
      let list = [...this.definitions];
      if (filterCategory !== 'all') {
        list = list.filter(d => d.subject.toLowerCase().includes(filterCategory.toLowerCase()) || d.category.toLowerCase().includes(filterCategory.toLowerCase()));
      }
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        list = list.filter(d =>
          d.term.toLowerCase().includes(q) ||
          d.definition.toLowerCase().includes(q)
        );
      }
      return list;
    }

    /**
     * Pillar 7: Last-Minute Cheat Sheets
     */
    getCheatSheets() {
      return this.cheatSheets;
    }
  }

  // Export globally
  const engine = new GuruExamEngine();
  if (typeof window !== 'undefined') {
    window.GuruExamEngine = engine;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { GuruExamEngine, CBSE_EXAM_BANK, CBSE_DEFINITIONS, CBSE_FORMULA_DECK };
  }
})();
