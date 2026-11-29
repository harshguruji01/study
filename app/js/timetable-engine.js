/**
 * GuruStudy - 88-Day Deterministic NCERT Timetable Engine
 * Date Range: 20 November 2026 to 15 February 2027 (88 Days)
 * 75 Working Days (5.0 Hours) + 13 Sundays (6.5 Hours with AI Code 417)
 * Author: HarshGuruJi (contact@webguruji.online)
 */

class TimetableEngine {
  constructor() {
    this.startDate = new Date(2026, 10, 20); // 20 Nov 2026 (Month is 0-indexed)
    this.endDate = new Date(2027, 1, 15);   // 15 Feb 2027
    this.totalDays = 88;
  }

  /**
   * Format Date to YYYY-MM-DD in local time
   */
  formatDateKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  /**
   * Determine the 3 curriculum phases
   */
  getPhaseForDay(dayIndex) {
    if (dayIndex <= 50) {
      return {
        phase: 1,
        name: 'Phase 1: Deep NCERT Concepts & Mastery',
        badge: 'Foundation & Concepts (Days 1–50)',
        color: '#3B82F6'
      };
    } else if (dayIndex <= 75) {
      return {
        phase: 2,
        name: 'Phase 2: Question Bank & Exemplar Revision',
        badge: 'Exemplar & PYQs (Days 51–75)',
        color: '#10B981'
      };
    } else {
      return {
        phase: 3,
        name: 'Phase 3: High-Yield Revision & Pre-Board Mocks',
        badge: 'Pre-Board Marathon (Days 76–88)',
        color: '#F59E0B'
      };
    }
  }

  /**
   * Convert 24-hr time string "HH:MM" to 12-hr with AM/PM
   */
  formatTime12(timeStr) {
    const [hStr, mStr] = timeStr.split(':');
    let h = parseInt(hStr, 10);
    const m = parseInt(mStr, 10);
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12;
    h = h ? h : 12;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')} ${ampm}`;
  }

  /**
   * Add minutes to "HH:MM" string and return new "HH:MM" string
   */
  addMinutes(timeStr, minsToAdd) {
    const [h, m] = timeStr.split(':').map(Number);
    const totalMins = (h * 60 + m + minsToAdd) % (24 * 60);
    const newH = Math.floor(totalMins / 60);
    const newM = totalMins % 60;
    return `${String(newH).padStart(2, '0')}:${String(newM).padStart(2, '0')}`;
  }

  /**
   * Generate structured study slots based on start time and day type
   */
  generateSlots(startTime = '16:00', isSunday = false, secondLang = 'Hindi Course A', dayOfWeek = 'Friday', aiEnabled = true) {
    const slots = [];
    let currentTime = startTime;

    if (!isSunday) {
      // -------------------------------------------------------------
      // MON–SAT WORKING DAY: 5.0 HOURS (300 MINS)
      // Slot 1: Mathematics (120m)
      // Slot 2: Science (90m)
      // Slot 3: Social Science (60m)
      // Slot 4: Language (30m) - Mon/Wed/Fri: English, Tue/Thu/Sat: Hindi
      // -------------------------------------------------------------
      const langChoice = (dayOfWeek === 'Monday' || dayOfWeek === 'Wednesday' || dayOfWeek === 'Friday')
        ? 'English'
        : secondLang;

      // Slot 1: Mathematics
      const mathEnd = this.addMinutes(currentTime, 120);
      slots.push({
        id: 'slot_1_maths',
        subject: 'Mathematics',
        icon: '📐',
        color: '#3B82F6',
        durationMinutes: 120,
        startTime: currentTime,
        endTime: mathEnd,
        displayTime: `${this.formatTime12(currentTime)} – ${this.formatTime12(mathEnd)}`,
        focusGoal: 'NCERT Examples, Solved Problems & In-Depth Concept Derivations'
      });
      currentTime = this.addMinutes(mathEnd, 10); // 10-minute break

      // Slot 2: Science
      const sciEnd = this.addMinutes(currentTime, 90);
      slots.push({
        id: 'slot_2_science',
        subject: 'Science',
        icon: '🔬',
        color: '#10B981',
        durationMinutes: 90,
        startTime: currentTime,
        endTime: sciEnd,
        displayTime: `${this.formatTime12(currentTime)} – ${this.formatTime12(sciEnd)}`,
        focusGoal: 'Physics / Chemistry / Biology Daily Rotation & Core Diagrams'
      });
      currentTime = this.addMinutes(sciEnd, 10); // 10-minute break

      // Slot 3: Social Science
      const sstEnd = this.addMinutes(currentTime, 60);
      slots.push({
        id: 'slot_3_sst',
        subject: 'Social Science',
        icon: '🌍',
        color: '#F59E0B',
        durationMinutes: 60,
        startTime: currentTime,
        endTime: sstEnd,
        displayTime: `${this.formatTime12(currentTime)} – ${this.formatTime12(sstEnd)}`,
        focusGoal: 'History / Geography / Civics / Economics Case Studies & Timelines'
      });
      currentTime = this.addMinutes(sstEnd, 10); // 10-minute break

      // Slot 4: Language
      const langEnd = this.addMinutes(currentTime, 30);
      slots.push({
        id: 'slot_4_lang',
        subject: langChoice,
        icon: langChoice === 'English' ? '📖' : '🪔',
        color: '#EC4899',
        durationMinutes: 30,
        startTime: currentTime,
        endTime: langEnd,
        displayTime: `${this.formatTime12(currentTime)} – ${this.formatTime12(langEnd)}`,
        focusGoal: langChoice === 'English' ? 'Grammar, Analytical Paragraph & Literature Prose' : 'क्षितिज/स्पर्श गद्य, पद्य एवं व्यावहारिक व्याकरण'
      });

    } else {
      // -------------------------------------------------------------
      // SUNDAY SPECIAL BOOST: 6.5 HOURS (390 MINS)
      // Slot 1: Mathematics (120m) - Weekly Test & Weak Concept Revision
      // Slot 2: Science (120m) - Marathon, Chemical Equations & Numericals
      // Slot 3: Social Science (90m) - Map Work & 5-Mark Long Answers
      // Slot 4: Language (30m) - Writing Skills & Unseen Passage
      // Slot 5: Artificial Intelligence (30m) - Code 417 Chapter
      // -------------------------------------------------------------
      
      // Slot 1: Maths Marathon
      const mathEnd = this.addMinutes(currentTime, 120);
      slots.push({
        id: 'slot_sun_maths',
        subject: 'Mathematics',
        icon: '📐',
        color: '#3B82F6',
        durationMinutes: 120,
        startTime: currentTime,
        endTime: mathEnd,
        displayTime: `${this.formatTime12(currentTime)} – ${this.formatTime12(mathEnd)}`,
        focusGoal: 'Sunday Weekly Chapter Test & Weak Concept Remediation'
      });
      currentTime = this.addMinutes(mathEnd, 10);

      // Slot 2: Science Marathon
      const sciEnd = this.addMinutes(currentTime, 120);
      slots.push({
        id: 'slot_sun_science',
        subject: 'Science',
        icon: '🔬',
        color: '#10B981',
        durationMinutes: 120,
        startTime: currentTime,
        endTime: sciEnd,
        displayTime: `${this.formatTime12(currentTime)} – ${this.formatTime12(sciEnd)}`,
        focusGoal: 'Physics Numericals, Ray Diagrams & Chemistry Balancing Drills'
      });
      currentTime = this.addMinutes(sciEnd, 10);

      // Slot 3: SST Marathon
      const sstEnd = this.addMinutes(currentTime, 90);
      slots.push({
        id: 'slot_sun_sst',
        subject: 'Social Science',
        icon: '🌍',
        color: '#F59E0B',
        durationMinutes: 90,
        startTime: currentTime,
        endTime: sstEnd,
        displayTime: `${this.formatTime12(currentTime)} – ${this.formatTime12(sstEnd)}`,
        focusGoal: 'Official CBSE Map Work & 5-Mark Structured Answer Writing'
      });
      currentTime = this.addMinutes(sstEnd, 10);

      // Slot 4: Language Master
      const langEnd = this.addMinutes(currentTime, 30);
      slots.push({
        id: 'slot_sun_lang',
        subject: 'English & Hindi Writing Skills',
        icon: '✍️',
        color: '#EC4899',
        durationMinutes: 30,
        startTime: currentTime,
        endTime: langEnd,
        displayTime: `${this.formatTime12(currentTime)} – ${this.formatTime12(langEnd)}`,
        focusGoal: 'Letter Writing, Analytical Paragraphs & Formal Composition'
      });
      currentTime = this.addMinutes(langEnd, 10);

      // Slot 5: Artificial Intelligence (Subject Code 417)
      if (aiEnabled) {
        const aiEnd = this.addMinutes(currentTime, 30);
        slots.push({
          id: 'slot_sun_ai',
          subject: 'Artificial Intelligence (Code 417)',
          icon: '🤖',
          color: '#8B5CF6',
          durationMinutes: 30,
          startTime: currentTime,
          endTime: aiEnd,
          displayTime: `${this.formatTime12(currentTime)} – ${this.formatTime12(aiEnd)}`,
          focusGoal: 'Sunday Special 1 Full Chapter: Python, Data Science, CV & Ethics'
        });
      }
    }

    return slots;
  }

  /**
   * Generate complete deterministic dataset for all 88 days
   */
  generateAll88Days(userProfile = {}) {
    const days = [];
    const startTime = userProfile.dailyStartTime || '16:00';
    const secondLang = userProfile.secondLanguage || 'Hindi Course A';
    const aiEnabled = userProfile.aiSundayEnabled !== false;

    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

    let sundayCounter = 0;
    const cur = new Date(this.startDate.getTime());

    for (let dayIndex = 1; dayIndex <= this.totalDays; dayIndex++) {
      const dayOfWeek = daysOfWeek[cur.getDay()];
      const isSunday = (dayOfWeek === 'Sunday');
      const dateKey = this.formatDateKey(cur);

      if (isSunday) {
        sundayCounter++;
      }

      const phaseInfo = this.getPhaseForDay(dayIndex);
      const targetHours = isSunday ? (aiEnabled ? 6.5 : 6.0) : 5.0;
      const targetMinutes = isSunday ? (aiEnabled ? 390 : 360) : 300;

      // Assign chapters dynamically
      const assignedTopics = this.getAssignedTopicsForDay(dayIndex, isSunday, sundayCounter, secondLang);

      // Generate exact time slots
      const slots = this.generateSlots(startTime, isSunday, secondLang, dayOfWeek, aiEnabled);

      // Attach specific assigned chapter to slots
      if (slots.length >= 1 && assignedTopics.maths) slots[0].assignedChapter = assignedTopics.maths;
      if (slots.length >= 2 && assignedTopics.science) slots[1].assignedChapter = assignedTopics.science;
      if (slots.length >= 3 && assignedTopics.sst) slots[2].assignedChapter = assignedTopics.sst;
      if (slots.length >= 4 && assignedTopics.language) slots[3].assignedChapter = assignedTopics.language;
      if (isSunday && slots.length >= 5 && assignedTopics.ai) slots[4].assignedChapter = assignedTopics.ai;

      days.push({
        dayIndex,
        date: dateKey,
        dayOfWeek,
        isSunday,
        sundayIndex: isSunday ? sundayCounter : null,
        formattedDate: `${cur.getDate()} ${months[cur.getMonth()]} ${cur.getFullYear()}`,
        shortDate: `${cur.getDate()} ${months[cur.getMonth()].substring(0, 3)}`,
        month: months[cur.getMonth()],
        year: cur.getFullYear(),
        phase: phaseInfo.phase,
        phaseName: phaseInfo.name,
        phaseBadge: phaseInfo.badge,
        targetHours,
        targetMinutes,
        assignedTopics,
        slots
      });

      // Advance one day
      cur.setDate(cur.getDate() + 1);
    }

    return days;
  }

  /**
   * Deterministically assigns micro-topics and chapters to each of the 88 days
   */
  getAssignedTopicsForDay(dayIndex, isSunday, sundayCount, secondLang) {
    if (typeof GURU_SYLLABUS === 'undefined') {
      return {
        maths: `Mathematics Session (Day ${dayIndex})`,
        science: `Science Session (Day ${dayIndex})`,
        sst: `Social Science Session (Day ${dayIndex})`,
        language: `Language Revision (Day ${dayIndex})`,
        ai: isSunday ? `AI Unit ${sundayCount}` : null
      };
    }

    const mathsChapters = GURU_SYLLABUS.subjects.maths.chapters;
    const scienceChapters = GURU_SYLLABUS.subjects.science.chapters;
    const allSstChapters = [];
    GURU_SYLLABUS.subjects.sst.books.forEach(b => {
      b.chapters.forEach(c => allSstChapters.push(`${c.title} (${b.bookName.split(':')[0]})`));
    });

    const aiChapters = GURU_SYLLABUS.subjects.ai417.chapters;

    let mathsTopic, scienceTopic, sstTopic, langTopic, aiTopic = null;

    if (dayIndex <= 60) {
      // Phase 1: 1st Full NCERT Reading & Exercises
      const mIdx = (dayIndex - 1) % mathsChapters.length;
      mathsTopic = `Ch ${mathsChapters[mIdx].no}: ${mathsChapters[mIdx].title} (NCERT Reading & Exercises)`;

      const sIdx = (dayIndex - 1) % scienceChapters.length;
      scienceTopic = `Ch ${scienceChapters[sIdx].no}: ${scienceChapters[sIdx].title} (${scienceChapters[sIdx].branch} Concepts)`;

      const sstIdx = (dayIndex - 1) % allSstChapters.length;
      sstTopic = `Ch ${sstIdx + 1}: ${allSstChapters[sstIdx]} (In-Depth Case Study)`;

      langTopic = (dayIndex % 2 === 1)
        ? `English: Unit ${(Math.floor(dayIndex / 2) % 9) + 1} Literature & Vocabulary`
        : `${secondLang}: इकाई ${(Math.floor(dayIndex / 2) % 12) + 1} पाठ व्याख्या एवं प्रश्नोत्तर`;

    } else if (dayIndex <= 78) {
      // Phase 2: Sample Papers & PYQs
      const mIdx = (dayIndex - 61) % mathsChapters.length;
      mathsTopic = `Ch ${mathsChapters[mIdx].no}: ${mathsChapters[mIdx].title} (CBSE PYQs & Exemplar 4/5-markers)`;

      const sIdx = (dayIndex - 61) % scienceChapters.length;
      scienceTopic = `Ch ${scienceChapters[sIdx].no}: ${scienceChapters[sIdx].title} (High-Yield Assertion-Reason & Numericals)`;

      const sstIdx = (dayIndex - 61) % allSstChapters.length;
      sstTopic = `SST: ${allSstChapters[sstIdx]} (CBSE 5-Mark Answer Structuring)`;

      langTopic = `Board Pattern Sample Paper Questions & Creative Writing Drill`;

    } else {
      // Phase 3: Final Sprint & High Yield Formulas
      mathsTopic = `Maths Sprint: Fast Formula Revision, Geometry Theorems & Speed Mock Test`;
      scienceTopic = `Science Sprint: 25 Master Diagrams & All Chemistry Reaction Equations`;
      sstTopic = `SST Sprint: Complete 100% CBSE Map Work & Timeline Recall`;
      langTopic = `Language Sprint: Formal Formats, Notice Writing & Grammar Master Rulebook`;
    }

    if (isSunday) {
      const aiIdx = (sundayCount - 1) % aiChapters.length;
      const aiChap = aiChapters[aiIdx];
      aiTopic = `${aiChap.part}: ${aiChap.unit} (${aiChap.keyFocus})`;
    }

    return {
      maths: mathsTopic,
      science: scienceTopic,
      sst: sstTopic,
      language: langTopic,
      ai: aiTopic
    };
  }

  /**
   * Get specific day item matching today's date or specified date
   */
  getDayByDate(dateStr, userProfile = {}) {
    const allDays = this.generateAll88Days(userProfile);
    return allDays.find(d => d.date === dateStr) || allDays[0];
  }

  /**
   * Get day item by 1-based index (1 to 88)
   */
  getDayByIndex(dayIndex, userProfile = {}) {
    const allDays = this.generateAll88Days(userProfile);
    const idx = Math.max(1, Math.min(this.totalDays, dayIndex));
    return allDays[idx - 1];
  }

  /**
   * Alias for generateAll88Days
   */
  getAllDays(userProfile = {}) {
    return this.generateAll88Days(userProfile);
  }

  /**
   * Get convenient day schedule for dashboard
   */
  getDaySchedule(date = new Date(), userProfile = {}) {
    const dStr = typeof date === 'string' ? date : this.formatDateKey(date);
    const day = this.getDayByDate(dStr, userProfile);
    return {
      dayNumber: day.dayIndex,
      dateStr: day.date,
      formattedDate: day.formattedDate,
      isSunday: day.isSunday,
      totalHours: day.targetHours,
      phase: day.phaseName,
      phaseNumber: day.phase,
      schedule: day.slots.map((s, idx) => {
        let chTitle = '';
        if (s.assignedChapter) {
          chTitle = typeof s.assignedChapter === 'string' 
            ? s.assignedChapter 
            : (s.assignedChapter.title || s.assignedChapter.chapter || s.assignedChapter.unit || JSON.stringify(s.assignedChapter));
        } else {
          chTitle = s.chapter || s.focusGoal || s.subject;
        }
        const topic = s.topic || s.focusGoal || chTitle;
        const totalDuration = s.totalDuration || `${s.durationMinutes} mins`;
        const instructions = s.studyInstructions || this.getDefaultStudyInstructions(s.subject, s.durationMinutes, day.isSunday);
        return {
          slotIndex: idx,
          subject: s.subject,
          chapter: chTitle,
          topic: topic,
          startTime: s.startTime,
          endTime: s.endTime,
          durationMinutes: s.durationMinutes,
          totalDuration: totalDuration,
          studyInstructions: instructions,
          completionStatus: s.completionStatus || 'Pending',
          description: s.focusGoal || topic
        };
      })
    };
  }

  /**
   * High-yield CBSE Class 10 study instructions per subject
   */
  getDefaultStudyInstructions(subject = '', durationMinutes = 60, isSunday = false) {
    const s = (subject || '').toLowerCase();
    if (s.includes('math')) {
      return isSunday
        ? '1. Complete 45-minute timed chapter diagnostic test.\n2. Work through 5 tricky Exemplar problems.\n3. Verify formula derivations and record common errors in journal.'
        : '1. Read NCERT concept explanations & theorems.\n2. Solve in-text illustrative examples step-by-step on paper.\n3. Attempt prescribed exercise questions without consulting solutions.\n4. Note down doubtful questions for Sunday clarification.';
    }
    if (s.includes('science')) {
      return isSunday
        ? '1. Practice Ray Diagrams & Human Organ system drawings.\n2. Complete speed balancing drill for 10 chemical equations.\n3. Solve 5 application-based numericals on electricity and light.'
        : '1. Read theoretical concepts and definitions from NCERT.\n2. Understand chemical reactions & write balanced equations.\n3. Draw neatly labelled diagrams on rough paper.\n4. Complete in-text and chapter-end exercise questions.';
    }
    if (s.includes('social') || s.includes('sst')) {
      return isSunday
        ? '1. Locate and label all CBSE syllabus items on blank India maps.\n2. Structure two 5-mark long answers with introduction, points & conclusion.\n3. Revise timeline of Indian National Movement and global economics.'
        : '1. Memorize key historical dates, treaties and leaders.\n2. Summarize geographic definitions, resource classifications and data.\n3. Understand political institutions and democratic processes.\n4. Write down key points for 3-mark and 5-mark questions.';
    }
    if (s.includes('english')) {
      return isSunday
        ? '1. Attempt one unseen reading comprehension passage under 15-minute timer.\n2. Write one formal Letter to the Editor or Analytical Paragraph.\n3. Review poetic devices (metaphor, personification, alliteration).'
        : '1. Read chapter prose or poem summary and central idea.\n2. Review character traits, conflicts and underlying themes.\n3. Complete textbook questions and note new vocabulary words.\n4. Practice integrated grammar editing & gap filling.';
    }
    if (s.includes('hindi')) {
      return isSunday
        ? '1. अपठित गद्यांश एवं पद्यांश का गहन अभ्यास करें।\n2. एक औपचारिक/अनौपचारिक पत्र अथवा अनुच्छेद लेखन का अभ्यास करें।\n3. वाक्य रूपांतरण, वाच्य, पद-परिचय एवं अलंकार का त्वरित टेस्ट दें।'
        : '1. पाठ का सारांश, लेखक/कवि परिचय एवं कठिन शब्दार्थ पढ़ें।\n2. काव्यांश के भावार्थ एवं शिल्प सौंदर्य को समझें।\n3. पाठ्यपुस्तक के अभ्यास प्रश्नों के उत्तर अपनी उत्तर-पुस्तिका में लिखें।\n4. व्याकरणिक नियमों को उदाहरण सहित दोहराएं।';
    }
    if (s.includes('ai') || s.includes('artificial')) {
      return isSunday
        ? '1. Solve Confusion Matrix numericals: Accuracy, Precision, Recall, F1-Score.\n2. Practice Python data science libraries (NumPy, Matplotlib) snippets.\n3. Review 4Ws Problem Canvas and ethical considerations in AI.'
        : '1. Read CBSE Subject 417 unit theory and employability skills.\n2. Understand 3 domains of AI: Data, Computer Vision, and NLP.\n3. Review sample project cycle scenarios and case studies.';
    }
    return '1. Read prescribed NCERT textbook chapter thoroughly.\n2. Solve in-text questions and exercises independently.\n3. Create concise bullet-point summary notes for rapid revision.';
  }

  
  /* =========================================================================
     PROMPT 4: 77-DAY MASTER STUDY PLAN ENGINE (1 Dec 2026 – 15 Feb 2027)
     Study Priority: 1. Maths, 2. Science, 3. SST, 4. English, 5. Hindi, 6. AI
     ========================================================================= */

  getAssigned77Topics(dayIndex, isSunday, sundayCount, secondLang, mathsStream, isBuffer) {
    if (isBuffer) {
      return {
        mathsChapter: 'Buffer Day: Backlog Clearance & Tricky Problems',
        mathsFocus: 'Review missed problems, formula derivations & self-assessment',
        scienceChapter: 'Buffer Day: Diagrams & Chemical Equations Drill',
        scienceFocus: 'Re-attempt challenging practical questions & NCERT exemplar',
        sstChapter: 'Buffer Day: Map Work & Timeline Mastery',
        sstFocus: 'Consolidate History dates, geography maps & 5-mark answers',
        englishChapter: 'Buffer Day: Writing Skills & Vocabulary Polish',
        englishFocus: 'Practice Formal Letter to Editor & Analytical Paragraphs',
        hindiChapter: 'Buffer Day: व्याकरण एवं रचनात्मक लेखन अभ्यास',
        hindiFocus: 'रचना के आधार पर वाक्य रूपांतरण, पद परिचय व अनुच्छेद लेखन',
        aiChapter: 'Buffer Day: AI Project Cycle & Confusion Matrix Drill',
        aiFocus: 'Revise 4Ws canvas, Precision-Recall formulas & Python logic'
      };
    }

    const mathsList = [
      { no: 1, name: 'Real Numbers', focus: 'Fundamental Theorem of Arithmetic & Proof of Irrationality' },
      { no: 2, name: 'Polynomials', focus: 'Zeros & Coefficient Relationships, Quadratic Formation' },
      { no: 3, name: 'Linear Equations in Two Variables', focus: 'Elimination Method & Upstream/Downstream Numericals' },
      { no: 4, name: 'Quadratic Equations', focus: 'Sridharacharya Formula, Completing Square & Discriminant' },
      { no: 5, name: 'Arithmetic Progressions', focus: 'General Term an & Sum of n Terms Sn Derivations' },
      { no: 6, name: 'Triangles', focus: 'Basic Proportionality Theorem (BPT) Formal Proof & AA/SSS/SAS' },
      { no: 7, name: 'Coordinate Geometry', focus: 'Distance Formula & Section Formula (k:1 Ratio)' },
      { no: 8, name: 'Introduction to Trigonometry', focus: 'Standard Angles Table & Trigonometric Identities Proofs' },
      { no: 9, name: 'Applications of Trigonometry', focus: 'Heights and Distances 30°-45°-60° Double Triangles' },
      { no: 10, name: 'Circles', focus: 'Theorems 10.1 & 10.2 (Lengths of Tangents from External Point)' },
      { no: 11, name: 'Areas Related to Circles', focus: 'Area of Sector, Length of Arc & Segment Areas' },
      { no: 12, name: 'Surface Areas and Volumes', focus: 'Combination of Cylinder, Cone, Sphere & Hemisphere' },
      { no: 13, name: 'Statistics', focus: 'Grouped Mean, Mode & Median (3 Median = Mode + 2 Mean)' },
      { no: 14, name: 'Probability', focus: 'Classical Probability, 52-Card Deck & Complementary Events' }
    ];

    const scienceList = [
      { no: 1, name: 'Chemical Reactions & Equations', focus: 'Balancing Equations, Decomposition, Redox & Rancidity' },
      { no: 2, name: 'Acids, Bases and Salts', focus: 'pH Scale Everyday Life, Bleaching Powder & Plaster of Paris' },
      { no: 3, name: 'Metals and Non-Metals', focus: 'Ionic Bond Formation, Metallurgy: Roasting vs Calcination' },
      { no: 4, name: 'Carbon and its Compounds', focus: 'Covalent Bonding, Homologous Series, Saponification & Micelles' },
      { no: 5, name: 'Life Processes', focus: 'Nutrition, Respiration Pathways, Heart & Nephron Structure' },
      { no: 6, name: 'Control and Coordination', focus: 'Neuron, Reflex Arc, Human Brain & Endocrine Hormones' },
      { no: 7, name: 'How do Organisms Reproduce?', focus: 'Asexual Modes, Flower Fertilization & Contraception' },
      { no: 8, name: 'Heredity', focus: "Mendel's Monohybrid & Dihybrid Cross, Sex Determination" },
      { no: 9, name: 'Light – Reflection and Refraction', focus: 'Ray Diagrams, Mirror Formula, Snell Law & Lens Power' },
      { no: 10, name: 'Human Eye and Colourful World', focus: 'Myopia, Hypermetropia, Glass Prism & Atmospheric Refraction' },
      { no: 11, name: 'Electricity', focus: 'Ohm Law, Series vs Parallel Derivations & Joule Heating' },
      { no: 12, name: 'Magnetic Effects of Current', focus: 'Field Lines, Solenoid, Fleming Left Hand Rule & Earthing' },
      { no: 13, name: 'Our Environment', focus: '10% Energy Transfer Law, Biomagnification & Ozone Layer' }
    ];

    const sstList = [
      { name: 'The Rise of Nationalism in Europe (History)', focus: 'Napoleonic Code 1804, Vienna 1815 & Unification' },
      { name: 'Nationalism in India (History)', focus: 'Rowlatt Act, Jallianwala Bagh, Non-Cooperation & Salt March' },
      { name: 'The Making of a Global World (History)', focus: 'Pre-Modern Silk Routes & 19th Century Economy' },
      { name: 'Print Culture and the Modern World (History)', focus: 'Gutenberg Printing Press & Indian Print Revolution' },
      { name: 'Resources and Development (Geography)', focus: 'Alluvial, Black, Laterite Soil Classification & Conservation' },
      { name: 'Forest and Wildlife Resources (Geography)', focus: 'IUCN Categories, Chipko Movement & JFM' },
      { name: 'Water Resources (Geography)', focus: 'Multi-Purpose River Dams & Rainwater Harvesting Systems' },
      { name: 'Agriculture (Geography)', focus: 'Rabi, Kharif, Zaid, Food Crops & Institutional Reforms' },
      { name: 'Minerals and Energy Resources (Geography)', focus: 'Iron Ore Belts, Bauxite & Non-Conventional Energy' },
      { name: 'Manufacturing Industries (Geography)', focus: 'Agro vs Mineral Industries & Pollution Control' },
      { name: 'Lifelines of National Economy (Geography)', focus: 'Golden Quadrilateral, Railways & Major Sea Ports' },
      { name: 'Power Sharing (Civics)', focus: 'Belgium Accommodation vs Sri Lanka Majoritarianism' },
      { name: 'Federalism (Civics)', focus: 'Union/State/Concurrent Lists & 73rd/74th Decentralization' },
      { name: 'Gender, Religion and Caste (Civics)', focus: 'Feminist Movement, Secular State & Caste in Politics' },
      { name: 'Political Parties (Civics)', focus: 'Functions of Parties, National Party Criteria & Reforms' },
      { name: 'Outcomes of Democracy (Civics)', focus: 'Accountability, Legitimacy & Economic Inequalities' },
      { name: 'Development (Economics)', focus: 'Per Capita Income Limitations & UNDP Human Development Index' },
      { name: 'Sectors of the Indian Economy (Economics)', focus: 'Primary, Secondary, Tertiary & Disguised Unemployment' },
      { name: 'Money and Credit (Economics)', focus: 'Modern Currency, Terms of Credit, Formal vs Informal & SHGs' },
      { name: 'Globalisation and Indian Economy (Economics)', focus: 'MNCs, Foreign Trade, 1991 Liberalisation & WTO' }
    ];

    const engList = [
      'A Letter to God (Lencho Faith vs Irony)',
      'Nelson Mandela: Long Walk to Freedom',
      'Two Stories About Flying (His First Flight & Black Aeroplane)',
      'From the Diary of Anne Frank',
      'Glimpses of India (Goa, Coorg, Assam)',
      'Mijbil the Otter & Madam Rides the Bus',
      'The Sermon at Benares & The Proposal',
      'Dust of Snow, Fire and Ice, Tiger in the Zoo',
      'The Ball Poem, Amanda!, The Trees',
      'Footprints Without Feet Supplementary Units',
      'Formal Letter to Editor & Analytical Paragraph Writing',
      'Grammar: Reported Speech, Modals & Subject-Verb Agreement'
    ];

    const hinList = [
      'नेताजी का चश्मा (स्वयं प्रकाश - कैप्टन का देशप्रेम)',
      'बालगोबिन भगत (रामवृक्ष बेनीपुरी - कबीरपंथी साधना)',
      'लखनवी अंदाज़ (यशपाल - पतनशील सामंती व्यवस्था)',
      'एक कहानी यह भी (मन्नू भंडारी)',
      'सूरदास के पद (उद्धव-गोपी विरह एवं योग संदेश)',
      'राम-लक्ष्मण-परशुराम संवाद (तुलसीदास - वीर एवं रौद्र रस)',
      'आत्मकथ्य (जयशंकर प्रसाद - छायावादी भाव सौंदर्य)',
      'उत्साह एवं अट नहीं रही है (सूर्यकांत त्रिपाठी निराला)',
      'माता का अँचल एवं साना-साना हाथ जोड़ि (कृतिका)',
      'रचना के आधार पर वाक्य भेद एवं रूपांतरण',
      'वाच्य (कर्तृवाच्य, कर्मवाच्य, भाववाच्य) एवं पद परिचय',
      'रस के अंग व भेद एवं औपचारिक पत्र/अनुच्छेद लेखन'
    ];

    const aiList = [
      'AI Project Cycle: 4Ws Problem Canvas (Who, What, Where, Why)',
      'Data Acquisition: Data Features, Training vs Testing Split',
      'Data Exploration: Histograms, Boxplots & Scatter Plots',
      'Modelling: Rule-Based vs Learning-Based Approaches',
      'Supervised Learning: Classification vs Regression',
      'Unsupervised Learning: Clustering & Association',
      'Computer Vision: Pixels, RGB 0-255 & Object Detection Tasks',
      'Natural Language Processing: Text Normalization Pipeline',
      'NLP: Tokenization, Stopwords, Stemming vs Lemmatization',
      'NLP: Bag of Words (BoW) & Sentiment Analysis',
      'Evaluation: Confusion Matrix (TP, TN, FP Type I, FN Type II)',
      'Evaluation Metrics: Precision, Recall & F1-Score Formulas',
      'AI Ethics, Algorithmic Bias & Data Privacy Dilemmas'
    ];

    let mItem, sItem, sstItem, engItem, hinItem, aiItem;

    if (dayIndex <= 41) {
      // Phase 1 (Days 1–41): First Learning & NCERT Concept Mastery
      const mIdx = (dayIndex - 1) % mathsList.length;
      mItem = `Ch ${mathsList[mIdx].no}: ${mathsList[mIdx].name}`;
      const mFocus = `Phase 1 Learning: ${mathsList[mIdx].focus} (NCERT In-text & Exercises)`;

      const sIdx = (dayIndex - 1) % scienceList.length;
      sItem = `Ch ${scienceList[sIdx].no}: ${scienceList[sIdx].name}`;
      const sFocus = `Phase 1 Learning: ${scienceList[sIdx].focus} (Concepts & Activity Observations)`;

      const sstIdx = (dayIndex - 1) % sstList.length;
      sstItem = `${sstList[sstIdx].name}`;
      const sstFocus = `Phase 1 Learning: ${sstList[sstIdx].focus} (NCERT Reading & Key Dates)`;

      const engIdx = (dayIndex - 1) % engList.length;
      engItem = engList[engIdx];
      const engFocus = 'Detailed Chapter Reading, Character Analysis & Textbook Answers';

      const hinIdx = (dayIndex - 1) % hinList.length;
      hinItem = hinList[hinIdx];
      const hinFocus = 'गहन पाठ पाठन, कठिन शब्दार्थ, भावार्थ एवं अभ्यास प्रश्नोत्तर';

      const aiIdx = (dayIndex - 1) % aiList.length;
      aiItem = `AI Unit ${(aiIdx % 6) + 1}: ${aiList[aiIdx]}`;
      const aiFocus = 'Theoretical & Practical Activity Preparation (Code 417)';

      return {
        mathsChapter: mItem,
        mathsFocus: mFocus,
        scienceChapter: sItem,
        scienceFocus: sFocus,
        sstChapter: sstItem,
        sstFocus: sstFocus,
        englishChapter: engItem,
        englishFocus: engFocus,
        hindiChapter: hinItem,
        hindiFocus: hinFocus,
        aiChapter: aiItem,
        aiFocus: aiFocus
      };
    } else if (dayIndex <= 62) {
      // Phase 2 (Days 42–62): Full Syllabus Revision & PYQs
      const mIdx = (dayIndex - 42) % mathsList.length;
      mItem = `Maths Revision: ${mathsList[mIdx].name}`;
      const mFocus = `Phase 2 Revision: CBSE 5-Year PYQs, Exemplar & High-Yield Numerical Problems`;

      const sIdx = (dayIndex - 42) % scienceList.length;
      sItem = `Science Revision: ${scienceList[sIdx].name}`;
      const sFocus = `Phase 2 Revision: Assertion-Reason, Balanced Reactions & Diagram Labeling`;

      const sstIdx = (dayIndex - 42) % sstList.length;
      sstItem = `SST Revision: ${sstList[sstIdx].name}`;
      const sstFocus = `Phase 2 Revision: 5-Mark Answer Writing Templates & Cause-Consequence Tables`;

      engItem = `English Revision: ${engList[(dayIndex - 42) % engList.length]}`;
      const engFocus = 'Extract-Based Questions, Literary Devices & Writing Formats';

      hinItem = `Hindi Revision: ${hinList[(dayIndex - 42) % hinList.length]}`;
      const hinFocus = 'काव्य सौंदर्य, व्याकरण प्रश्न बैंक एवं मॉडल उत्तर लेखन';

      aiItem = `AI Revision: ${aiList[(dayIndex - 42) % aiList.length]}`;
      const aiFocus = 'Evaluation Metrics Numericals & Confusion Matrix Case Studies';

      return {
        mathsChapter: mItem,
        mathsFocus: mFocus,
        scienceChapter: sItem,
        scienceFocus: sFocus,
        sstChapter: sstItem,
        sstFocus: sstFocus,
        englishChapter: engItem,
        englishFocus: engFocus,
        hindiChapter: hinItem,
        hindiFocus: hinFocus,
        aiChapter: aiItem,
        aiFocus: aiFocus
      };
    } else {
      // Phase 3 (Days 63–77): Pre-Board Mocks & Final Sprint
      const dayOffset = dayIndex - 63;
      mItem = `Maths Pre-Board Sprint: Mock Paper ${Math.floor(dayOffset / 3) + 1} & Geometry Theorems`;
      const mFocus = 'Time-Bound 3-Hour Board Mock Paper & Formula Rapid Recall';

      sItem = `Science Pre-Board Sprint: 25 Master Diagrams & Balanced Reaction Equations`;
      const sFocus = 'Complete Physics Numericals, Chemistry Color Changes & Biology Pathways';

      sstItem = `SST Pre-Board Sprint: 100% CBSE Map Work & Timeline Flashcards`;
      const sstFocus = 'Nationalism in India Maps, Major Dams, Soil Belts & Sea Ports';

      engItem = 'English Sprint: Formal Letter Formats, Analytical Paragraphs & Grammar Rules';
      const engFocus = 'Speed Reading Comprehension Strategies & Error Correction Drills';

      hinItem = 'Hindi Sprint: व्याकरण मास्टरशीट, अपठित गद्यांश एवं रचनात्मक लेखन';
      const hinFocus = 'समय प्रबंधन, शुद्ध वर्तनी एवं परीक्षा उपयोगी मॉडल उत्तर';

      aiItem = 'AI Sprint: Sample Paper Marathon, Project Cycle Review & Ethics';
      const aiFocus = 'CBSE Official AI Sample Paper Solution & Key Concept Review';

      return {
        mathsChapter: mItem,
        mathsFocus: mFocus,
        scienceChapter: sItem,
        scienceFocus: sFocus,
        sstChapter: sstItem,
        sstFocus: sstFocus,
        englishChapter: engItem,
        englishFocus: engFocus,
        hindiChapter: hinItem,
        hindiFocus: hinFocus,
        aiChapter: aiItem,
        aiFocus: aiFocus
      };
    }
  }

  generate77DayPlan(userProfile = {}) {
    const secondLang = userProfile.secondLanguage || 'Hindi Course A';
    const mathsStream = userProfile.mathsStream || 'Standard';
    const startDate = new Date(2026, 11, 1); // 1 Dec 2026 (Month is 0-indexed: 11 = Dec)
    const endDate = new Date(2027, 1, 15);   // 15 Feb 2027
    const days = [];
    const cur = new Date(startDate);
    let dayIndex = 1;
    let sundayCount = 0;

    const bufferDays = [40, 41, 61, 62, 76, 77];

    while (cur <= endDate) {
      const dateStr = this.formatDateKey(cur);
      const isSunday = cur.getDay() === 0;
      if (isSunday) sundayCount++;

      const isBuffer = bufferDays.includes(dayIndex);

      let phaseNumber, phaseName, phaseBadge, phaseColor, phaseGoal;
      if (dayIndex <= 41) {
        phaseNumber = 1;
        phaseName = 'Phase 1: Deep NCERT Concepts & Detailed Notes';
        phaseBadge = 'Phase 1 (1 Dec – 10 Jan)';
        phaseColor = '#3B82F6';
        phaseGoal = 'Complete first learning of all prescribed chapters, study every topic, prepare detailed notes, complete NCERT exercises.';
      } else if (dayIndex <= 62) {
        phaseNumber = 2;
        phaseName = 'Phase 2: Full Syllabus Revision, PYQs & Worksheets';
        phaseBadge = 'Phase 2 (11 Jan – 31 Jan)';
        phaseColor = '#10B981';
        phaseGoal = 'Complete pending notes, first full syllabus revision, important questions, practice worksheets, weak chapter improvement.';
      } else {
        phaseNumber = 3;
        phaseName = 'Phase 3: Pre-Board Mocks & Final Sprint';
        phaseBadge = 'Phase 3 (1 Feb – 15 Feb)';
        phaseColor = '#F59E0B';
        phaseGoal = 'Full-length mock examinations, previous-year question practice, formula revision, map practice, grammar revision, final chapter revision.';
      }

      const targetMinutes = isSunday ? 440 : 330;
      const totalHours = isSunday ? 7.33 : 5.5;

      const assigned = this.getAssigned77Topics(dayIndex, isSunday, sundayCount, secondLang, mathsStream, isBuffer);

      let slots = [];
      if (isSunday) {
        slots = [
          {
            index: 0,
            subject: 'Mathematics',
            chapter: assigned.mathsChapter,
            topic: assigned.mathsFocus,
            focusGoal: assigned.mathsFocus,
            startTime: '09:00',
            endTime: '11:00',
            durationMinutes: 120,
            totalDuration: '120 mins',
            studyInstructions: this.getDefaultStudyInstructions('Mathematics', 120, true),
            completionStatus: 'Pending',
            breakAfterMinutes: 15,
            icon: '📐',
            color: '#3B82F6'
          },
          {
            index: 1,
            subject: 'Science',
            chapter: assigned.scienceChapter,
            topic: assigned.scienceFocus,
            focusGoal: assigned.scienceFocus,
            startTime: '11:15',
            endTime: '12:55',
            durationMinutes: 100,
            totalDuration: '100 mins',
            studyInstructions: this.getDefaultStudyInstructions('Science', 100, true),
            completionStatus: 'Pending',
            breakAfterMinutes: 75,
            icon: '🔬',
            color: '#10B981'
          },
          {
            index: 2,
            subject: 'Social Science',
            chapter: assigned.sstChapter,
            topic: assigned.sstFocus,
            focusGoal: assigned.sstFocus,
            startTime: '14:10',
            endTime: '15:40',
            durationMinutes: 90,
            totalDuration: '90 mins',
            studyInstructions: this.getDefaultStudyInstructions('Social Science', 90, true),
            completionStatus: 'Pending',
            breakAfterMinutes: 20,
            icon: '🌍',
            color: '#F59E0B'
          },
          {
            index: 3,
            subject: 'English',
            chapter: assigned.englishChapter,
            topic: assigned.englishFocus,
            focusGoal: assigned.englishFocus,
            startTime: '16:00',
            endTime: '16:50',
            durationMinutes: 50,
            totalDuration: '50 mins',
            studyInstructions: this.getDefaultStudyInstructions('English', 50, true),
            completionStatus: 'Pending',
            breakAfterMinutes: 10,
            icon: '📚',
            color: '#8B5CF6'
          },
          {
            index: 4,
            subject: secondLang.includes('Course B') ? 'Hindi Course B' : 'Hindi Course A',
            chapter: assigned.hindiChapter,
            topic: assigned.hindiFocus,
            focusGoal: assigned.hindiFocus,
            startTime: '17:00',
            endTime: '17:50',
            durationMinutes: 50,
            totalDuration: '50 mins',
            studyInstructions: this.getDefaultStudyInstructions('Hindi', 50, true),
            completionStatus: 'Pending',
            breakAfterMinutes: 10,
            icon: '🇮🇳',
            color: '#EC4899'
          },
          {
            index: 5,
            subject: 'Artificial Intelligence',
            chapter: assigned.aiChapter,
            topic: assigned.aiFocus,
            focusGoal: assigned.aiFocus,
            startTime: '18:00',
            endTime: '18:30',
            durationMinutes: 30,
            totalDuration: '30 mins',
            studyInstructions: this.getDefaultStudyInstructions('Artificial Intelligence', 30, true),
            completionStatus: 'Pending',
            breakAfterMinutes: 0,
            icon: '🤖',
            color: '#06B6D4'
          }
        ];
      } else {
        slots = [
          {
            index: 0,
            subject: 'Mathematics',
            chapter: assigned.mathsChapter,
            topic: assigned.mathsFocus,
            focusGoal: assigned.mathsFocus,
            startTime: '16:30',
            endTime: '18:00',
            durationMinutes: 90,
            totalDuration: '90 mins',
            studyInstructions: this.getDefaultStudyInstructions('Mathematics', 90, false),
            completionStatus: 'Pending',
            breakAfterMinutes: 15,
            icon: '📐',
            color: '#3B82F6'
          },
          {
            index: 1,
            subject: 'Science',
            chapter: assigned.scienceChapter,
            topic: assigned.scienceFocus,
            focusGoal: assigned.scienceFocus,
            startTime: '18:15',
            endTime: '19:30',
            durationMinutes: 75,
            totalDuration: '75 mins',
            studyInstructions: this.getDefaultStudyInstructions('Science', 75, false),
            completionStatus: 'Pending',
            breakAfterMinutes: 15,
            icon: '🔬',
            color: '#10B981'
          },
          {
            index: 2,
            subject: 'Social Science',
            chapter: assigned.sstChapter,
            topic: assigned.sstFocus,
            focusGoal: assigned.sstFocus,
            startTime: '19:45',
            endTime: '20:45',
            durationMinutes: 60,
            totalDuration: '60 mins',
            studyInstructions: this.getDefaultStudyInstructions('Social Science', 60, false),
            completionStatus: 'Pending',
            breakAfterMinutes: 45,
            icon: '🌍',
            color: '#F59E0B'
          },
          {
            index: 3,
            subject: 'English',
            chapter: assigned.englishChapter,
            topic: assigned.englishFocus,
            focusGoal: assigned.englishFocus,
            startTime: '21:30',
            endTime: '22:10',
            durationMinutes: 40,
            totalDuration: '40 mins',
            studyInstructions: this.getDefaultStudyInstructions('English', 40, false),
            completionStatus: 'Pending',
            breakAfterMinutes: 5,
            icon: '📚',
            color: '#8B5CF6'
          },
          {
            index: 4,
            subject: secondLang.includes('Course B') ? 'Hindi Course B' : 'Hindi Course A',
            chapter: assigned.hindiChapter,
            topic: assigned.hindiFocus,
            focusGoal: assigned.hindiFocus,
            startTime: '22:15',
            endTime: '22:50',
            durationMinutes: 35,
            totalDuration: '35 mins',
            studyInstructions: this.getDefaultStudyInstructions('Hindi', 35, false),
            completionStatus: 'Pending',
            breakAfterMinutes: 5,
            icon: '🇮🇳',
            color: '#EC4899'
          },
          {
            index: 5,
            subject: 'Artificial Intelligence',
            chapter: assigned.aiChapter,
            topic: assigned.aiFocus,
            focusGoal: assigned.aiFocus,
            startTime: '22:55',
            endTime: '23:15',
            durationMinutes: 20,
            totalDuration: '20 mins',
            studyInstructions: this.getDefaultStudyInstructions('Artificial Intelligence', 20, false),
            completionStatus: 'Pending',
            breakAfterMinutes: 0,
            icon: '🤖',
            color: '#06B6D4'
          }
        ];
      }

      days.push({
        dayNumber: dayIndex,
        dayIndex,
        date: dateStr,
        formattedDate: cur.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' }),
        shortDate: cur.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
        dayOfWeek: cur.toLocaleDateString('en-IN', { weekday: 'long' }),
        isSunday,
        isBufferDay: isBuffer,
        phaseNumber,
        phaseName,
        phaseBadge,
        phaseColor,
        phaseGoal,
        targetHours: totalHours,
        totalHours: isSunday ? '7h 20m' : '5h 30m',
        targetMinutes,
        assignedTopics: assigned,
        schedule: slots,
        slots,
        sundayFocus: isSunday ? {
          weeklyRevision: 'Synthesize all formulas & concepts learned from Monday to Saturday',
          chapterTest: 'Take timed 45-minute chapter diagnostic quiz on active chapters',
          pendingNotes: 'Complete topic coverage checklist and fill handwritten notes gaps',
          weakTopicDrill: 'Review marked bookmarks and solve 5 difficult Exemplar questions',
          performanceAnalysis: 'Check GuruStudy accuracy percentage & update streak log'
        } : null
      });

      cur.setDate(cur.getDate() + 1);
      dayIndex++;
    }

    return days;
  }

  get77DayPlan(userProfile = {}) {
    return this.generate77DayPlan(userProfile);
  }

  recalculate77DayPlan(missedDayIndices = [], userProfile = {}) {
    const basePlan = this.generate77DayPlan(userProfile);
    if (!Array.isArray(missedDayIndices) || missedDayIndices.length === 0) {
      return basePlan;
    }

    const missedTasks = [];
    missedDayIndices.forEach(dIdx => {
      const found = basePlan.find(d => d.dayIndex === dIdx);
      if (found && !found.isBufferDay) {
        found.slots.forEach(s => {
          missedTasks.push({
            originalDay: dIdx,
            subject: s.subject,
            chapter: s.chapter,
            focusGoal: s.focusGoal,
            durationMinutes: s.durationMinutes
          });
        });
      }
    });

    if (missedTasks.length === 0) return basePlan;

    const bufferDays = basePlan.filter(d => d.isBufferDay);
    let taskPointer = 0;

    bufferDays.forEach(bDay => {
      if (taskPointer >= missedTasks.length) return;
      bDay.isRescheduledCatchUp = true;
      bDay.catchUpTasks = [];

      bDay.slots.forEach(slot => {
        if (taskPointer < missedTasks.length) {
          const task = missedTasks[taskPointer++];
          slot.chapter = `[Catch-Up] ${task.chapter}`;
          slot.focusGoal = `Reallocated from Day ${task.originalDay}: ${task.focusGoal}`;
          bDay.catchUpTasks.push(task);
        }
      });
    });

    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('gurustudy_recalculated_77_plan', JSON.stringify({
          timestamp: Date.now(),
          missedDayIndices,
          rescheduledCount: missedTasks.length
        }));
      }
    } catch (_) {}

    return basePlan;
  }

  /**
   * Three-State Streak Calculation Engine (Prompt Requirement 2)
   * Window: 20 November 2026 to 15 February 2027 (88 Days)
   */
  calculateMissionStreak(customDate = null, currentStudyStreak = 0) {
    const today = customDate ? (customDate instanceof Date ? customDate : new Date(customDate)) : new Date();
    const todayZero = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const startZero = new Date(2026, 10, 20); // 20 Nov 2026
    const endZero = new Date(2027, 1, 15, 23, 59, 59); // 15 Feb 2027
    const MS_PER_DAY = 1000 * 60 * 60 * 24;

    if (todayZero < startZero) {
      const diffDays = Math.max(1, Math.ceil((startZero.getTime() - todayZero.getTime()) / MS_PER_DAY));
      return {
        phase: 'BEFORE_MISSION',
        streakDays: 0,
        totalMissionDays: 88,
        profileBadgeText: '⏳ Starts 20 Nov',
        homeHeaderText: diffDays <= 1 ? 'Starts Tomorrow (20 Nov)' : `Starts in ${diffDays} Days (20 Nov)`,
        statsPillText: '⏳ Starts 20 Nov',
        daysUntilStart: diffDays,
        daysElapsed: 0,
        daysRemaining: 88,
        isWarmupMode: true
      };
    } else if (todayZero > endZero) {
      const finalStreak = Math.min(88, Math.max(0, currentStudyStreak || 88));
      const badgeText = `🏆 Mission Completed • Final Streak: ${finalStreak}d / 88d`;
      return {
        phase: 'COMPLETED_MISSION',
        streakDays: finalStreak,
        totalMissionDays: 88,
        profileBadgeText: badgeText,
        homeHeaderText: badgeText,
        statsPillText: `🏆 Final Streak: ${finalStreak}d / 88d`,
        daysUntilStart: 0,
        daysElapsed: 88,
        daysRemaining: 0,
        isWarmupMode: false
      };
    } else {
      const diffDays = Math.floor((todayZero.getTime() - startZero.getTime()) / MS_PER_DAY);
      const dayIndex = Math.min(88, Math.max(1, diffDays + 1));
      const activeStreak = currentStudyStreak > 0 ? Math.min(dayIndex, currentStudyStreak) : dayIndex;
      const badgeText = `🔥 ${activeStreak}d / 88d Streak`;
      return {
        phase: 'ACTIVE_MISSION',
        streakDays: activeStreak,
        totalMissionDays: 88,
        profileBadgeText: badgeText,
        homeHeaderText: badgeText,
        statsPillText: badgeText,
        daysUntilStart: 0,
        daysElapsed: dayIndex,
        daysRemaining: Math.max(0, 88 - dayIndex),
        isWarmupMode: false
      };
    }
  }
}

// Global instance
const guruTimetable = new TimetableEngine();

if (typeof window !== 'undefined') {
  window.GuruTimetable = guruTimetable;
  window.TimetableEngine = TimetableEngine;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { TimetableEngine, guruTimetable };
}
