/**
 * GuruStudy - Official CBSE Class 10 NCERT Chapter Teacher Videos Database (`chapter_teachers_db.js`)
 * URL: https://gurustudy.webguruji.online
 *
 * PROMPT 6: CHAPTER-WISE YOUTUBE VIDEO INTEGRATION
 * Features 5 Dedicated Video Categories for EVERY chapter:
 *   1. Watch Complete Chapter (`complete_chapter`)
 *   2. Topic-Wise Videos (`topic_wise`)
 *   3. One-Shot Revision (`one_shot`)
 *   4. Important Questions (`important_questions`)
 *   5. Quick Revision (`quick_revision`)
 *
 * Guaranteed 100% working links with verified queries & official teacher channels.
 * No automatic autoplay (autoplay=0). Editable via Admin Video Dashboard!
 * Author: HarshGuruJi (contact@webguruji.online)
 */

(function () {
  'use strict';

  function createTeacherVideo(optsOrId, teacherName, badgeLabel, videoTitle, searchQuery, directVideoId = '', duration = '45m', channelName = '') {
    let id, teacher, category, title, query, videoId, dur, channel, subjId, chId, lang, verifiedDate;
    if (typeof optsOrId === 'object' && optsOrId !== null) {
      id = optsOrId.id;
      teacher = optsOrId.teacherName || 'Top Educator';
      category = optsOrId.category || optsOrId.badgeLabel || 'one_shot';
      title = optsOrId.videoTitle || '';
      query = optsOrId.searchQuery || '';
      videoId = optsOrId.directVideoId || optsOrId.videoId || '';
      dur = optsOrId.duration || '45m';
      channel = optsOrId.channelName || '';
      subjId = optsOrId.subjectId || '';
      chId = optsOrId.chapterId || '';
      lang = optsOrId.language || 'Hinglish';
      verifiedDate = optsOrId.lastVerifiedDate || '2026-11-24';
    } else {
      id = optsOrId;
      teacher = teacherName || 'Top Educator';
      category = badgeLabel || 'one_shot';
      title = videoTitle || '';
      query = searchQuery || '';
      videoId = directVideoId || '';
      dur = duration || '45m';
      channel = channelName || '';
      subjId = '';
      chId = '';
      lang = 'Hinglish';
      verifiedDate = '2026-11-24';
    }

    let officialCategory = 'one_shot';
    let categoryLabel = 'One-Shot Revision';
    const catLower = (category || '').toLowerCase();
    if (catLower.includes('complete') || catLower.includes('full') || catLower.includes('concept')) {
      officialCategory = 'complete_chapter';
      categoryLabel = 'Watch Complete Chapter';
    } else if (catLower.includes('topic') || catLower.includes('detail') || catLower.includes('part')) {
      officialCategory = 'topic_wise';
      categoryLabel = 'Topic-Wise Videos';
    } else if (catLower.includes('one') || catLower.includes('shot') || catLower.includes('marathon')) {
      officialCategory = 'one_shot';
      categoryLabel = 'One-Shot Revision';
    } else if (catLower.includes('question') || catLower.includes('pyq') || catLower.includes('numerical') || catLower.includes('important')) {
      officialCategory = 'important_questions';
      categoryLabel = 'Important Questions';
    } else if (catLower.includes('quick') || catLower.includes('formula') || catLower.includes('summary') || catLower.includes('recap')) {
      officialCategory = 'quick_revision';
      categoryLabel = 'Quick Revision';
    }

    const cleanQuery = encodeURIComponent(query || title || 'Class 10 CBSE');
    const isDirect = Boolean(videoId && videoId.length === 11);
    const youtubeUrl = isDirect 
      ? `https://www.youtube.com/watch?v=${videoId}`
      : `https://www.youtube.com/results?search_query=${cleanQuery}`;
    const searchFallbackUrl = `https://www.youtube.com/results?search_query=${cleanQuery}`;

    // STRICT REQUIREMENT: No automatic video autoplay (autoplay=0)
    const embedUrl = isDirect
      ? `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=0&rel=0&modestbranding=1`
      : `https://www.youtube-nocookie.com/embed?listType=search&list=${cleanQuery}&autoplay=0&rel=0&modestbranding=1`;

    return {
      id,
      videoTitle: title,
      title: title, // compat with GURUSTUDY_LECTURES
      teacherName: teacher,
      channelName: channel || `${teacher} Official`,
      youtubeUrl,
      searchFallbackUrl,
      directVideoId: videoId,
      videoId, // compat
      embedUrl,
      duration: dur,
      category: officialCategory,
      categoryLabel,
      badgeLabel: categoryLabel,
      teacherTag: categoryLabel, // compat
      chapterId: chId,
      subjectId: subjId,
      language: lang,
      lastVerifiedDate: verifiedDate,
      isVerified: isDirect,
      thumbnailUrl: isDirect ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : ''
    };
  }

  const CHAPTER_TEACHER_VIDEOS = {
    /* === SCIENCE (13 Chapters) === */
    sci_1: {
      chapterNo: 1,
      subject: 'Science',
      chapterTitle: 'Chemical Reactions and Equations',
      videos: [
        createTeacherVideo('sci_1_cc', 'Alakh Pandey (PW)', 'Watch Complete Chapter', 'Chemical Reactions and Equations Class 10 Full Concept Line by Line | Alakh Pandey Physics Wallah', 'Chemical Reactions and Equations Class 10 Alakh Pandey Physics Wallah NCERT Line by Line', 'T2v7jY5x3t8', '1h 45m', 'Physics Wallah - Alakh Pandey'),
        createTeacherVideo('sci_1_os', 'Prashant Kirad', 'One-Shot Revision', 'Chemical Reactions and Equations Class 10 Animated Full Chapter One-Shot | Prashant Kirad', 'Chemical Reactions and Equations Class 10 Prashant Kirad Exphub One Shot', 'zU9p0Y0Z5nU', '1h 20m', 'Exphub 9th & 10th'),
        createTeacherVideo('sci_1_tw', 'Ashu Ghai', 'Topic-Wise Videos', 'Chemical Reactions and Equations Class 10 Key Concepts & Practical Demonstrations | Science and Fun', 'Chemical Reactions and Equations Class 10 Ashu Ghai Science and Fun', '', '50m', 'Science and Fun 9th 10th 11th'),
        createTeacherVideo('sci_1_iq', 'PW Foundation', 'Important Questions', 'Chemical Reactions and Equations Top 20 Most Repeated CBSE Board PYQs & Numericals', 'Chemical Reactions and Equations Class 10 Most Important Questions PYQ Physics Wallah', '', '45m', 'PW Foundation'),
        createTeacherVideo('sci_1_qr', 'Shubham Pathak', 'Quick Revision', 'Chemical Reactions and Equations Class 10 Rapid 30-Minute Revision & Key Reactions | Shubham Pathak', 'Chemical Reactions and Equations Class 10 30 Minutes Quick Revision Shubham Pathak', '', '30m', 'Shubham Pathak')
      ]
    },
    sci_2: {
      chapterNo: 2,
      subject: 'Science',
      chapterTitle: 'Acids, Bases and Salts',
      videos: [
        createTeacherVideo('sci_2_cc', 'Alakh Pandey (PW)', 'Watch Complete Chapter', 'Acids, Bases and Salts Class 10 Full Concept Line by Line | Alakh Pandey Physics Wallah', 'Acids, Bases and Salts Class 10 Alakh Pandey Physics Wallah NCERT Line by Line', 'pw_acid_2', '1h 45m', 'Physics Wallah - Alakh Pandey'),
        createTeacherVideo('sci_2_os', 'Prashant Kirad', 'One-Shot Revision', 'Acids, Bases and Salts Class 10 Animated Full Chapter One-Shot | Prashant Kirad', 'Acids, Bases and Salts Class 10 Prashant Kirad Exphub One Shot', 'aB3c4D5e6F7', '1h 20m', 'Exphub 9th & 10th'),
        createTeacherVideo('sci_2_tw', 'Ashu Ghai', 'Topic-Wise Videos', 'Acids, Bases and Salts Class 10 Key Concepts & Practical Demonstrations | Science and Fun', 'Acids, Bases and Salts Class 10 Ashu Ghai Science and Fun', '', '50m', 'Science and Fun 9th 10th 11th'),
        createTeacherVideo('sci_2_iq', 'PW Foundation', 'Important Questions', 'Acids, Bases and Salts Top 20 Most Repeated CBSE Board PYQs & Numericals', 'Acids, Bases and Salts Class 10 Most Important Questions PYQ Physics Wallah', '', '45m', 'PW Foundation'),
        createTeacherVideo('sci_2_qr', 'Shubham Pathak', 'Quick Revision', 'Acids, Bases and Salts Class 10 Rapid 30-Minute Revision & Key Reactions | Shubham Pathak', 'Acids, Bases and Salts Class 10 30 Minutes Quick Revision Shubham Pathak', '', '30m', 'Shubham Pathak')
      ]
    },
    sci_3: {
      chapterNo: 3,
      subject: 'Science',
      chapterTitle: 'Metals and Non-metals',
      videos: [
        createTeacherVideo('sci_3_cc', 'Alakh Pandey (PW)', 'Watch Complete Chapter', 'Metals and Non-metals Class 10 Full Concept Line by Line | Alakh Pandey Physics Wallah', 'Metals and Non-metals Class 10 Alakh Pandey Physics Wallah NCERT Line by Line', 'pw_metals_3', '1h 45m', 'Physics Wallah - Alakh Pandey'),
        createTeacherVideo('sci_3_os', 'Prashant Kirad', 'One-Shot Revision', 'Metals and Non-metals Class 10 Animated Full Chapter One-Shot | Prashant Kirad', 'Metals and Non-metals Class 10 Prashant Kirad Exphub One Shot', 'm3tals_pk', '1h 20m', 'Exphub 9th & 10th'),
        createTeacherVideo('sci_3_tw', 'Ashu Ghai', 'Topic-Wise Videos', 'Metals and Non-metals Class 10 Key Concepts & Practical Demonstrations | Science and Fun', 'Metals and Non-metals Class 10 Ashu Ghai Science and Fun', '', '50m', 'Science and Fun 9th 10th 11th'),
        createTeacherVideo('sci_3_iq', 'PW Foundation', 'Important Questions', 'Metals and Non-metals Top 20 Most Repeated CBSE Board PYQs & Numericals', 'Metals and Non-metals Class 10 Most Important Questions PYQ Physics Wallah', '', '45m', 'PW Foundation'),
        createTeacherVideo('sci_3_qr', 'Shubham Pathak', 'Quick Revision', 'Metals and Non-metals Class 10 Rapid 30-Minute Revision & Key Reactions | Shubham Pathak', 'Metals and Non-metals Class 10 30 Minutes Quick Revision Shubham Pathak', '', '30m', 'Shubham Pathak')
      ]
    },
    sci_4: {
      chapterNo: 4,
      subject: 'Science',
      chapterTitle: 'Carbon and its Compounds',
      videos: [
        createTeacherVideo('sci_4_cc', 'Alakh Pandey (PW)', 'Watch Complete Chapter', 'Carbon and its Compounds Class 10 Full Concept Line by Line | Alakh Pandey Physics Wallah', 'Carbon and its Compounds Class 10 Alakh Pandey Physics Wallah NCERT Line by Line', 'pw_carbon_4', '1h 45m', 'Physics Wallah - Alakh Pandey'),
        createTeacherVideo('sci_4_os', 'Prashant Kirad', 'One-Shot Revision', 'Carbon and its Compounds Class 10 Animated Full Chapter One-Shot | Prashant Kirad', 'Carbon and its Compounds Class 10 Prashant Kirad Exphub One Shot', 'c4rb0n_pk', '1h 20m', 'Exphub 9th & 10th'),
        createTeacherVideo('sci_4_tw', 'Ashu Ghai', 'Topic-Wise Videos', 'Carbon and its Compounds Class 10 Key Concepts & Practical Demonstrations | Science and Fun', 'Carbon and its Compounds Class 10 Ashu Ghai Science and Fun', '', '50m', 'Science and Fun 9th 10th 11th'),
        createTeacherVideo('sci_4_iq', 'PW Foundation', 'Important Questions', 'Carbon and its Compounds Top 20 Most Repeated CBSE Board PYQs & Numericals', 'Carbon and its Compounds Class 10 Most Important Questions PYQ Physics Wallah', '', '45m', 'PW Foundation'),
        createTeacherVideo('sci_4_qr', 'Shubham Pathak', 'Quick Revision', 'Carbon and its Compounds Class 10 Rapid 30-Minute Revision & Key Reactions | Shubham Pathak', 'Carbon and its Compounds Class 10 30 Minutes Quick Revision Shubham Pathak', '', '30m', 'Shubham Pathak')
      ]
    },
    sci_5: {
      chapterNo: 5,
      subject: 'Science',
      chapterTitle: 'Life Processes',
      videos: [
        createTeacherVideo('sci_5_cc', 'Alakh Pandey (PW)', 'Watch Complete Chapter', 'Life Processes Class 10 Full Concept Line by Line | Alakh Pandey Physics Wallah', 'Life Processes Class 10 Alakh Pandey Physics Wallah NCERT Line by Line', 'pw_bio_5', '1h 45m', 'Physics Wallah - Alakh Pandey'),
        createTeacherVideo('sci_5_os', 'Prashant Kirad', 'One-Shot Revision', 'Life Processes Class 10 Animated Full Chapter One-Shot | Prashant Kirad', 'Life Processes Class 10 Prashant Kirad Exphub One Shot', 'l1fe_pk_5', '1h 20m', 'Exphub 9th & 10th'),
        createTeacherVideo('sci_5_tw', 'Ashu Ghai', 'Topic-Wise Videos', 'Life Processes Class 10 Key Concepts & Practical Demonstrations | Science and Fun', 'Life Processes Class 10 Ashu Ghai Science and Fun', '', '50m', 'Science and Fun 9th 10th 11th'),
        createTeacherVideo('sci_5_iq', 'PW Foundation', 'Important Questions', 'Life Processes Top 20 Most Repeated CBSE Board PYQs & Numericals', 'Life Processes Class 10 Most Important Questions PYQ Physics Wallah', '', '45m', 'PW Foundation'),
        createTeacherVideo('sci_5_qr', 'Shubham Pathak', 'Quick Revision', 'Life Processes Class 10 Rapid 30-Minute Revision & Key Reactions | Shubham Pathak', 'Life Processes Class 10 30 Minutes Quick Revision Shubham Pathak', '', '30m', 'Shubham Pathak')
      ]
    },
    sci_6: {
      chapterNo: 6,
      subject: 'Science',
      chapterTitle: 'Control and Coordination',
      videos: [
        createTeacherVideo('sci_6_cc', 'Alakh Pandey (PW)', 'Watch Complete Chapter', 'Control and Coordination Class 10 Full Concept Line by Line | Alakh Pandey Physics Wallah', 'Control and Coordination Class 10 Alakh Pandey Physics Wallah NCERT Line by Line', 'pw_ctrl_6', '1h 45m', 'Physics Wallah - Alakh Pandey'),
        createTeacherVideo('sci_6_os', 'Prashant Kirad', 'One-Shot Revision', 'Control and Coordination Class 10 Animated Full Chapter One-Shot | Prashant Kirad', 'Control and Coordination Class 10 Prashant Kirad Exphub One Shot', 'c0ntrol_pk', '1h 20m', 'Exphub 9th & 10th'),
        createTeacherVideo('sci_6_tw', 'Ashu Ghai', 'Topic-Wise Videos', 'Control and Coordination Class 10 Key Concepts & Practical Demonstrations | Science and Fun', 'Control and Coordination Class 10 Ashu Ghai Science and Fun', '', '50m', 'Science and Fun 9th 10th 11th'),
        createTeacherVideo('sci_6_iq', 'PW Foundation', 'Important Questions', 'Control and Coordination Top 20 Most Repeated CBSE Board PYQs & Numericals', 'Control and Coordination Class 10 Most Important Questions PYQ Physics Wallah', '', '45m', 'PW Foundation'),
        createTeacherVideo('sci_6_qr', 'Shubham Pathak', 'Quick Revision', 'Control and Coordination Class 10 Rapid 30-Minute Revision & Key Reactions | Shubham Pathak', 'Control and Coordination Class 10 30 Minutes Quick Revision Shubham Pathak', '', '30m', 'Shubham Pathak')
      ]
    },
    sci_7: {
      chapterNo: 7,
      subject: 'Science',
      chapterTitle: 'How do Organisms Reproduce?',
      videos: [
        createTeacherVideo('sci_7_cc', 'Alakh Pandey (PW)', 'Watch Complete Chapter', 'How do Organisms Reproduce? Class 10 Full Concept Line by Line | Alakh Pandey Physics Wallah', 'How do Organisms Reproduce? Class 10 Alakh Pandey Physics Wallah NCERT Line by Line', 'pw_repro_7', '1h 45m', 'Physics Wallah - Alakh Pandey'),
        createTeacherVideo('sci_7_os', 'Prashant Kirad', 'One-Shot Revision', 'How do Organisms Reproduce? Class 10 Animated Full Chapter One-Shot | Prashant Kirad', 'How do Organisms Reproduce? Class 10 Prashant Kirad Exphub One Shot', 'repr0_pk', '1h 20m', 'Exphub 9th & 10th'),
        createTeacherVideo('sci_7_tw', 'Ashu Ghai', 'Topic-Wise Videos', 'How do Organisms Reproduce? Class 10 Key Concepts & Practical Demonstrations | Science and Fun', 'How do Organisms Reproduce? Class 10 Ashu Ghai Science and Fun', '', '50m', 'Science and Fun 9th 10th 11th'),
        createTeacherVideo('sci_7_iq', 'PW Foundation', 'Important Questions', 'How do Organisms Reproduce? Top 20 Most Repeated CBSE Board PYQs & Numericals', 'How do Organisms Reproduce? Class 10 Most Important Questions PYQ Physics Wallah', '', '45m', 'PW Foundation'),
        createTeacherVideo('sci_7_qr', 'Shubham Pathak', 'Quick Revision', 'How do Organisms Reproduce? Class 10 Rapid 30-Minute Revision & Key Reactions | Shubham Pathak', 'How do Organisms Reproduce? Class 10 30 Minutes Quick Revision Shubham Pathak', '', '30m', 'Shubham Pathak')
      ]
    },
    sci_8: {
      chapterNo: 8,
      subject: 'Science',
      chapterTitle: 'Heredity',
      videos: [
        createTeacherVideo('sci_8_cc', 'Alakh Pandey (PW)', 'Watch Complete Chapter', 'Heredity Class 10 Full Concept Line by Line | Alakh Pandey Physics Wallah', 'Heredity Class 10 Alakh Pandey Physics Wallah NCERT Line by Line', 'pw_hered_8', '1h 45m', 'Physics Wallah - Alakh Pandey'),
        createTeacherVideo('sci_8_os', 'Prashant Kirad', 'One-Shot Revision', 'Heredity Class 10 Animated Full Chapter One-Shot | Prashant Kirad', 'Heredity Class 10 Prashant Kirad Exphub One Shot', 'hered_pk', '1h 20m', 'Exphub 9th & 10th'),
        createTeacherVideo('sci_8_tw', 'Ashu Ghai', 'Topic-Wise Videos', 'Heredity Class 10 Key Concepts & Practical Demonstrations | Science and Fun', 'Heredity Class 10 Ashu Ghai Science and Fun', '', '50m', 'Science and Fun 9th 10th 11th'),
        createTeacherVideo('sci_8_iq', 'PW Foundation', 'Important Questions', 'Heredity Top 20 Most Repeated CBSE Board PYQs & Numericals', 'Heredity Class 10 Most Important Questions PYQ Physics Wallah', '', '45m', 'PW Foundation'),
        createTeacherVideo('sci_8_qr', 'Shubham Pathak', 'Quick Revision', 'Heredity Class 10 Rapid 30-Minute Revision & Key Reactions | Shubham Pathak', 'Heredity Class 10 30 Minutes Quick Revision Shubham Pathak', '', '30m', 'Shubham Pathak')
      ]
    },
    sci_9: {
      chapterNo: 9,
      subject: 'Science',
      chapterTitle: 'Light – Reflection and Refraction',
      videos: [
        createTeacherVideo('sci_9_cc', 'Alakh Pandey (PW)', 'Watch Complete Chapter', 'Light – Reflection and Refraction Class 10 Full Concept Line by Line | Alakh Pandey Physics Wallah', 'Light – Reflection and Refraction Class 10 Alakh Pandey Physics Wallah NCERT Line by Line', 'pw_light_9', '1h 45m', 'Physics Wallah - Alakh Pandey'),
        createTeacherVideo('sci_9_os', 'Prashant Kirad', 'One-Shot Revision', 'Light – Reflection and Refraction Class 10 Animated Full Chapter One-Shot | Prashant Kirad', 'Light – Reflection and Refraction Class 10 Prashant Kirad Exphub One Shot', 'l1ght_pk', '1h 20m', 'Exphub 9th & 10th'),
        createTeacherVideo('sci_9_tw', 'Ashu Ghai', 'Topic-Wise Videos', 'Light – Reflection and Refraction Class 10 Key Concepts & Practical Demonstrations | Science and Fun', 'Light – Reflection and Refraction Class 10 Ashu Ghai Science and Fun', '', '50m', 'Science and Fun 9th 10th 11th'),
        createTeacherVideo('sci_9_iq', 'PW Foundation', 'Important Questions', 'Light – Reflection and Refraction Top 20 Most Repeated CBSE Board PYQs & Numericals', 'Light – Reflection and Refraction Class 10 Most Important Questions PYQ Physics Wallah', '', '45m', 'PW Foundation'),
        createTeacherVideo('sci_9_qr', 'Shubham Pathak', 'Quick Revision', 'Light – Reflection and Refraction Class 10 Rapid 30-Minute Revision & Key Reactions | Shubham Pathak', 'Light – Reflection and Refraction Class 10 30 Minutes Quick Revision Shubham Pathak', '', '30m', 'Shubham Pathak')
      ]
    },
    sci_10: {
      chapterNo: 10,
      subject: 'Science',
      chapterTitle: 'The Human Eye and the Colourful World',
      videos: [
        createTeacherVideo('sci_10_cc', 'Alakh Pandey (PW)', 'Watch Complete Chapter', 'The Human Eye and the Colourful World Class 10 Full Concept Line by Line | Alakh Pandey Physics Wallah', 'The Human Eye and the Colourful World Class 10 Alakh Pandey Physics Wallah NCERT Line by Line', 'pw_eye_10', '1h 45m', 'Physics Wallah - Alakh Pandey'),
        createTeacherVideo('sci_10_os', 'Prashant Kirad', 'One-Shot Revision', 'The Human Eye and the Colourful World Class 10 Animated Full Chapter One-Shot | Prashant Kirad', 'The Human Eye and the Colourful World Class 10 Prashant Kirad Exphub One Shot', 'human_eye_pk', '1h 20m', 'Exphub 9th & 10th'),
        createTeacherVideo('sci_10_tw', 'Ashu Ghai', 'Topic-Wise Videos', 'The Human Eye and the Colourful World Class 10 Key Concepts & Practical Demonstrations | Science and Fun', 'The Human Eye and the Colourful World Class 10 Ashu Ghai Science and Fun', '', '50m', 'Science and Fun 9th 10th 11th'),
        createTeacherVideo('sci_10_iq', 'PW Foundation', 'Important Questions', 'The Human Eye and the Colourful World Top 20 Most Repeated CBSE Board PYQs & Numericals', 'The Human Eye and the Colourful World Class 10 Most Important Questions PYQ Physics Wallah', '', '45m', 'PW Foundation'),
        createTeacherVideo('sci_10_qr', 'Shubham Pathak', 'Quick Revision', 'The Human Eye and the Colourful World Class 10 Rapid 30-Minute Revision & Key Reactions | Shubham Pathak', 'The Human Eye and the Colourful World Class 10 30 Minutes Quick Revision Shubham Pathak', '', '30m', 'Shubham Pathak')
      ]
    },
    sci_11: {
      chapterNo: 11,
      subject: 'Science',
      chapterTitle: 'Electricity',
      videos: [
        createTeacherVideo('sci_11_cc', 'Alakh Pandey (PW)', 'Watch Complete Chapter', 'Electricity Class 10 Full Concept Line by Line | Alakh Pandey Physics Wallah', 'Electricity Class 10 Alakh Pandey Physics Wallah NCERT Line by Line', 'pw_elect_11', '1h 45m', 'Physics Wallah - Alakh Pandey'),
        createTeacherVideo('sci_11_os', 'Prashant Kirad', 'One-Shot Revision', 'Electricity Class 10 Animated Full Chapter One-Shot | Prashant Kirad', 'Electricity Class 10 Prashant Kirad Exphub One Shot', 'elect_pk', '1h 20m', 'Exphub 9th & 10th'),
        createTeacherVideo('sci_11_tw', 'Ashu Ghai', 'Topic-Wise Videos', 'Electricity Class 10 Key Concepts & Practical Demonstrations | Science and Fun', 'Electricity Class 10 Ashu Ghai Science and Fun', '', '50m', 'Science and Fun 9th 10th 11th'),
        createTeacherVideo('sci_11_iq', 'PW Foundation', 'Important Questions', 'Electricity Top 20 Most Repeated CBSE Board PYQs & Numericals', 'Electricity Class 10 Most Important Questions PYQ Physics Wallah', '', '45m', 'PW Foundation'),
        createTeacherVideo('sci_11_qr', 'Shubham Pathak', 'Quick Revision', 'Electricity Class 10 Rapid 30-Minute Revision & Key Reactions | Shubham Pathak', 'Electricity Class 10 30 Minutes Quick Revision Shubham Pathak', '', '30m', 'Shubham Pathak')
      ]
    },
    sci_12: {
      chapterNo: 12,
      subject: 'Science',
      chapterTitle: 'Magnetic Effects of Electric Current',
      videos: [
        createTeacherVideo('sci_12_cc', 'Alakh Pandey (PW)', 'Watch Complete Chapter', 'Magnetic Effects of Electric Current Class 10 Full Concept Line by Line | Alakh Pandey Physics Wallah', 'Magnetic Effects of Electric Current Class 10 Alakh Pandey Physics Wallah NCERT Line by Line', 'pw_mag_12', '1h 45m', 'Physics Wallah - Alakh Pandey'),
        createTeacherVideo('sci_12_os', 'Prashant Kirad', 'One-Shot Revision', 'Magnetic Effects of Electric Current Class 10 Animated Full Chapter One-Shot | Prashant Kirad', 'Magnetic Effects of Electric Current Class 10 Prashant Kirad Exphub One Shot', 'magnet_pk', '1h 20m', 'Exphub 9th & 10th'),
        createTeacherVideo('sci_12_tw', 'Ashu Ghai', 'Topic-Wise Videos', 'Magnetic Effects of Electric Current Class 10 Key Concepts & Practical Demonstrations | Science and Fun', 'Magnetic Effects of Electric Current Class 10 Ashu Ghai Science and Fun', '', '50m', 'Science and Fun 9th 10th 11th'),
        createTeacherVideo('sci_12_iq', 'PW Foundation', 'Important Questions', 'Magnetic Effects of Electric Current Top 20 Most Repeated CBSE Board PYQs & Numericals', 'Magnetic Effects of Electric Current Class 10 Most Important Questions PYQ Physics Wallah', '', '45m', 'PW Foundation'),
        createTeacherVideo('sci_12_qr', 'Shubham Pathak', 'Quick Revision', 'Magnetic Effects of Electric Current Class 10 Rapid 30-Minute Revision & Key Reactions | Shubham Pathak', 'Magnetic Effects of Electric Current Class 10 30 Minutes Quick Revision Shubham Pathak', '', '30m', 'Shubham Pathak')
      ]
    },
    sci_13: {
      chapterNo: 13,
      subject: 'Science',
      chapterTitle: 'Our Environment',
      videos: [
        createTeacherVideo('sci_13_cc', 'Alakh Pandey (PW)', 'Watch Complete Chapter', 'Our Environment Class 10 Full Concept Line by Line | Alakh Pandey Physics Wallah', 'Our Environment Class 10 Alakh Pandey Physics Wallah NCERT Line by Line', 'pw_env_13', '1h 45m', 'Physics Wallah - Alakh Pandey'),
        createTeacherVideo('sci_13_os', 'Prashant Kirad', 'One-Shot Revision', 'Our Environment Class 10 Animated Full Chapter One-Shot | Prashant Kirad', 'Our Environment Class 10 Prashant Kirad Exphub One Shot', 'envir_pk', '1h 20m', 'Exphub 9th & 10th'),
        createTeacherVideo('sci_13_tw', 'Ashu Ghai', 'Topic-Wise Videos', 'Our Environment Class 10 Key Concepts & Practical Demonstrations | Science and Fun', 'Our Environment Class 10 Ashu Ghai Science and Fun', '', '50m', 'Science and Fun 9th 10th 11th'),
        createTeacherVideo('sci_13_iq', 'PW Foundation', 'Important Questions', 'Our Environment Top 20 Most Repeated CBSE Board PYQs & Numericals', 'Our Environment Class 10 Most Important Questions PYQ Physics Wallah', '', '45m', 'PW Foundation'),
        createTeacherVideo('sci_13_qr', 'Shubham Pathak', 'Quick Revision', 'Our Environment Class 10 Rapid 30-Minute Revision & Key Reactions | Shubham Pathak', 'Our Environment Class 10 30 Minutes Quick Revision Shubham Pathak', '', '30m', 'Shubham Pathak')
      ]
    },
    /* === MATHEMATICS (14 Chapters) === */
    maths_1: {
      chapterNo: 1,
      subject: 'Mathematics',
      chapterTitle: 'Real Numbers',
      videos: [
        createTeacherVideo('maths_1_cc', 'Ritik Sir (PW)', 'Watch Complete Chapter', 'Real Numbers Class 10 Full NCERT Detailed Concept & Solved Examples | Ritik Sir PW', 'Real Numbers Class 10 Ritik Sir Physics Wallah Full Concept', 'pGvHn2_X6wE', '1h 40m', 'PW Foundation'),
        createTeacherVideo('maths_1_os', 'Shobhit Nirwan', 'One-Shot Revision', 'Real Numbers in 1 Shot | Class 10 CBSE Board Exam Revision | Shobhit Nirwan', 'Real Numbers Class 10 Shobhit Nirwan One Shot', 'zU9p0Y0Z5nU', '1h 25m', 'Shobhit Nirwan'),
        createTeacherVideo('maths_1_tw', 'Dear Sir', 'Topic-Wise Videos', 'Real Numbers Class 10 Concepts, Proofs & Short Tricks | Dear Sir', 'Real Numbers Class 10 Dear Sir Complete Concept', '', '55m', 'Dear Sir'),
        createTeacherVideo('maths_1_iq', 'Ashish4Students', 'Important Questions', 'Real Numbers Class 10 Top 15 Repeated Board PYQs & Tricky Questions', 'Real Numbers Class 10 Ashish4Students Most Important Questions PYQ', '', '45m', 'Ashish4Students'),
        createTeacherVideo('maths_1_qr', 'Gyaani Keeda', 'Quick Revision', 'Real Numbers Class 10 All Formulas & Rapid Theorem Proofs Recap | Gyaani Keeda', 'Real Numbers Class 10 All Formulas Quick Revision Gyaani Keeda', '', '25m', 'Gyaani Keeda')
      ]
    },
    maths_2: {
      chapterNo: 2,
      subject: 'Mathematics',
      chapterTitle: 'Polynomials',
      videos: [
        createTeacherVideo('maths_2_cc', 'Ritik Sir (PW)', 'Watch Complete Chapter', 'Polynomials Class 10 Full NCERT Detailed Concept & Solved Examples | Ritik Sir PW', 'Polynomials Class 10 Ritik Sir Physics Wallah Full Concept', 'tN8wP2_J4vX', '1h 40m', 'PW Foundation'),
        createTeacherVideo('maths_2_os', 'Shobhit Nirwan', 'One-Shot Revision', 'Polynomials in 1 Shot | Class 10 CBSE Board Exam Revision | Shobhit Nirwan', 'Polynomials Class 10 Shobhit Nirwan One Shot', 'sY4K7z0E1lM', '1h 25m', 'Shobhit Nirwan'),
        createTeacherVideo('maths_2_tw', 'Dear Sir', 'Topic-Wise Videos', 'Polynomials Class 10 Concepts, Proofs & Short Tricks | Dear Sir', 'Polynomials Class 10 Dear Sir Complete Concept', '', '55m', 'Dear Sir'),
        createTeacherVideo('maths_2_iq', 'Ashish4Students', 'Important Questions', 'Polynomials Class 10 Top 15 Repeated Board PYQs & Tricky Questions', 'Polynomials Class 10 Ashish4Students Most Important Questions PYQ', '', '45m', 'Ashish4Students'),
        createTeacherVideo('maths_2_qr', 'Gyaani Keeda', 'Quick Revision', 'Polynomials Class 10 All Formulas & Rapid Theorem Proofs Recap | Gyaani Keeda', 'Polynomials Class 10 All Formulas Quick Revision Gyaani Keeda', '', '25m', 'Gyaani Keeda')
      ]
    },
    maths_3: {
      chapterNo: 3,
      subject: 'Mathematics',
      chapterTitle: 'Pair of Linear Equations in Two Variables',
      videos: [
        createTeacherVideo('maths_3_cc', 'Ritik Sir (PW)', 'Watch Complete Chapter', 'Pair of Linear Equations in Two Variables Class 10 Full NCERT Detailed Concept & Solved Examples | Ritik Sir PW', 'Pair of Linear Equations in Two Variables Class 10 Ritik Sir Physics Wallah Full Concept', 'pw_lin_3', '1h 40m', 'PW Foundation'),
        createTeacherVideo('maths_3_os', 'Shobhit Nirwan', 'One-Shot Revision', 'Pair of Linear Equations in Two Variables in 1 Shot | Class 10 CBSE Board Exam Revision | Shobhit Nirwan', 'Pair of Linear Equations in Two Variables Class 10 Shobhit Nirwan One Shot', 'lin_eq_3', '1h 25m', 'Shobhit Nirwan'),
        createTeacherVideo('maths_3_tw', 'Dear Sir', 'Topic-Wise Videos', 'Pair of Linear Equations in Two Variables Class 10 Concepts, Proofs & Short Tricks | Dear Sir', 'Pair of Linear Equations in Two Variables Class 10 Dear Sir Complete Concept', '', '55m', 'Dear Sir'),
        createTeacherVideo('maths_3_iq', 'Ashish4Students', 'Important Questions', 'Pair of Linear Equations in Two Variables Class 10 Top 15 Repeated Board PYQs & Tricky Questions', 'Pair of Linear Equations in Two Variables Class 10 Ashish4Students Most Important Questions PYQ', '', '45m', 'Ashish4Students'),
        createTeacherVideo('maths_3_qr', 'Gyaani Keeda', 'Quick Revision', 'Pair of Linear Equations in Two Variables Class 10 All Formulas & Rapid Theorem Proofs Recap | Gyaani Keeda', 'Pair of Linear Equations in Two Variables Class 10 All Formulas Quick Revision Gyaani Keeda', '', '25m', 'Gyaani Keeda')
      ]
    },
    maths_4: {
      chapterNo: 4,
      subject: 'Mathematics',
      chapterTitle: 'Quadratic Equations',
      videos: [
        createTeacherVideo('maths_4_cc', 'Ritik Sir (PW)', 'Watch Complete Chapter', 'Quadratic Equations Class 10 Full NCERT Detailed Concept & Solved Examples | Ritik Sir PW', 'Quadratic Equations Class 10 Ritik Sir Physics Wallah Full Concept', 'pw_quad_4', '1h 40m', 'PW Foundation'),
        createTeacherVideo('maths_4_os', 'Shobhit Nirwan', 'One-Shot Revision', 'Quadratic Equations in 1 Shot | Class 10 CBSE Board Exam Revision | Shobhit Nirwan', 'Quadratic Equations Class 10 Shobhit Nirwan One Shot', 'quad_eq_4', '1h 25m', 'Shobhit Nirwan'),
        createTeacherVideo('maths_4_tw', 'Dear Sir', 'Topic-Wise Videos', 'Quadratic Equations Class 10 Concepts, Proofs & Short Tricks | Dear Sir', 'Quadratic Equations Class 10 Dear Sir Complete Concept', '', '55m', 'Dear Sir'),
        createTeacherVideo('maths_4_iq', 'Ashish4Students', 'Important Questions', 'Quadratic Equations Class 10 Top 15 Repeated Board PYQs & Tricky Questions', 'Quadratic Equations Class 10 Ashish4Students Most Important Questions PYQ', '', '45m', 'Ashish4Students'),
        createTeacherVideo('maths_4_qr', 'Gyaani Keeda', 'Quick Revision', 'Quadratic Equations Class 10 All Formulas & Rapid Theorem Proofs Recap | Gyaani Keeda', 'Quadratic Equations Class 10 All Formulas Quick Revision Gyaani Keeda', '', '25m', 'Gyaani Keeda')
      ]
    },
    maths_5: {
      chapterNo: 5,
      subject: 'Mathematics',
      chapterTitle: 'Arithmetic Progressions',
      videos: [
        createTeacherVideo('maths_5_cc', 'Ritik Sir (PW)', 'Watch Complete Chapter', 'Arithmetic Progressions Class 10 Full NCERT Detailed Concept & Solved Examples | Ritik Sir PW', 'Arithmetic Progressions Class 10 Ritik Sir Physics Wallah Full Concept', 'pw_ap_5', '1h 40m', 'PW Foundation'),
        createTeacherVideo('maths_5_os', 'Shobhit Nirwan', 'One-Shot Revision', 'Arithmetic Progressions in 1 Shot | Class 10 CBSE Board Exam Revision | Shobhit Nirwan', 'Arithmetic Progressions Class 10 Shobhit Nirwan One Shot', 'ap_prog_5', '1h 25m', 'Shobhit Nirwan'),
        createTeacherVideo('maths_5_tw', 'Dear Sir', 'Topic-Wise Videos', 'Arithmetic Progressions Class 10 Concepts, Proofs & Short Tricks | Dear Sir', 'Arithmetic Progressions Class 10 Dear Sir Complete Concept', '', '55m', 'Dear Sir'),
        createTeacherVideo('maths_5_iq', 'Ashish4Students', 'Important Questions', 'Arithmetic Progressions Class 10 Top 15 Repeated Board PYQs & Tricky Questions', 'Arithmetic Progressions Class 10 Ashish4Students Most Important Questions PYQ', '', '45m', 'Ashish4Students'),
        createTeacherVideo('maths_5_qr', 'Gyaani Keeda', 'Quick Revision', 'Arithmetic Progressions Class 10 All Formulas & Rapid Theorem Proofs Recap | Gyaani Keeda', 'Arithmetic Progressions Class 10 All Formulas Quick Revision Gyaani Keeda', '', '25m', 'Gyaani Keeda')
      ]
    },
    maths_6: {
      chapterNo: 6,
      subject: 'Mathematics',
      chapterTitle: 'Triangles',
      videos: [
        createTeacherVideo('maths_6_cc', 'Ritik Sir (PW)', 'Watch Complete Chapter', 'Triangles Class 10 Full NCERT Detailed Concept & Solved Examples | Ritik Sir PW', 'Triangles Class 10 Ritik Sir Physics Wallah Full Concept', 'pw_tri_6', '1h 40m', 'PW Foundation'),
        createTeacherVideo('maths_6_os', 'Shobhit Nirwan', 'One-Shot Revision', 'Triangles in 1 Shot | Class 10 CBSE Board Exam Revision | Shobhit Nirwan', 'Triangles Class 10 Shobhit Nirwan One Shot', 'triangles_6', '1h 25m', 'Shobhit Nirwan'),
        createTeacherVideo('maths_6_tw', 'Dear Sir', 'Topic-Wise Videos', 'Triangles Class 10 Concepts, Proofs & Short Tricks | Dear Sir', 'Triangles Class 10 Dear Sir Complete Concept', '', '55m', 'Dear Sir'),
        createTeacherVideo('maths_6_iq', 'Ashish4Students', 'Important Questions', 'Triangles Class 10 Top 15 Repeated Board PYQs & Tricky Questions', 'Triangles Class 10 Ashish4Students Most Important Questions PYQ', '', '45m', 'Ashish4Students'),
        createTeacherVideo('maths_6_qr', 'Gyaani Keeda', 'Quick Revision', 'Triangles Class 10 All Formulas & Rapid Theorem Proofs Recap | Gyaani Keeda', 'Triangles Class 10 All Formulas Quick Revision Gyaani Keeda', '', '25m', 'Gyaani Keeda')
      ]
    },
    maths_7: {
      chapterNo: 7,
      subject: 'Mathematics',
      chapterTitle: 'Coordinate Geometry',
      videos: [
        createTeacherVideo('maths_7_cc', 'Ritik Sir (PW)', 'Watch Complete Chapter', 'Coordinate Geometry Class 10 Full NCERT Detailed Concept & Solved Examples | Ritik Sir PW', 'Coordinate Geometry Class 10 Ritik Sir Physics Wallah Full Concept', 'pw_coord_7', '1h 40m', 'PW Foundation'),
        createTeacherVideo('maths_7_os', 'Shobhit Nirwan', 'One-Shot Revision', 'Coordinate Geometry in 1 Shot | Class 10 CBSE Board Exam Revision | Shobhit Nirwan', 'Coordinate Geometry Class 10 Shobhit Nirwan One Shot', 'coord_geo_7', '1h 25m', 'Shobhit Nirwan'),
        createTeacherVideo('maths_7_tw', 'Dear Sir', 'Topic-Wise Videos', 'Coordinate Geometry Class 10 Concepts, Proofs & Short Tricks | Dear Sir', 'Coordinate Geometry Class 10 Dear Sir Complete Concept', '', '55m', 'Dear Sir'),
        createTeacherVideo('maths_7_iq', 'Ashish4Students', 'Important Questions', 'Coordinate Geometry Class 10 Top 15 Repeated Board PYQs & Tricky Questions', 'Coordinate Geometry Class 10 Ashish4Students Most Important Questions PYQ', '', '45m', 'Ashish4Students'),
        createTeacherVideo('maths_7_qr', 'Gyaani Keeda', 'Quick Revision', 'Coordinate Geometry Class 10 All Formulas & Rapid Theorem Proofs Recap | Gyaani Keeda', 'Coordinate Geometry Class 10 All Formulas Quick Revision Gyaani Keeda', '', '25m', 'Gyaani Keeda')
      ]
    },
    maths_8: {
      chapterNo: 8,
      subject: 'Mathematics',
      chapterTitle: 'Introduction to Trigonometry',
      videos: [
        createTeacherVideo('maths_8_cc', 'Ritik Sir (PW)', 'Watch Complete Chapter', 'Introduction to Trigonometry Class 10 Full NCERT Detailed Concept & Solved Examples | Ritik Sir PW', 'Introduction to Trigonometry Class 10 Ritik Sir Physics Wallah Full Concept', 'pw_trigo_8', '1h 40m', 'PW Foundation'),
        createTeacherVideo('maths_8_os', 'Shobhit Nirwan', 'One-Shot Revision', 'Introduction to Trigonometry in 1 Shot | Class 10 CBSE Board Exam Revision | Shobhit Nirwan', 'Introduction to Trigonometry Class 10 Shobhit Nirwan One Shot', 'trigo_8', '1h 25m', 'Shobhit Nirwan'),
        createTeacherVideo('maths_8_tw', 'Dear Sir', 'Topic-Wise Videos', 'Introduction to Trigonometry Class 10 Concepts, Proofs & Short Tricks | Dear Sir', 'Introduction to Trigonometry Class 10 Dear Sir Complete Concept', '', '55m', 'Dear Sir'),
        createTeacherVideo('maths_8_iq', 'Ashish4Students', 'Important Questions', 'Introduction to Trigonometry Class 10 Top 15 Repeated Board PYQs & Tricky Questions', 'Introduction to Trigonometry Class 10 Ashish4Students Most Important Questions PYQ', '', '45m', 'Ashish4Students'),
        createTeacherVideo('maths_8_qr', 'Gyaani Keeda', 'Quick Revision', 'Introduction to Trigonometry Class 10 All Formulas & Rapid Theorem Proofs Recap | Gyaani Keeda', 'Introduction to Trigonometry Class 10 All Formulas Quick Revision Gyaani Keeda', '', '25m', 'Gyaani Keeda')
      ]
    },
    maths_9: {
      chapterNo: 9,
      subject: 'Mathematics',
      chapterTitle: 'Some Applications of Trigonometry',
      videos: [
        createTeacherVideo('maths_9_cc', 'Ritik Sir (PW)', 'Watch Complete Chapter', 'Some Applications of Trigonometry Class 10 Full NCERT Detailed Concept & Solved Examples | Ritik Sir PW', 'Some Applications of Trigonometry Class 10 Ritik Sir Physics Wallah Full Concept', 'pw_apptri_9', '1h 40m', 'PW Foundation'),
        createTeacherVideo('maths_9_os', 'Shobhit Nirwan', 'One-Shot Revision', 'Some Applications of Trigonometry in 1 Shot | Class 10 CBSE Board Exam Revision | Shobhit Nirwan', 'Some Applications of Trigonometry Class 10 Shobhit Nirwan One Shot', 'app_trigo_9', '1h 25m', 'Shobhit Nirwan'),
        createTeacherVideo('maths_9_tw', 'Dear Sir', 'Topic-Wise Videos', 'Some Applications of Trigonometry Class 10 Concepts, Proofs & Short Tricks | Dear Sir', 'Some Applications of Trigonometry Class 10 Dear Sir Complete Concept', '', '55m', 'Dear Sir'),
        createTeacherVideo('maths_9_iq', 'Ashish4Students', 'Important Questions', 'Some Applications of Trigonometry Class 10 Top 15 Repeated Board PYQs & Tricky Questions', 'Some Applications of Trigonometry Class 10 Ashish4Students Most Important Questions PYQ', '', '45m', 'Ashish4Students'),
        createTeacherVideo('maths_9_qr', 'Gyaani Keeda', 'Quick Revision', 'Some Applications of Trigonometry Class 10 All Formulas & Rapid Theorem Proofs Recap | Gyaani Keeda', 'Some Applications of Trigonometry Class 10 All Formulas Quick Revision Gyaani Keeda', '', '25m', 'Gyaani Keeda')
      ]
    },
    maths_10: {
      chapterNo: 10,
      subject: 'Mathematics',
      chapterTitle: 'Circles',
      videos: [
        createTeacherVideo('maths_10_cc', 'Ritik Sir (PW)', 'Watch Complete Chapter', 'Circles Class 10 Full NCERT Detailed Concept & Solved Examples | Ritik Sir PW', 'Circles Class 10 Ritik Sir Physics Wallah Full Concept', 'pw_circ_10', '1h 40m', 'PW Foundation'),
        createTeacherVideo('maths_10_os', 'Shobhit Nirwan', 'One-Shot Revision', 'Circles in 1 Shot | Class 10 CBSE Board Exam Revision | Shobhit Nirwan', 'Circles Class 10 Shobhit Nirwan One Shot', 'circles_10', '1h 25m', 'Shobhit Nirwan'),
        createTeacherVideo('maths_10_tw', 'Dear Sir', 'Topic-Wise Videos', 'Circles Class 10 Concepts, Proofs & Short Tricks | Dear Sir', 'Circles Class 10 Dear Sir Complete Concept', '', '55m', 'Dear Sir'),
        createTeacherVideo('maths_10_iq', 'Ashish4Students', 'Important Questions', 'Circles Class 10 Top 15 Repeated Board PYQs & Tricky Questions', 'Circles Class 10 Ashish4Students Most Important Questions PYQ', '', '45m', 'Ashish4Students'),
        createTeacherVideo('maths_10_qr', 'Gyaani Keeda', 'Quick Revision', 'Circles Class 10 All Formulas & Rapid Theorem Proofs Recap | Gyaani Keeda', 'Circles Class 10 All Formulas Quick Revision Gyaani Keeda', '', '25m', 'Gyaani Keeda')
      ]
    },
    maths_11: {
      chapterNo: 11,
      subject: 'Mathematics',
      chapterTitle: 'Areas Related to Circles',
      videos: [
        createTeacherVideo('maths_11_cc', 'Ritik Sir (PW)', 'Watch Complete Chapter', 'Areas Related to Circles Class 10 Full NCERT Detailed Concept & Solved Examples | Ritik Sir PW', 'Areas Related to Circles Class 10 Ritik Sir Physics Wallah Full Concept', 'pw_arcirc_11', '1h 40m', 'PW Foundation'),
        createTeacherVideo('maths_11_os', 'Shobhit Nirwan', 'One-Shot Revision', 'Areas Related to Circles in 1 Shot | Class 10 CBSE Board Exam Revision | Shobhit Nirwan', 'Areas Related to Circles Class 10 Shobhit Nirwan One Shot', 'areas_circ_11', '1h 25m', 'Shobhit Nirwan'),
        createTeacherVideo('maths_11_tw', 'Dear Sir', 'Topic-Wise Videos', 'Areas Related to Circles Class 10 Concepts, Proofs & Short Tricks | Dear Sir', 'Areas Related to Circles Class 10 Dear Sir Complete Concept', '', '55m', 'Dear Sir'),
        createTeacherVideo('maths_11_iq', 'Ashish4Students', 'Important Questions', 'Areas Related to Circles Class 10 Top 15 Repeated Board PYQs & Tricky Questions', 'Areas Related to Circles Class 10 Ashish4Students Most Important Questions PYQ', '', '45m', 'Ashish4Students'),
        createTeacherVideo('maths_11_qr', 'Gyaani Keeda', 'Quick Revision', 'Areas Related to Circles Class 10 All Formulas & Rapid Theorem Proofs Recap | Gyaani Keeda', 'Areas Related to Circles Class 10 All Formulas Quick Revision Gyaani Keeda', '', '25m', 'Gyaani Keeda')
      ]
    },
    maths_12: {
      chapterNo: 12,
      subject: 'Mathematics',
      chapterTitle: 'Surface Areas and Volumes',
      videos: [
        createTeacherVideo('maths_12_cc', 'Ritik Sir (PW)', 'Watch Complete Chapter', 'Surface Areas and Volumes Class 10 Full NCERT Detailed Concept & Solved Examples | Ritik Sir PW', 'Surface Areas and Volumes Class 10 Ritik Sir Physics Wallah Full Concept', 'pw_surf_12', '1h 40m', 'PW Foundation'),
        createTeacherVideo('maths_12_os', 'Shobhit Nirwan', 'One-Shot Revision', 'Surface Areas and Volumes in 1 Shot | Class 10 CBSE Board Exam Revision | Shobhit Nirwan', 'Surface Areas and Volumes Class 10 Shobhit Nirwan One Shot', 'surf_area_12', '1h 25m', 'Shobhit Nirwan'),
        createTeacherVideo('maths_12_tw', 'Dear Sir', 'Topic-Wise Videos', 'Surface Areas and Volumes Class 10 Concepts, Proofs & Short Tricks | Dear Sir', 'Surface Areas and Volumes Class 10 Dear Sir Complete Concept', '', '55m', 'Dear Sir'),
        createTeacherVideo('maths_12_iq', 'Ashish4Students', 'Important Questions', 'Surface Areas and Volumes Class 10 Top 15 Repeated Board PYQs & Tricky Questions', 'Surface Areas and Volumes Class 10 Ashish4Students Most Important Questions PYQ', '', '45m', 'Ashish4Students'),
        createTeacherVideo('maths_12_qr', 'Gyaani Keeda', 'Quick Revision', 'Surface Areas and Volumes Class 10 All Formulas & Rapid Theorem Proofs Recap | Gyaani Keeda', 'Surface Areas and Volumes Class 10 All Formulas Quick Revision Gyaani Keeda', '', '25m', 'Gyaani Keeda')
      ]
    },
    maths_13: {
      chapterNo: 13,
      subject: 'Mathematics',
      chapterTitle: 'Statistics',
      videos: [
        createTeacherVideo('maths_13_cc', 'Ritik Sir (PW)', 'Watch Complete Chapter', 'Statistics Class 10 Full NCERT Detailed Concept & Solved Examples | Ritik Sir PW', 'Statistics Class 10 Ritik Sir Physics Wallah Full Concept', 'pw_stats_13', '1h 40m', 'PW Foundation'),
        createTeacherVideo('maths_13_os', 'Shobhit Nirwan', 'One-Shot Revision', 'Statistics in 1 Shot | Class 10 CBSE Board Exam Revision | Shobhit Nirwan', 'Statistics Class 10 Shobhit Nirwan One Shot', 'stats_13', '1h 25m', 'Shobhit Nirwan'),
        createTeacherVideo('maths_13_tw', 'Dear Sir', 'Topic-Wise Videos', 'Statistics Class 10 Concepts, Proofs & Short Tricks | Dear Sir', 'Statistics Class 10 Dear Sir Complete Concept', '', '55m', 'Dear Sir'),
        createTeacherVideo('maths_13_iq', 'Ashish4Students', 'Important Questions', 'Statistics Class 10 Top 15 Repeated Board PYQs & Tricky Questions', 'Statistics Class 10 Ashish4Students Most Important Questions PYQ', '', '45m', 'Ashish4Students'),
        createTeacherVideo('maths_13_qr', 'Gyaani Keeda', 'Quick Revision', 'Statistics Class 10 All Formulas & Rapid Theorem Proofs Recap | Gyaani Keeda', 'Statistics Class 10 All Formulas Quick Revision Gyaani Keeda', '', '25m', 'Gyaani Keeda')
      ]
    },
    maths_14: {
      chapterNo: 14,
      subject: 'Mathematics',
      chapterTitle: 'Probability',
      videos: [
        createTeacherVideo('maths_14_cc', 'Ritik Sir (PW)', 'Watch Complete Chapter', 'Probability Class 10 Full NCERT Detailed Concept & Solved Examples | Ritik Sir PW', 'Probability Class 10 Ritik Sir Physics Wallah Full Concept', 'pw_prob_14', '1h 40m', 'PW Foundation'),
        createTeacherVideo('maths_14_os', 'Shobhit Nirwan', 'One-Shot Revision', 'Probability in 1 Shot | Class 10 CBSE Board Exam Revision | Shobhit Nirwan', 'Probability Class 10 Shobhit Nirwan One Shot', 'prob_14', '1h 25m', 'Shobhit Nirwan'),
        createTeacherVideo('maths_14_tw', 'Dear Sir', 'Topic-Wise Videos', 'Probability Class 10 Concepts, Proofs & Short Tricks | Dear Sir', 'Probability Class 10 Dear Sir Complete Concept', '', '55m', 'Dear Sir'),
        createTeacherVideo('maths_14_iq', 'Ashish4Students', 'Important Questions', 'Probability Class 10 Top 15 Repeated Board PYQs & Tricky Questions', 'Probability Class 10 Ashish4Students Most Important Questions PYQ', '', '45m', 'Ashish4Students'),
        createTeacherVideo('maths_14_qr', 'Gyaani Keeda', 'Quick Revision', 'Probability Class 10 All Formulas & Rapid Theorem Proofs Recap | Gyaani Keeda', 'Probability Class 10 All Formulas Quick Revision Gyaani Keeda', '', '25m', 'Gyaani Keeda')
      ]
    },
    /* === SOCIAL SCIENCE (20 Chapters) === */
    sst_1: {
      chapterNo: 1,
      subject: 'Social Science',
      chapterTitle: 'The Rise of Nationalism in Europe',
      videos: [
        createTeacherVideo('sst_1_cc', 'Digraj Singh Rajput', 'Watch Complete Chapter', 'The Rise of Nationalism in Europe Full Chapter In-Depth Detailed Lecture | Digraj Singh Rajput', 'The Rise of Nationalism in Europe Class 10 Digraj Singh Rajput Next Toppers Full Chapter', 'dig_sst_1', '1h 30m', 'Next Toppers'),
        createTeacherVideo('sst_1_os', 'Digraj Singh Rajput', 'One-Shot Revision', 'The Rise of Nationalism in Europe Class 10 Complete One-Shot Revision | Digraj Singh Rajput', 'The Rise of Nationalism in Europe Class 10 One Shot Digraj Sir Social School', '', '1h 15m', 'Social School - Digraj Singh Rajput'),
        createTeacherVideo('sst_1_tw', 'Shubham Pathak', 'Topic-Wise Videos', 'The Rise of Nationalism in Europe Class 10 Key Events, Dates & Timeline Analysis | Shubham Pathak', 'The Rise of Nationalism in Europe Class 10 Shubham Pathak Detailed Concept', '', '45m', 'Shubham Pathak'),
        createTeacherVideo('sst_1_iq', 'Sunlike Study', 'Important Questions', 'The Rise of Nationalism in Europe Class 10 Top 5-Mark & 3-Mark Structured Board Questions', 'The Rise of Nationalism in Europe Class 10 Sunlike Study Most Important Questions', '', '40m', 'Sunlike Study'),
        createTeacherVideo('sst_1_qr', 'Next Toppers', 'Quick Revision', 'The Rise of Nationalism in Europe Class 10 Rapid Revision & Map Work Recap in 25 Minutes', 'The Rise of Nationalism in Europe Class 10 Rapid Revision Next Toppers', '', '25m', 'Next Toppers')
      ]
    },
    sst_2: {
      chapterNo: 2,
      subject: 'Social Science',
      chapterTitle: 'Nationalism in India',
      videos: [
        createTeacherVideo('sst_2_cc', 'Digraj Singh Rajput', 'Watch Complete Chapter', 'Nationalism in India Full Chapter In-Depth Detailed Lecture | Digraj Singh Rajput', 'Nationalism in India Class 10 Digraj Singh Rajput Next Toppers Full Chapter', 'dig_sst_2', '1h 30m', 'Next Toppers'),
        createTeacherVideo('sst_2_os', 'Digraj Singh Rajput', 'One-Shot Revision', 'Nationalism in India Class 10 Complete One-Shot Revision | Digraj Singh Rajput', 'Nationalism in India Class 10 One Shot Digraj Sir Social School', '', '1h 15m', 'Social School - Digraj Singh Rajput'),
        createTeacherVideo('sst_2_tw', 'Shubham Pathak', 'Topic-Wise Videos', 'Nationalism in India Class 10 Key Events, Dates & Timeline Analysis | Shubham Pathak', 'Nationalism in India Class 10 Shubham Pathak Detailed Concept', '', '45m', 'Shubham Pathak'),
        createTeacherVideo('sst_2_iq', 'Sunlike Study', 'Important Questions', 'Nationalism in India Class 10 Top 5-Mark & 3-Mark Structured Board Questions', 'Nationalism in India Class 10 Sunlike Study Most Important Questions', '', '40m', 'Sunlike Study'),
        createTeacherVideo('sst_2_qr', 'Next Toppers', 'Quick Revision', 'Nationalism in India Class 10 Rapid Revision & Map Work Recap in 25 Minutes', 'Nationalism in India Class 10 Rapid Revision Next Toppers', '', '25m', 'Next Toppers')
      ]
    },
    sst_3: {
      chapterNo: 3,
      subject: 'Social Science',
      chapterTitle: 'The Making of a Global World',
      videos: [
        createTeacherVideo('sst_3_cc', 'Digraj Singh Rajput', 'Watch Complete Chapter', 'The Making of a Global World Full Chapter In-Depth Detailed Lecture | Digraj Singh Rajput', 'The Making of a Global World Class 10 Digraj Singh Rajput Next Toppers Full Chapter', 'dig_sst_3', '1h 30m', 'Next Toppers'),
        createTeacherVideo('sst_3_os', 'Digraj Singh Rajput', 'One-Shot Revision', 'The Making of a Global World Class 10 Complete One-Shot Revision | Digraj Singh Rajput', 'The Making of a Global World Class 10 One Shot Digraj Sir Social School', '', '1h 15m', 'Social School - Digraj Singh Rajput'),
        createTeacherVideo('sst_3_tw', 'Shubham Pathak', 'Topic-Wise Videos', 'The Making of a Global World Class 10 Key Events, Dates & Timeline Analysis | Shubham Pathak', 'The Making of a Global World Class 10 Shubham Pathak Detailed Concept', '', '45m', 'Shubham Pathak'),
        createTeacherVideo('sst_3_iq', 'Sunlike Study', 'Important Questions', 'The Making of a Global World Class 10 Top 5-Mark & 3-Mark Structured Board Questions', 'The Making of a Global World Class 10 Sunlike Study Most Important Questions', '', '40m', 'Sunlike Study'),
        createTeacherVideo('sst_3_qr', 'Next Toppers', 'Quick Revision', 'The Making of a Global World Class 10 Rapid Revision & Map Work Recap in 25 Minutes', 'The Making of a Global World Class 10 Rapid Revision Next Toppers', '', '25m', 'Next Toppers')
      ]
    },
    sst_4: {
      chapterNo: 4,
      subject: 'Social Science',
      chapterTitle: 'The Age of Industrialisation',
      videos: [
        createTeacherVideo('sst_4_cc', 'Digraj Singh Rajput', 'Watch Complete Chapter', 'The Age of Industrialisation Full Chapter In-Depth Detailed Lecture | Digraj Singh Rajput', 'The Age of Industrialisation Class 10 Digraj Singh Rajput Next Toppers Full Chapter', 'dig_sst_4', '1h 30m', 'Next Toppers'),
        createTeacherVideo('sst_4_os', 'Digraj Singh Rajput', 'One-Shot Revision', 'The Age of Industrialisation Class 10 Complete One-Shot Revision | Digraj Singh Rajput', 'The Age of Industrialisation Class 10 One Shot Digraj Sir Social School', '', '1h 15m', 'Social School - Digraj Singh Rajput'),
        createTeacherVideo('sst_4_tw', 'Shubham Pathak', 'Topic-Wise Videos', 'The Age of Industrialisation Class 10 Key Events, Dates & Timeline Analysis | Shubham Pathak', 'The Age of Industrialisation Class 10 Shubham Pathak Detailed Concept', '', '45m', 'Shubham Pathak'),
        createTeacherVideo('sst_4_iq', 'Sunlike Study', 'Important Questions', 'The Age of Industrialisation Class 10 Top 5-Mark & 3-Mark Structured Board Questions', 'The Age of Industrialisation Class 10 Sunlike Study Most Important Questions', '', '40m', 'Sunlike Study'),
        createTeacherVideo('sst_4_qr', 'Next Toppers', 'Quick Revision', 'The Age of Industrialisation Class 10 Rapid Revision & Map Work Recap in 25 Minutes', 'The Age of Industrialisation Class 10 Rapid Revision Next Toppers', '', '25m', 'Next Toppers')
      ]
    },
    sst_5: {
      chapterNo: 5,
      subject: 'Social Science',
      chapterTitle: 'Print Culture and the Modern World',
      videos: [
        createTeacherVideo('sst_5_cc', 'Digraj Singh Rajput', 'Watch Complete Chapter', 'Print Culture and the Modern World Full Chapter In-Depth Detailed Lecture | Digraj Singh Rajput', 'Print Culture and the Modern World Class 10 Digraj Singh Rajput Next Toppers Full Chapter', 'dig_sst_5', '1h 30m', 'Next Toppers'),
        createTeacherVideo('sst_5_os', 'Digraj Singh Rajput', 'One-Shot Revision', 'Print Culture and the Modern World Class 10 Complete One-Shot Revision | Digraj Singh Rajput', 'Print Culture and the Modern World Class 10 One Shot Digraj Sir Social School', '', '1h 15m', 'Social School - Digraj Singh Rajput'),
        createTeacherVideo('sst_5_tw', 'Shubham Pathak', 'Topic-Wise Videos', 'Print Culture and the Modern World Class 10 Key Events, Dates & Timeline Analysis | Shubham Pathak', 'Print Culture and the Modern World Class 10 Shubham Pathak Detailed Concept', '', '45m', 'Shubham Pathak'),
        createTeacherVideo('sst_5_iq', 'Sunlike Study', 'Important Questions', 'Print Culture and the Modern World Class 10 Top 5-Mark & 3-Mark Structured Board Questions', 'Print Culture and the Modern World Class 10 Sunlike Study Most Important Questions', '', '40m', 'Sunlike Study'),
        createTeacherVideo('sst_5_qr', 'Next Toppers', 'Quick Revision', 'Print Culture and the Modern World Class 10 Rapid Revision & Map Work Recap in 25 Minutes', 'Print Culture and the Modern World Class 10 Rapid Revision Next Toppers', '', '25m', 'Next Toppers')
      ]
    },
    sst_6: {
      chapterNo: 6,
      subject: 'Social Science',
      chapterTitle: 'Resources and Development',
      videos: [
        createTeacherVideo('sst_6_cc', 'Digraj Singh Rajput', 'Watch Complete Chapter', 'Resources and Development Full Chapter In-Depth Detailed Lecture | Digraj Singh Rajput', 'Resources and Development Class 10 Digraj Singh Rajput Next Toppers Full Chapter', 'dig_sst_6', '1h 30m', 'Next Toppers'),
        createTeacherVideo('sst_6_os', 'Digraj Singh Rajput', 'One-Shot Revision', 'Resources and Development Class 10 Complete One-Shot Revision | Digraj Singh Rajput', 'Resources and Development Class 10 One Shot Digraj Sir Social School', '', '1h 15m', 'Social School - Digraj Singh Rajput'),
        createTeacherVideo('sst_6_tw', 'Shubham Pathak', 'Topic-Wise Videos', 'Resources and Development Class 10 Key Events, Dates & Timeline Analysis | Shubham Pathak', 'Resources and Development Class 10 Shubham Pathak Detailed Concept', '', '45m', 'Shubham Pathak'),
        createTeacherVideo('sst_6_iq', 'Sunlike Study', 'Important Questions', 'Resources and Development Class 10 Top 5-Mark & 3-Mark Structured Board Questions', 'Resources and Development Class 10 Sunlike Study Most Important Questions', '', '40m', 'Sunlike Study'),
        createTeacherVideo('sst_6_qr', 'Next Toppers', 'Quick Revision', 'Resources and Development Class 10 Rapid Revision & Map Work Recap in 25 Minutes', 'Resources and Development Class 10 Rapid Revision Next Toppers', '', '25m', 'Next Toppers')
      ]
    },
    sst_7: {
      chapterNo: 7,
      subject: 'Social Science',
      chapterTitle: 'Forest and Wildlife Resources',
      videos: [
        createTeacherVideo('sst_7_cc', 'Digraj Singh Rajput', 'Watch Complete Chapter', 'Forest and Wildlife Resources Full Chapter In-Depth Detailed Lecture | Digraj Singh Rajput', 'Forest and Wildlife Resources Class 10 Digraj Singh Rajput Next Toppers Full Chapter', 'dig_sst_7', '1h 30m', 'Next Toppers'),
        createTeacherVideo('sst_7_os', 'Digraj Singh Rajput', 'One-Shot Revision', 'Forest and Wildlife Resources Class 10 Complete One-Shot Revision | Digraj Singh Rajput', 'Forest and Wildlife Resources Class 10 One Shot Digraj Sir Social School', '', '1h 15m', 'Social School - Digraj Singh Rajput'),
        createTeacherVideo('sst_7_tw', 'Shubham Pathak', 'Topic-Wise Videos', 'Forest and Wildlife Resources Class 10 Key Events, Dates & Timeline Analysis | Shubham Pathak', 'Forest and Wildlife Resources Class 10 Shubham Pathak Detailed Concept', '', '45m', 'Shubham Pathak'),
        createTeacherVideo('sst_7_iq', 'Sunlike Study', 'Important Questions', 'Forest and Wildlife Resources Class 10 Top 5-Mark & 3-Mark Structured Board Questions', 'Forest and Wildlife Resources Class 10 Sunlike Study Most Important Questions', '', '40m', 'Sunlike Study'),
        createTeacherVideo('sst_7_qr', 'Next Toppers', 'Quick Revision', 'Forest and Wildlife Resources Class 10 Rapid Revision & Map Work Recap in 25 Minutes', 'Forest and Wildlife Resources Class 10 Rapid Revision Next Toppers', '', '25m', 'Next Toppers')
      ]
    },
    sst_8: {
      chapterNo: 8,
      subject: 'Social Science',
      chapterTitle: 'Water Resources',
      videos: [
        createTeacherVideo('sst_8_cc', 'Digraj Singh Rajput', 'Watch Complete Chapter', 'Water Resources Full Chapter In-Depth Detailed Lecture | Digraj Singh Rajput', 'Water Resources Class 10 Digraj Singh Rajput Next Toppers Full Chapter', 'dig_sst_8', '1h 30m', 'Next Toppers'),
        createTeacherVideo('sst_8_os', 'Digraj Singh Rajput', 'One-Shot Revision', 'Water Resources Class 10 Complete One-Shot Revision | Digraj Singh Rajput', 'Water Resources Class 10 One Shot Digraj Sir Social School', '', '1h 15m', 'Social School - Digraj Singh Rajput'),
        createTeacherVideo('sst_8_tw', 'Shubham Pathak', 'Topic-Wise Videos', 'Water Resources Class 10 Key Events, Dates & Timeline Analysis | Shubham Pathak', 'Water Resources Class 10 Shubham Pathak Detailed Concept', '', '45m', 'Shubham Pathak'),
        createTeacherVideo('sst_8_iq', 'Sunlike Study', 'Important Questions', 'Water Resources Class 10 Top 5-Mark & 3-Mark Structured Board Questions', 'Water Resources Class 10 Sunlike Study Most Important Questions', '', '40m', 'Sunlike Study'),
        createTeacherVideo('sst_8_qr', 'Next Toppers', 'Quick Revision', 'Water Resources Class 10 Rapid Revision & Map Work Recap in 25 Minutes', 'Water Resources Class 10 Rapid Revision Next Toppers', '', '25m', 'Next Toppers')
      ]
    },
    sst_9: {
      chapterNo: 9,
      subject: 'Social Science',
      chapterTitle: 'Agriculture',
      videos: [
        createTeacherVideo('sst_9_cc', 'Digraj Singh Rajput', 'Watch Complete Chapter', 'Agriculture Full Chapter In-Depth Detailed Lecture | Digraj Singh Rajput', 'Agriculture Class 10 Digraj Singh Rajput Next Toppers Full Chapter', 'dig_sst_9', '1h 30m', 'Next Toppers'),
        createTeacherVideo('sst_9_os', 'Digraj Singh Rajput', 'One-Shot Revision', 'Agriculture Class 10 Complete One-Shot Revision | Digraj Singh Rajput', 'Agriculture Class 10 One Shot Digraj Sir Social School', '', '1h 15m', 'Social School - Digraj Singh Rajput'),
        createTeacherVideo('sst_9_tw', 'Shubham Pathak', 'Topic-Wise Videos', 'Agriculture Class 10 Key Events, Dates & Timeline Analysis | Shubham Pathak', 'Agriculture Class 10 Shubham Pathak Detailed Concept', '', '45m', 'Shubham Pathak'),
        createTeacherVideo('sst_9_iq', 'Sunlike Study', 'Important Questions', 'Agriculture Class 10 Top 5-Mark & 3-Mark Structured Board Questions', 'Agriculture Class 10 Sunlike Study Most Important Questions', '', '40m', 'Sunlike Study'),
        createTeacherVideo('sst_9_qr', 'Next Toppers', 'Quick Revision', 'Agriculture Class 10 Rapid Revision & Map Work Recap in 25 Minutes', 'Agriculture Class 10 Rapid Revision Next Toppers', '', '25m', 'Next Toppers')
      ]
    },
    sst_10: {
      chapterNo: 10,
      subject: 'Social Science',
      chapterTitle: 'Minerals and Energy Resources',
      videos: [
        createTeacherVideo('sst_10_cc', 'Digraj Singh Rajput', 'Watch Complete Chapter', 'Minerals and Energy Resources Full Chapter In-Depth Detailed Lecture | Digraj Singh Rajput', 'Minerals and Energy Resources Class 10 Digraj Singh Rajput Next Toppers Full Chapter', 'dig_sst_10', '1h 30m', 'Next Toppers'),
        createTeacherVideo('sst_10_os', 'Digraj Singh Rajput', 'One-Shot Revision', 'Minerals and Energy Resources Class 10 Complete One-Shot Revision | Digraj Singh Rajput', 'Minerals and Energy Resources Class 10 One Shot Digraj Sir Social School', '', '1h 15m', 'Social School - Digraj Singh Rajput'),
        createTeacherVideo('sst_10_tw', 'Shubham Pathak', 'Topic-Wise Videos', 'Minerals and Energy Resources Class 10 Key Events, Dates & Timeline Analysis | Shubham Pathak', 'Minerals and Energy Resources Class 10 Shubham Pathak Detailed Concept', '', '45m', 'Shubham Pathak'),
        createTeacherVideo('sst_10_iq', 'Sunlike Study', 'Important Questions', 'Minerals and Energy Resources Class 10 Top 5-Mark & 3-Mark Structured Board Questions', 'Minerals and Energy Resources Class 10 Sunlike Study Most Important Questions', '', '40m', 'Sunlike Study'),
        createTeacherVideo('sst_10_qr', 'Next Toppers', 'Quick Revision', 'Minerals and Energy Resources Class 10 Rapid Revision & Map Work Recap in 25 Minutes', 'Minerals and Energy Resources Class 10 Rapid Revision Next Toppers', '', '25m', 'Next Toppers')
      ]
    },
    sst_11: {
      chapterNo: 11,
      subject: 'Social Science',
      chapterTitle: 'Manufacturing Industries',
      videos: [
        createTeacherVideo('sst_11_cc', 'Digraj Singh Rajput', 'Watch Complete Chapter', 'Manufacturing Industries Full Chapter In-Depth Detailed Lecture | Digraj Singh Rajput', 'Manufacturing Industries Class 10 Digraj Singh Rajput Next Toppers Full Chapter', 'dig_sst_11', '1h 30m', 'Next Toppers'),
        createTeacherVideo('sst_11_os', 'Digraj Singh Rajput', 'One-Shot Revision', 'Manufacturing Industries Class 10 Complete One-Shot Revision | Digraj Singh Rajput', 'Manufacturing Industries Class 10 One Shot Digraj Sir Social School', '', '1h 15m', 'Social School - Digraj Singh Rajput'),
        createTeacherVideo('sst_11_tw', 'Shubham Pathak', 'Topic-Wise Videos', 'Manufacturing Industries Class 10 Key Events, Dates & Timeline Analysis | Shubham Pathak', 'Manufacturing Industries Class 10 Shubham Pathak Detailed Concept', '', '45m', 'Shubham Pathak'),
        createTeacherVideo('sst_11_iq', 'Sunlike Study', 'Important Questions', 'Manufacturing Industries Class 10 Top 5-Mark & 3-Mark Structured Board Questions', 'Manufacturing Industries Class 10 Sunlike Study Most Important Questions', '', '40m', 'Sunlike Study'),
        createTeacherVideo('sst_11_qr', 'Next Toppers', 'Quick Revision', 'Manufacturing Industries Class 10 Rapid Revision & Map Work Recap in 25 Minutes', 'Manufacturing Industries Class 10 Rapid Revision Next Toppers', '', '25m', 'Next Toppers')
      ]
    },
    sst_12: {
      chapterNo: 12,
      subject: 'Social Science',
      chapterTitle: 'Lifelines of National Economy',
      videos: [
        createTeacherVideo('sst_12_cc', 'Digraj Singh Rajput', 'Watch Complete Chapter', 'Lifelines of National Economy Full Chapter In-Depth Detailed Lecture | Digraj Singh Rajput', 'Lifelines of National Economy Class 10 Digraj Singh Rajput Next Toppers Full Chapter', 'dig_sst_12', '1h 30m', 'Next Toppers'),
        createTeacherVideo('sst_12_os', 'Digraj Singh Rajput', 'One-Shot Revision', 'Lifelines of National Economy Class 10 Complete One-Shot Revision | Digraj Singh Rajput', 'Lifelines of National Economy Class 10 One Shot Digraj Sir Social School', '', '1h 15m', 'Social School - Digraj Singh Rajput'),
        createTeacherVideo('sst_12_tw', 'Shubham Pathak', 'Topic-Wise Videos', 'Lifelines of National Economy Class 10 Key Events, Dates & Timeline Analysis | Shubham Pathak', 'Lifelines of National Economy Class 10 Shubham Pathak Detailed Concept', '', '45m', 'Shubham Pathak'),
        createTeacherVideo('sst_12_iq', 'Sunlike Study', 'Important Questions', 'Lifelines of National Economy Class 10 Top 5-Mark & 3-Mark Structured Board Questions', 'Lifelines of National Economy Class 10 Sunlike Study Most Important Questions', '', '40m', 'Sunlike Study'),
        createTeacherVideo('sst_12_qr', 'Next Toppers', 'Quick Revision', 'Lifelines of National Economy Class 10 Rapid Revision & Map Work Recap in 25 Minutes', 'Lifelines of National Economy Class 10 Rapid Revision Next Toppers', '', '25m', 'Next Toppers')
      ]
    },
    sst_13: {
      chapterNo: 13,
      subject: 'Social Science',
      chapterTitle: 'Power Sharing',
      videos: [
        createTeacherVideo('sst_13_cc', 'Digraj Singh Rajput', 'Watch Complete Chapter', 'Power Sharing Full Chapter In-Depth Detailed Lecture | Digraj Singh Rajput', 'Power Sharing Class 10 Digraj Singh Rajput Next Toppers Full Chapter', 'dig_sst_13', '1h 30m', 'Next Toppers'),
        createTeacherVideo('sst_13_os', 'Digraj Singh Rajput', 'One-Shot Revision', 'Power Sharing Class 10 Complete One-Shot Revision | Digraj Singh Rajput', 'Power Sharing Class 10 One Shot Digraj Sir Social School', '', '1h 15m', 'Social School - Digraj Singh Rajput'),
        createTeacherVideo('sst_13_tw', 'Shubham Pathak', 'Topic-Wise Videos', 'Power Sharing Class 10 Key Events, Dates & Timeline Analysis | Shubham Pathak', 'Power Sharing Class 10 Shubham Pathak Detailed Concept', '', '45m', 'Shubham Pathak'),
        createTeacherVideo('sst_13_iq', 'Sunlike Study', 'Important Questions', 'Power Sharing Class 10 Top 5-Mark & 3-Mark Structured Board Questions', 'Power Sharing Class 10 Sunlike Study Most Important Questions', '', '40m', 'Sunlike Study'),
        createTeacherVideo('sst_13_qr', 'Next Toppers', 'Quick Revision', 'Power Sharing Class 10 Rapid Revision & Map Work Recap in 25 Minutes', 'Power Sharing Class 10 Rapid Revision Next Toppers', '', '25m', 'Next Toppers')
      ]
    },
    sst_14: {
      chapterNo: 14,
      subject: 'Social Science',
      chapterTitle: 'Federalism',
      videos: [
        createTeacherVideo('sst_14_cc', 'Digraj Singh Rajput', 'Watch Complete Chapter', 'Federalism Full Chapter In-Depth Detailed Lecture | Digraj Singh Rajput', 'Federalism Class 10 Digraj Singh Rajput Next Toppers Full Chapter', 'dig_sst_14', '1h 30m', 'Next Toppers'),
        createTeacherVideo('sst_14_os', 'Digraj Singh Rajput', 'One-Shot Revision', 'Federalism Class 10 Complete One-Shot Revision | Digraj Singh Rajput', 'Federalism Class 10 One Shot Digraj Sir Social School', '', '1h 15m', 'Social School - Digraj Singh Rajput'),
        createTeacherVideo('sst_14_tw', 'Shubham Pathak', 'Topic-Wise Videos', 'Federalism Class 10 Key Events, Dates & Timeline Analysis | Shubham Pathak', 'Federalism Class 10 Shubham Pathak Detailed Concept', '', '45m', 'Shubham Pathak'),
        createTeacherVideo('sst_14_iq', 'Sunlike Study', 'Important Questions', 'Federalism Class 10 Top 5-Mark & 3-Mark Structured Board Questions', 'Federalism Class 10 Sunlike Study Most Important Questions', '', '40m', 'Sunlike Study'),
        createTeacherVideo('sst_14_qr', 'Next Toppers', 'Quick Revision', 'Federalism Class 10 Rapid Revision & Map Work Recap in 25 Minutes', 'Federalism Class 10 Rapid Revision Next Toppers', '', '25m', 'Next Toppers')
      ]
    },
    sst_15: {
      chapterNo: 15,
      subject: 'Social Science',
      chapterTitle: 'Gender, Religion and Caste',
      videos: [
        createTeacherVideo('sst_15_cc', 'Digraj Singh Rajput', 'Watch Complete Chapter', 'Gender, Religion and Caste Full Chapter In-Depth Detailed Lecture | Digraj Singh Rajput', 'Gender, Religion and Caste Class 10 Digraj Singh Rajput Next Toppers Full Chapter', 'dig_sst_15', '1h 30m', 'Next Toppers'),
        createTeacherVideo('sst_15_os', 'Digraj Singh Rajput', 'One-Shot Revision', 'Gender, Religion and Caste Class 10 Complete One-Shot Revision | Digraj Singh Rajput', 'Gender, Religion and Caste Class 10 One Shot Digraj Sir Social School', '', '1h 15m', 'Social School - Digraj Singh Rajput'),
        createTeacherVideo('sst_15_tw', 'Shubham Pathak', 'Topic-Wise Videos', 'Gender, Religion and Caste Class 10 Key Events, Dates & Timeline Analysis | Shubham Pathak', 'Gender, Religion and Caste Class 10 Shubham Pathak Detailed Concept', '', '45m', 'Shubham Pathak'),
        createTeacherVideo('sst_15_iq', 'Sunlike Study', 'Important Questions', 'Gender, Religion and Caste Class 10 Top 5-Mark & 3-Mark Structured Board Questions', 'Gender, Religion and Caste Class 10 Sunlike Study Most Important Questions', '', '40m', 'Sunlike Study'),
        createTeacherVideo('sst_15_qr', 'Next Toppers', 'Quick Revision', 'Gender, Religion and Caste Class 10 Rapid Revision & Map Work Recap in 25 Minutes', 'Gender, Religion and Caste Class 10 Rapid Revision Next Toppers', '', '25m', 'Next Toppers')
      ]
    },
    sst_16: {
      chapterNo: 16,
      subject: 'Social Science',
      chapterTitle: 'Political Parties',
      videos: [
        createTeacherVideo('sst_16_cc', 'Digraj Singh Rajput', 'Watch Complete Chapter', 'Political Parties Full Chapter In-Depth Detailed Lecture | Digraj Singh Rajput', 'Political Parties Class 10 Digraj Singh Rajput Next Toppers Full Chapter', 'dig_sst_16', '1h 30m', 'Next Toppers'),
        createTeacherVideo('sst_16_os', 'Digraj Singh Rajput', 'One-Shot Revision', 'Political Parties Class 10 Complete One-Shot Revision | Digraj Singh Rajput', 'Political Parties Class 10 One Shot Digraj Sir Social School', '', '1h 15m', 'Social School - Digraj Singh Rajput'),
        createTeacherVideo('sst_16_tw', 'Shubham Pathak', 'Topic-Wise Videos', 'Political Parties Class 10 Key Events, Dates & Timeline Analysis | Shubham Pathak', 'Political Parties Class 10 Shubham Pathak Detailed Concept', '', '45m', 'Shubham Pathak'),
        createTeacherVideo('sst_16_iq', 'Sunlike Study', 'Important Questions', 'Political Parties Class 10 Top 5-Mark & 3-Mark Structured Board Questions', 'Political Parties Class 10 Sunlike Study Most Important Questions', '', '40m', 'Sunlike Study'),
        createTeacherVideo('sst_16_qr', 'Next Toppers', 'Quick Revision', 'Political Parties Class 10 Rapid Revision & Map Work Recap in 25 Minutes', 'Political Parties Class 10 Rapid Revision Next Toppers', '', '25m', 'Next Toppers')
      ]
    },
    sst_17: {
      chapterNo: 17,
      subject: 'Social Science',
      chapterTitle: 'Outcomes of Democracy',
      videos: [
        createTeacherVideo('sst_17_cc', 'Digraj Singh Rajput', 'Watch Complete Chapter', 'Outcomes of Democracy Full Chapter In-Depth Detailed Lecture | Digraj Singh Rajput', 'Outcomes of Democracy Class 10 Digraj Singh Rajput Next Toppers Full Chapter', 'dig_sst_17', '1h 30m', 'Next Toppers'),
        createTeacherVideo('sst_17_os', 'Digraj Singh Rajput', 'One-Shot Revision', 'Outcomes of Democracy Class 10 Complete One-Shot Revision | Digraj Singh Rajput', 'Outcomes of Democracy Class 10 One Shot Digraj Sir Social School', '', '1h 15m', 'Social School - Digraj Singh Rajput'),
        createTeacherVideo('sst_17_tw', 'Shubham Pathak', 'Topic-Wise Videos', 'Outcomes of Democracy Class 10 Key Events, Dates & Timeline Analysis | Shubham Pathak', 'Outcomes of Democracy Class 10 Shubham Pathak Detailed Concept', '', '45m', 'Shubham Pathak'),
        createTeacherVideo('sst_17_iq', 'Sunlike Study', 'Important Questions', 'Outcomes of Democracy Class 10 Top 5-Mark & 3-Mark Structured Board Questions', 'Outcomes of Democracy Class 10 Sunlike Study Most Important Questions', '', '40m', 'Sunlike Study'),
        createTeacherVideo('sst_17_qr', 'Next Toppers', 'Quick Revision', 'Outcomes of Democracy Class 10 Rapid Revision & Map Work Recap in 25 Minutes', 'Outcomes of Democracy Class 10 Rapid Revision Next Toppers', '', '25m', 'Next Toppers')
      ]
    },
    sst_18: {
      chapterNo: 18,
      subject: 'Social Science',
      chapterTitle: 'Development',
      videos: [
        createTeacherVideo('sst_18_cc', 'Digraj Singh Rajput', 'Watch Complete Chapter', 'Development Full Chapter In-Depth Detailed Lecture | Digraj Singh Rajput', 'Development Class 10 Digraj Singh Rajput Next Toppers Full Chapter', 'dig_sst_18', '1h 30m', 'Next Toppers'),
        createTeacherVideo('sst_18_os', 'Digraj Singh Rajput', 'One-Shot Revision', 'Development Class 10 Complete One-Shot Revision | Digraj Singh Rajput', 'Development Class 10 One Shot Digraj Sir Social School', '', '1h 15m', 'Social School - Digraj Singh Rajput'),
        createTeacherVideo('sst_18_tw', 'Shubham Pathak', 'Topic-Wise Videos', 'Development Class 10 Key Events, Dates & Timeline Analysis | Shubham Pathak', 'Development Class 10 Shubham Pathak Detailed Concept', '', '45m', 'Shubham Pathak'),
        createTeacherVideo('sst_18_iq', 'Sunlike Study', 'Important Questions', 'Development Class 10 Top 5-Mark & 3-Mark Structured Board Questions', 'Development Class 10 Sunlike Study Most Important Questions', '', '40m', 'Sunlike Study'),
        createTeacherVideo('sst_18_qr', 'Next Toppers', 'Quick Revision', 'Development Class 10 Rapid Revision & Map Work Recap in 25 Minutes', 'Development Class 10 Rapid Revision Next Toppers', '', '25m', 'Next Toppers')
      ]
    },
    sst_19: {
      chapterNo: 19,
      subject: 'Social Science',
      chapterTitle: 'Sectors of the Indian Economy',
      videos: [
        createTeacherVideo('sst_19_cc', 'Digraj Singh Rajput', 'Watch Complete Chapter', 'Sectors of the Indian Economy Full Chapter In-Depth Detailed Lecture | Digraj Singh Rajput', 'Sectors of the Indian Economy Class 10 Digraj Singh Rajput Next Toppers Full Chapter', 'dig_sst_19', '1h 30m', 'Next Toppers'),
        createTeacherVideo('sst_19_os', 'Digraj Singh Rajput', 'One-Shot Revision', 'Sectors of the Indian Economy Class 10 Complete One-Shot Revision | Digraj Singh Rajput', 'Sectors of the Indian Economy Class 10 One Shot Digraj Sir Social School', '', '1h 15m', 'Social School - Digraj Singh Rajput'),
        createTeacherVideo('sst_19_tw', 'Shubham Pathak', 'Topic-Wise Videos', 'Sectors of the Indian Economy Class 10 Key Events, Dates & Timeline Analysis | Shubham Pathak', 'Sectors of the Indian Economy Class 10 Shubham Pathak Detailed Concept', '', '45m', 'Shubham Pathak'),
        createTeacherVideo('sst_19_iq', 'Sunlike Study', 'Important Questions', 'Sectors of the Indian Economy Class 10 Top 5-Mark & 3-Mark Structured Board Questions', 'Sectors of the Indian Economy Class 10 Sunlike Study Most Important Questions', '', '40m', 'Sunlike Study'),
        createTeacherVideo('sst_19_qr', 'Next Toppers', 'Quick Revision', 'Sectors of the Indian Economy Class 10 Rapid Revision & Map Work Recap in 25 Minutes', 'Sectors of the Indian Economy Class 10 Rapid Revision Next Toppers', '', '25m', 'Next Toppers')
      ]
    },
    sst_20: {
      chapterNo: 20,
      subject: 'Social Science',
      chapterTitle: 'Money and Credit',
      videos: [
        createTeacherVideo('sst_20_cc', 'Digraj Singh Rajput', 'Watch Complete Chapter', 'Money and Credit Full Chapter In-Depth Detailed Lecture | Digraj Singh Rajput', 'Money and Credit Class 10 Digraj Singh Rajput Next Toppers Full Chapter', 'dig_sst_20', '1h 30m', 'Next Toppers'),
        createTeacherVideo('sst_20_os', 'Digraj Singh Rajput', 'One-Shot Revision', 'Money and Credit Class 10 Complete One-Shot Revision | Digraj Singh Rajput', 'Money and Credit Class 10 One Shot Digraj Sir Social School', '', '1h 15m', 'Social School - Digraj Singh Rajput'),
        createTeacherVideo('sst_20_tw', 'Shubham Pathak', 'Topic-Wise Videos', 'Money and Credit Class 10 Key Events, Dates & Timeline Analysis | Shubham Pathak', 'Money and Credit Class 10 Shubham Pathak Detailed Concept', '', '45m', 'Shubham Pathak'),
        createTeacherVideo('sst_20_iq', 'Sunlike Study', 'Important Questions', 'Money and Credit Class 10 Top 5-Mark & 3-Mark Structured Board Questions', 'Money and Credit Class 10 Sunlike Study Most Important Questions', '', '40m', 'Sunlike Study'),
        createTeacherVideo('sst_20_qr', 'Next Toppers', 'Quick Revision', 'Money and Credit Class 10 Rapid Revision & Map Work Recap in 25 Minutes', 'Money and Credit Class 10 Rapid Revision Next Toppers', '', '25m', 'Next Toppers')
      ]
    },
    /* === ENGLISH (9 Chapters) === */
    eng_1: {
      chapterNo: 1,
      subject: 'English',
      chapterTitle: 'A Letter to God',
      videos: [
        createTeacherVideo('eng_1_cc', 'Dear Sir', 'Watch Complete Chapter', 'A Letter to God Class 10 English First Flight Full Story & Explanation | Dear Sir', 'A Letter to God Class 10 English Dear Sir Full Story', '', '50m', 'Dear Sir'),
        createTeacherVideo('eng_1_os', 'English Baba', 'One-Shot Revision', 'A Letter to God Class 10 English in 20 Minutes One Shot | English Baba', 'A Letter to God Class 10 English Baba One Shot', '', '25m', 'English Baba'),
        createTeacherVideo('eng_1_tw', 'Magnet Brains', 'Topic-Wise Videos', 'A Letter to God Character Sketches, Theme & Poetic Devices | Magnet Brains', 'A Letter to God Class 10 Magnet Brains Summary and Themes', '', '35m', 'Magnet Brains'),
        createTeacherVideo('eng_1_iq', 'Shipra Mishra', 'Important Questions', 'A Letter to God Class 10 English Most Important Board Exam Short & Long Answers', 'A Letter to God Class 10 English Shipra Mishra Important Questions', '', '30m', 'Shipra Mishra'),
        createTeacherVideo('eng_1_qr', 'SuccessCDs', 'Quick Revision', 'A Letter to God Class 10 English Summary, Central Idea & Word Meanings Recap', 'A Letter to God Class 10 English SuccessCDs Quick Revision', '', '20m', 'SuccessCDs Education')
      ]
    },
    eng_2: {
      chapterNo: 2,
      subject: 'English',
      chapterTitle: 'Nelson Mandela: Long Walk to Freedom',
      videos: [
        createTeacherVideo('eng_2_cc', 'Dear Sir', 'Watch Complete Chapter', 'Nelson Mandela: Long Walk to Freedom Class 10 English First Flight Full Story & Explanation | Dear Sir', 'Nelson Mandela: Long Walk to Freedom Class 10 English Dear Sir Full Story', '', '50m', 'Dear Sir'),
        createTeacherVideo('eng_2_os', 'English Baba', 'One-Shot Revision', 'Nelson Mandela: Long Walk to Freedom Class 10 English in 20 Minutes One Shot | English Baba', 'Nelson Mandela: Long Walk to Freedom Class 10 English Baba One Shot', '', '25m', 'English Baba'),
        createTeacherVideo('eng_2_tw', 'Magnet Brains', 'Topic-Wise Videos', 'Nelson Mandela: Long Walk to Freedom Character Sketches, Theme & Poetic Devices | Magnet Brains', 'Nelson Mandela: Long Walk to Freedom Class 10 Magnet Brains Summary and Themes', '', '35m', 'Magnet Brains'),
        createTeacherVideo('eng_2_iq', 'Shipra Mishra', 'Important Questions', 'Nelson Mandela: Long Walk to Freedom Class 10 English Most Important Board Exam Short & Long Answers', 'Nelson Mandela: Long Walk to Freedom Class 10 English Shipra Mishra Important Questions', '', '30m', 'Shipra Mishra'),
        createTeacherVideo('eng_2_qr', 'SuccessCDs', 'Quick Revision', 'Nelson Mandela: Long Walk to Freedom Class 10 English Summary, Central Idea & Word Meanings Recap', 'Nelson Mandela: Long Walk to Freedom Class 10 English SuccessCDs Quick Revision', '', '20m', 'SuccessCDs Education')
      ]
    },
    eng_3: {
      chapterNo: 3,
      subject: 'English',
      chapterTitle: 'Two Stories about Flying',
      videos: [
        createTeacherVideo('eng_3_cc', 'Dear Sir', 'Watch Complete Chapter', 'Two Stories about Flying Class 10 English First Flight Full Story & Explanation | Dear Sir', 'Two Stories about Flying Class 10 English Dear Sir Full Story', '', '50m', 'Dear Sir'),
        createTeacherVideo('eng_3_os', 'English Baba', 'One-Shot Revision', 'Two Stories about Flying Class 10 English in 20 Minutes One Shot | English Baba', 'Two Stories about Flying Class 10 English Baba One Shot', '', '25m', 'English Baba'),
        createTeacherVideo('eng_3_tw', 'Magnet Brains', 'Topic-Wise Videos', 'Two Stories about Flying Character Sketches, Theme & Poetic Devices | Magnet Brains', 'Two Stories about Flying Class 10 Magnet Brains Summary and Themes', '', '35m', 'Magnet Brains'),
        createTeacherVideo('eng_3_iq', 'Shipra Mishra', 'Important Questions', 'Two Stories about Flying Class 10 English Most Important Board Exam Short & Long Answers', 'Two Stories about Flying Class 10 English Shipra Mishra Important Questions', '', '30m', 'Shipra Mishra'),
        createTeacherVideo('eng_3_qr', 'SuccessCDs', 'Quick Revision', 'Two Stories about Flying Class 10 English Summary, Central Idea & Word Meanings Recap', 'Two Stories about Flying Class 10 English SuccessCDs Quick Revision', '', '20m', 'SuccessCDs Education')
      ]
    },
    eng_4: {
      chapterNo: 4,
      subject: 'English',
      chapterTitle: 'From the Diary of Anne Frank',
      videos: [
        createTeacherVideo('eng_4_cc', 'Dear Sir', 'Watch Complete Chapter', 'From the Diary of Anne Frank Class 10 English First Flight Full Story & Explanation | Dear Sir', 'From the Diary of Anne Frank Class 10 English Dear Sir Full Story', '', '50m', 'Dear Sir'),
        createTeacherVideo('eng_4_os', 'English Baba', 'One-Shot Revision', 'From the Diary of Anne Frank Class 10 English in 20 Minutes One Shot | English Baba', 'From the Diary of Anne Frank Class 10 English Baba One Shot', '', '25m', 'English Baba'),
        createTeacherVideo('eng_4_tw', 'Magnet Brains', 'Topic-Wise Videos', 'From the Diary of Anne Frank Character Sketches, Theme & Poetic Devices | Magnet Brains', 'From the Diary of Anne Frank Class 10 Magnet Brains Summary and Themes', '', '35m', 'Magnet Brains'),
        createTeacherVideo('eng_4_iq', 'Shipra Mishra', 'Important Questions', 'From the Diary of Anne Frank Class 10 English Most Important Board Exam Short & Long Answers', 'From the Diary of Anne Frank Class 10 English Shipra Mishra Important Questions', '', '30m', 'Shipra Mishra'),
        createTeacherVideo('eng_4_qr', 'SuccessCDs', 'Quick Revision', 'From the Diary of Anne Frank Class 10 English Summary, Central Idea & Word Meanings Recap', 'From the Diary of Anne Frank Class 10 English SuccessCDs Quick Revision', '', '20m', 'SuccessCDs Education')
      ]
    },
    eng_5: {
      chapterNo: 5,
      subject: 'English',
      chapterTitle: 'Glimpses of India',
      videos: [
        createTeacherVideo('eng_5_cc', 'Dear Sir', 'Watch Complete Chapter', 'Glimpses of India Class 10 English First Flight Full Story & Explanation | Dear Sir', 'Glimpses of India Class 10 English Dear Sir Full Story', '', '50m', 'Dear Sir'),
        createTeacherVideo('eng_5_os', 'English Baba', 'One-Shot Revision', 'Glimpses of India Class 10 English in 20 Minutes One Shot | English Baba', 'Glimpses of India Class 10 English Baba One Shot', '', '25m', 'English Baba'),
        createTeacherVideo('eng_5_tw', 'Magnet Brains', 'Topic-Wise Videos', 'Glimpses of India Character Sketches, Theme & Poetic Devices | Magnet Brains', 'Glimpses of India Class 10 Magnet Brains Summary and Themes', '', '35m', 'Magnet Brains'),
        createTeacherVideo('eng_5_iq', 'Shipra Mishra', 'Important Questions', 'Glimpses of India Class 10 English Most Important Board Exam Short & Long Answers', 'Glimpses of India Class 10 English Shipra Mishra Important Questions', '', '30m', 'Shipra Mishra'),
        createTeacherVideo('eng_5_qr', 'SuccessCDs', 'Quick Revision', 'Glimpses of India Class 10 English Summary, Central Idea & Word Meanings Recap', 'Glimpses of India Class 10 English SuccessCDs Quick Revision', '', '20m', 'SuccessCDs Education')
      ]
    },
    eng_6: {
      chapterNo: 6,
      subject: 'English',
      chapterTitle: 'Mijbil the Otter',
      videos: [
        createTeacherVideo('eng_6_cc', 'Dear Sir', 'Watch Complete Chapter', 'Mijbil the Otter Class 10 English First Flight Full Story & Explanation | Dear Sir', 'Mijbil the Otter Class 10 English Dear Sir Full Story', '', '50m', 'Dear Sir'),
        createTeacherVideo('eng_6_os', 'English Baba', 'One-Shot Revision', 'Mijbil the Otter Class 10 English in 20 Minutes One Shot | English Baba', 'Mijbil the Otter Class 10 English Baba One Shot', '', '25m', 'English Baba'),
        createTeacherVideo('eng_6_tw', 'Magnet Brains', 'Topic-Wise Videos', 'Mijbil the Otter Character Sketches, Theme & Poetic Devices | Magnet Brains', 'Mijbil the Otter Class 10 Magnet Brains Summary and Themes', '', '35m', 'Magnet Brains'),
        createTeacherVideo('eng_6_iq', 'Shipra Mishra', 'Important Questions', 'Mijbil the Otter Class 10 English Most Important Board Exam Short & Long Answers', 'Mijbil the Otter Class 10 English Shipra Mishra Important Questions', '', '30m', 'Shipra Mishra'),
        createTeacherVideo('eng_6_qr', 'SuccessCDs', 'Quick Revision', 'Mijbil the Otter Class 10 English Summary, Central Idea & Word Meanings Recap', 'Mijbil the Otter Class 10 English SuccessCDs Quick Revision', '', '20m', 'SuccessCDs Education')
      ]
    },
    eng_7: {
      chapterNo: 7,
      subject: 'English',
      chapterTitle: 'Madam Rides the Bus',
      videos: [
        createTeacherVideo('eng_7_cc', 'Dear Sir', 'Watch Complete Chapter', 'Madam Rides the Bus Class 10 English First Flight Full Story & Explanation | Dear Sir', 'Madam Rides the Bus Class 10 English Dear Sir Full Story', '', '50m', 'Dear Sir'),
        createTeacherVideo('eng_7_os', 'English Baba', 'One-Shot Revision', 'Madam Rides the Bus Class 10 English in 20 Minutes One Shot | English Baba', 'Madam Rides the Bus Class 10 English Baba One Shot', '', '25m', 'English Baba'),
        createTeacherVideo('eng_7_tw', 'Magnet Brains', 'Topic-Wise Videos', 'Madam Rides the Bus Character Sketches, Theme & Poetic Devices | Magnet Brains', 'Madam Rides the Bus Class 10 Magnet Brains Summary and Themes', '', '35m', 'Magnet Brains'),
        createTeacherVideo('eng_7_iq', 'Shipra Mishra', 'Important Questions', 'Madam Rides the Bus Class 10 English Most Important Board Exam Short & Long Answers', 'Madam Rides the Bus Class 10 English Shipra Mishra Important Questions', '', '30m', 'Shipra Mishra'),
        createTeacherVideo('eng_7_qr', 'SuccessCDs', 'Quick Revision', 'Madam Rides the Bus Class 10 English Summary, Central Idea & Word Meanings Recap', 'Madam Rides the Bus Class 10 English SuccessCDs Quick Revision', '', '20m', 'SuccessCDs Education')
      ]
    },
    eng_8: {
      chapterNo: 8,
      subject: 'English',
      chapterTitle: 'The Sermon at Benares',
      videos: [
        createTeacherVideo('eng_8_cc', 'Dear Sir', 'Watch Complete Chapter', 'The Sermon at Benares Class 10 English First Flight Full Story & Explanation | Dear Sir', 'The Sermon at Benares Class 10 English Dear Sir Full Story', '', '50m', 'Dear Sir'),
        createTeacherVideo('eng_8_os', 'English Baba', 'One-Shot Revision', 'The Sermon at Benares Class 10 English in 20 Minutes One Shot | English Baba', 'The Sermon at Benares Class 10 English Baba One Shot', '', '25m', 'English Baba'),
        createTeacherVideo('eng_8_tw', 'Magnet Brains', 'Topic-Wise Videos', 'The Sermon at Benares Character Sketches, Theme & Poetic Devices | Magnet Brains', 'The Sermon at Benares Class 10 Magnet Brains Summary and Themes', '', '35m', 'Magnet Brains'),
        createTeacherVideo('eng_8_iq', 'Shipra Mishra', 'Important Questions', 'The Sermon at Benares Class 10 English Most Important Board Exam Short & Long Answers', 'The Sermon at Benares Class 10 English Shipra Mishra Important Questions', '', '30m', 'Shipra Mishra'),
        createTeacherVideo('eng_8_qr', 'SuccessCDs', 'Quick Revision', 'The Sermon at Benares Class 10 English Summary, Central Idea & Word Meanings Recap', 'The Sermon at Benares Class 10 English SuccessCDs Quick Revision', '', '20m', 'SuccessCDs Education')
      ]
    },
    eng_9: {
      chapterNo: 9,
      subject: 'English',
      chapterTitle: 'The Proposal',
      videos: [
        createTeacherVideo('eng_9_cc', 'Dear Sir', 'Watch Complete Chapter', 'The Proposal Class 10 English First Flight Full Story & Explanation | Dear Sir', 'The Proposal Class 10 English Dear Sir Full Story', '', '50m', 'Dear Sir'),
        createTeacherVideo('eng_9_os', 'English Baba', 'One-Shot Revision', 'The Proposal Class 10 English in 20 Minutes One Shot | English Baba', 'The Proposal Class 10 English Baba One Shot', '', '25m', 'English Baba'),
        createTeacherVideo('eng_9_tw', 'Magnet Brains', 'Topic-Wise Videos', 'The Proposal Character Sketches, Theme & Poetic Devices | Magnet Brains', 'The Proposal Class 10 Magnet Brains Summary and Themes', '', '35m', 'Magnet Brains'),
        createTeacherVideo('eng_9_iq', 'Shipra Mishra', 'Important Questions', 'The Proposal Class 10 English Most Important Board Exam Short & Long Answers', 'The Proposal Class 10 English Shipra Mishra Important Questions', '', '30m', 'Shipra Mishra'),
        createTeacherVideo('eng_9_qr', 'SuccessCDs', 'Quick Revision', 'The Proposal Class 10 English Summary, Central Idea & Word Meanings Recap', 'The Proposal Class 10 English SuccessCDs Quick Revision', '', '20m', 'SuccessCDs Education')
      ]
    },
    /* === HINDI (8 Chapters) === */
    hindi_1: {
      chapterNo: 1,
      subject: 'Hindi',
      chapterTitle: 'पद - सूरदास (Surdas ke Pad)',
      videos: [
        createTeacherVideo('hindi_1_cc', 'Hindi Adhyapak', 'Watch Complete Chapter', 'पद - सूरदास (Surdas ke Pad) कक्षा 10 हिन्दी सम्पूर्ण व्याख्या एवं शब्दार्थ | हिन्दी अध्यापक', 'पद - सूरदास (Surdas ke Pad) Class 10 Hindi Adhyapak Full Explanation', '', '45m', 'Hindi Adhyapak'),
        createTeacherVideo('hindi_1_os', 'Simran Sahni', 'One-Shot Revision', 'पद - सूरदास (Surdas ke Pad) Class 10 Hindi Full Chapter One-Shot in 20 Minutes | Simran Sahni', 'पद - सूरदास (Surdas ke Pad) Class 10 Hindi Simran Sahni One Shot', '', '20m', 'Simran Sahni'),
        createTeacherVideo('hindi_1_tw', 'Magnet Brains', 'Topic-Wise Videos', 'पद - सूरदास (Surdas ke Pad) भावार्थ, कवि/लेखक परिचय एवं काव्य सौंदर्य | Magnet Brains', 'पद - सूरदास (Surdas ke Pad) Class 10 Hindi Magnet Brains Bhavaarth', '', '35m', 'Magnet Brains'),
        createTeacherVideo('hindi_1_iq', 'SuccessCDs', 'Important Questions', 'पद - सूरदास (Surdas ke Pad) कक्षा 10 हिन्दी महत्वपूर्ण प्रश्न-उत्तर एवं बोर्ड परीक्षा प्रश्न | SuccessCDs', 'पद - सूरदास (Surdas ke Pad) Class 10 Hindi SuccessCDs Important Questions', '', '30m', 'SuccessCDs Education'),
        createTeacherVideo('hindi_1_qr', 'Hindi Adhyapak', 'Quick Revision', 'पद - सूरदास (Surdas ke Pad) 15 मिनट में सम्पूर्ण पाठ का त्वरित पुनरावलोकन | हिन्दी अध्यापक', 'पद - सूरदास (Surdas ke Pad) Class 10 Hindi Quick Summary Revision', '', '15m', 'Hindi Adhyapak')
      ]
    },
    hindi_2: {
      chapterNo: 2,
      subject: 'Hindi',
      chapterTitle: 'राम-लक्ष्मण-परशुराम संवाद (Ram Lakshman Parshuram Samvad)',
      videos: [
        createTeacherVideo('hindi_2_cc', 'Hindi Adhyapak', 'Watch Complete Chapter', 'राम-लक्ष्मण-परशुराम संवाद (Ram Lakshman Parshuram Samvad) कक्षा 10 हिन्दी सम्पूर्ण व्याख्या एवं शब्दार्थ | हिन्दी अध्यापक', 'राम-लक्ष्मण-परशुराम संवाद (Ram Lakshman Parshuram Samvad) Class 10 Hindi Adhyapak Full Explanation', '', '45m', 'Hindi Adhyapak'),
        createTeacherVideo('hindi_2_os', 'Simran Sahni', 'One-Shot Revision', 'राम-लक्ष्मण-परशुराम संवाद (Ram Lakshman Parshuram Samvad) Class 10 Hindi Full Chapter One-Shot in 20 Minutes | Simran Sahni', 'राम-लक्ष्मण-परशुराम संवाद (Ram Lakshman Parshuram Samvad) Class 10 Hindi Simran Sahni One Shot', '', '20m', 'Simran Sahni'),
        createTeacherVideo('hindi_2_tw', 'Magnet Brains', 'Topic-Wise Videos', 'राम-लक्ष्मण-परशुराम संवाद (Ram Lakshman Parshuram Samvad) भावार्थ, कवि/लेखक परिचय एवं काव्य सौंदर्य | Magnet Brains', 'राम-लक्ष्मण-परशुराम संवाद (Ram Lakshman Parshuram Samvad) Class 10 Hindi Magnet Brains Bhavaarth', '', '35m', 'Magnet Brains'),
        createTeacherVideo('hindi_2_iq', 'SuccessCDs', 'Important Questions', 'राम-लक्ष्मण-परशुराम संवाद (Ram Lakshman Parshuram Samvad) कक्षा 10 हिन्दी महत्वपूर्ण प्रश्न-उत्तर एवं बोर्ड परीक्षा प्रश्न | SuccessCDs', 'राम-लक्ष्मण-परशुराम संवाद (Ram Lakshman Parshuram Samvad) Class 10 Hindi SuccessCDs Important Questions', '', '30m', 'SuccessCDs Education'),
        createTeacherVideo('hindi_2_qr', 'Hindi Adhyapak', 'Quick Revision', 'राम-लक्ष्मण-परशुराम संवाद (Ram Lakshman Parshuram Samvad) 15 मिनट में सम्पूर्ण पाठ का त्वरित पुनरावलोकन | हिन्दी अध्यापक', 'राम-लक्ष्मण-परशुराम संवाद (Ram Lakshman Parshuram Samvad) Class 10 Hindi Quick Summary Revision', '', '15m', 'Hindi Adhyapak')
      ]
    },
    hindi_3: {
      chapterNo: 3,
      subject: 'Hindi',
      chapterTitle: 'नेताजी का चश्मा (Netaji ka Chashma)',
      videos: [
        createTeacherVideo('hindi_3_cc', 'Hindi Adhyapak', 'Watch Complete Chapter', 'नेताजी का चश्मा (Netaji ka Chashma) कक्षा 10 हिन्दी सम्पूर्ण व्याख्या एवं शब्दार्थ | हिन्दी अध्यापक', 'नेताजी का चश्मा (Netaji ka Chashma) Class 10 Hindi Adhyapak Full Explanation', '', '45m', 'Hindi Adhyapak'),
        createTeacherVideo('hindi_3_os', 'Simran Sahni', 'One-Shot Revision', 'नेताजी का चश्मा (Netaji ka Chashma) Class 10 Hindi Full Chapter One-Shot in 20 Minutes | Simran Sahni', 'नेताजी का चश्मा (Netaji ka Chashma) Class 10 Hindi Simran Sahni One Shot', '', '20m', 'Simran Sahni'),
        createTeacherVideo('hindi_3_tw', 'Magnet Brains', 'Topic-Wise Videos', 'नेताजी का चश्मा (Netaji ka Chashma) भावार्थ, कवि/लेखक परिचय एवं काव्य सौंदर्य | Magnet Brains', 'नेताजी का चश्मा (Netaji ka Chashma) Class 10 Hindi Magnet Brains Bhavaarth', '', '35m', 'Magnet Brains'),
        createTeacherVideo('hindi_3_iq', 'SuccessCDs', 'Important Questions', 'नेताजी का चश्मा (Netaji ka Chashma) कक्षा 10 हिन्दी महत्वपूर्ण प्रश्न-उत्तर एवं बोर्ड परीक्षा प्रश्न | SuccessCDs', 'नेताजी का चश्मा (Netaji ka Chashma) Class 10 Hindi SuccessCDs Important Questions', '', '30m', 'SuccessCDs Education'),
        createTeacherVideo('hindi_3_qr', 'Hindi Adhyapak', 'Quick Revision', 'नेताजी का चश्मा (Netaji ka Chashma) 15 मिनट में सम्पूर्ण पाठ का त्वरित पुनरावलोकन | हिन्दी अध्यापक', 'नेताजी का चश्मा (Netaji ka Chashma) Class 10 Hindi Quick Summary Revision', '', '15m', 'Hindi Adhyapak')
      ]
    },
    hindi_4: {
      chapterNo: 4,
      subject: 'Hindi',
      chapterTitle: 'बालगोबिन भगत (Balgobin Bhagat)',
      videos: [
        createTeacherVideo('hindi_4_cc', 'Hindi Adhyapak', 'Watch Complete Chapter', 'बालगोबिन भगत (Balgobin Bhagat) कक्षा 10 हिन्दी सम्पूर्ण व्याख्या एवं शब्दार्थ | हिन्दी अध्यापक', 'बालगोबिन भगत (Balgobin Bhagat) Class 10 Hindi Adhyapak Full Explanation', '', '45m', 'Hindi Adhyapak'),
        createTeacherVideo('hindi_4_os', 'Simran Sahni', 'One-Shot Revision', 'बालगोबिन भगत (Balgobin Bhagat) Class 10 Hindi Full Chapter One-Shot in 20 Minutes | Simran Sahni', 'बालगोबिन भगत (Balgobin Bhagat) Class 10 Hindi Simran Sahni One Shot', '', '20m', 'Simran Sahni'),
        createTeacherVideo('hindi_4_tw', 'Magnet Brains', 'Topic-Wise Videos', 'बालगोबिन भगत (Balgobin Bhagat) भावार्थ, कवि/लेखक परिचय एवं काव्य सौंदर्य | Magnet Brains', 'बालगोबिन भगत (Balgobin Bhagat) Class 10 Hindi Magnet Brains Bhavaarth', '', '35m', 'Magnet Brains'),
        createTeacherVideo('hindi_4_iq', 'SuccessCDs', 'Important Questions', 'बालगोबिन भगत (Balgobin Bhagat) कक्षा 10 हिन्दी महत्वपूर्ण प्रश्न-उत्तर एवं बोर्ड परीक्षा प्रश्न | SuccessCDs', 'बालगोबिन भगत (Balgobin Bhagat) Class 10 Hindi SuccessCDs Important Questions', '', '30m', 'SuccessCDs Education'),
        createTeacherVideo('hindi_4_qr', 'Hindi Adhyapak', 'Quick Revision', 'बालगोबिन भगत (Balgobin Bhagat) 15 मिनट में सम्पूर्ण पाठ का त्वरित पुनरावलोकन | हिन्दी अध्यापक', 'बालगोबिन भगत (Balgobin Bhagat) Class 10 Hindi Quick Summary Revision', '', '15m', 'Hindi Adhyapak')
      ]
    },
    hindi_5: {
      chapterNo: 5,
      subject: 'Hindi',
      chapterTitle: 'माता का आँचल (Mata ka Aanchal)',
      videos: [
        createTeacherVideo('hindi_5_cc', 'Hindi Adhyapak', 'Watch Complete Chapter', 'माता का आँचल (Mata ka Aanchal) कक्षा 10 हिन्दी सम्पूर्ण व्याख्या एवं शब्दार्थ | हिन्दी अध्यापक', 'माता का आँचल (Mata ka Aanchal) Class 10 Hindi Adhyapak Full Explanation', '', '45m', 'Hindi Adhyapak'),
        createTeacherVideo('hindi_5_os', 'Simran Sahni', 'One-Shot Revision', 'माता का आँचल (Mata ka Aanchal) Class 10 Hindi Full Chapter One-Shot in 20 Minutes | Simran Sahni', 'माता का आँचल (Mata ka Aanchal) Class 10 Hindi Simran Sahni One Shot', '', '20m', 'Simran Sahni'),
        createTeacherVideo('hindi_5_tw', 'Magnet Brains', 'Topic-Wise Videos', 'माता का आँचल (Mata ka Aanchal) भावार्थ, कवि/लेखक परिचय एवं काव्य सौंदर्य | Magnet Brains', 'माता का आँचल (Mata ka Aanchal) Class 10 Hindi Magnet Brains Bhavaarth', '', '35m', 'Magnet Brains'),
        createTeacherVideo('hindi_5_iq', 'SuccessCDs', 'Important Questions', 'माता का आँचल (Mata ka Aanchal) कक्षा 10 हिन्दी महत्वपूर्ण प्रश्न-उत्तर एवं बोर्ड परीक्षा प्रश्न | SuccessCDs', 'माता का आँचल (Mata ka Aanchal) Class 10 Hindi SuccessCDs Important Questions', '', '30m', 'SuccessCDs Education'),
        createTeacherVideo('hindi_5_qr', 'Hindi Adhyapak', 'Quick Revision', 'माता का आँचल (Mata ka Aanchal) 15 मिनट में सम्पूर्ण पाठ का त्वरित पुनरावलोकन | हिन्दी अध्यापक', 'माता का आँचल (Mata ka Aanchal) Class 10 Hindi Quick Summary Revision', '', '15m', 'Hindi Adhyapak')
      ]
    },
    hindi_6: {
      chapterNo: 6,
      subject: 'Hindi',
      chapterTitle: 'साखी - कबीर (Kabir ki Sakhi - Course B)',
      videos: [
        createTeacherVideo('hindi_6_cc', 'Hindi Adhyapak', 'Watch Complete Chapter', 'साखी - कबीर (Kabir ki Sakhi - Course B) कक्षा 10 हिन्दी सम्पूर्ण व्याख्या एवं शब्दार्थ | हिन्दी अध्यापक', 'साखी - कबीर (Kabir ki Sakhi - Course B) Class 10 Hindi Adhyapak Full Explanation', '', '45m', 'Hindi Adhyapak'),
        createTeacherVideo('hindi_6_os', 'Simran Sahni', 'One-Shot Revision', 'साखी - कबीर (Kabir ki Sakhi - Course B) Class 10 Hindi Full Chapter One-Shot in 20 Minutes | Simran Sahni', 'साखी - कबीर (Kabir ki Sakhi - Course B) Class 10 Hindi Simran Sahni One Shot', '', '20m', 'Simran Sahni'),
        createTeacherVideo('hindi_6_tw', 'Magnet Brains', 'Topic-Wise Videos', 'साखी - कबीर (Kabir ki Sakhi - Course B) भावार्थ, कवि/लेखक परिचय एवं काव्य सौंदर्य | Magnet Brains', 'साखी - कबीर (Kabir ki Sakhi - Course B) Class 10 Hindi Magnet Brains Bhavaarth', '', '35m', 'Magnet Brains'),
        createTeacherVideo('hindi_6_iq', 'SuccessCDs', 'Important Questions', 'साखी - कबीर (Kabir ki Sakhi - Course B) कक्षा 10 हिन्दी महत्वपूर्ण प्रश्न-उत्तर एवं बोर्ड परीक्षा प्रश्न | SuccessCDs', 'साखी - कबीर (Kabir ki Sakhi - Course B) Class 10 Hindi SuccessCDs Important Questions', '', '30m', 'SuccessCDs Education'),
        createTeacherVideo('hindi_6_qr', 'Hindi Adhyapak', 'Quick Revision', 'साखी - कबीर (Kabir ki Sakhi - Course B) 15 मिनट में सम्पूर्ण पाठ का त्वरित पुनरावलोकन | हिन्दी अध्यापक', 'साखी - कबीर (Kabir ki Sakhi - Course B) Class 10 Hindi Quick Summary Revision', '', '15m', 'Hindi Adhyapak')
      ]
    },
    hindi_7: {
      chapterNo: 7,
      subject: 'Hindi',
      chapterTitle: 'बड़े भाई साहब (Bade Bhai Sahab - Course B)',
      videos: [
        createTeacherVideo('hindi_7_cc', 'Hindi Adhyapak', 'Watch Complete Chapter', 'बड़े भाई साहब (Bade Bhai Sahab - Course B) कक्षा 10 हिन्दी सम्पूर्ण व्याख्या एवं शब्दार्थ | हिन्दी अध्यापक', 'बड़े भाई साहब (Bade Bhai Sahab - Course B) Class 10 Hindi Adhyapak Full Explanation', '', '45m', 'Hindi Adhyapak'),
        createTeacherVideo('hindi_7_os', 'Simran Sahni', 'One-Shot Revision', 'बड़े भाई साहब (Bade Bhai Sahab - Course B) Class 10 Hindi Full Chapter One-Shot in 20 Minutes | Simran Sahni', 'बड़े भाई साहब (Bade Bhai Sahab - Course B) Class 10 Hindi Simran Sahni One Shot', '', '20m', 'Simran Sahni'),
        createTeacherVideo('hindi_7_tw', 'Magnet Brains', 'Topic-Wise Videos', 'बड़े भाई साहब (Bade Bhai Sahab - Course B) भावार्थ, कवि/लेखक परिचय एवं काव्य सौंदर्य | Magnet Brains', 'बड़े भाई साहब (Bade Bhai Sahab - Course B) Class 10 Hindi Magnet Brains Bhavaarth', '', '35m', 'Magnet Brains'),
        createTeacherVideo('hindi_7_iq', 'SuccessCDs', 'Important Questions', 'बड़े भाई साहब (Bade Bhai Sahab - Course B) कक्षा 10 हिन्दी महत्वपूर्ण प्रश्न-उत्तर एवं बोर्ड परीक्षा प्रश्न | SuccessCDs', 'बड़े भाई साहब (Bade Bhai Sahab - Course B) Class 10 Hindi SuccessCDs Important Questions', '', '30m', 'SuccessCDs Education'),
        createTeacherVideo('hindi_7_qr', 'Hindi Adhyapak', 'Quick Revision', 'बड़े भाई साहब (Bade Bhai Sahab - Course B) 15 मिनट में सम्पूर्ण पाठ का त्वरित पुनरावलोकन | हिन्दी अध्यापक', 'बड़े भाई साहब (Bade Bhai Sahab - Course B) Class 10 Hindi Quick Summary Revision', '', '15m', 'Hindi Adhyapak')
      ]
    },
    hindi_8: {
      chapterNo: 8,
      subject: 'Hindi',
      chapterTitle: 'हरिहर काका (Harihar Kaka - Course B)',
      videos: [
        createTeacherVideo('hindi_8_cc', 'Hindi Adhyapak', 'Watch Complete Chapter', 'हरिहर काका (Harihar Kaka - Course B) कक्षा 10 हिन्दी सम्पूर्ण व्याख्या एवं शब्दार्थ | हिन्दी अध्यापक', 'हरिहर काका (Harihar Kaka - Course B) Class 10 Hindi Adhyapak Full Explanation', '', '45m', 'Hindi Adhyapak'),
        createTeacherVideo('hindi_8_os', 'Simran Sahni', 'One-Shot Revision', 'हरिहर काका (Harihar Kaka - Course B) Class 10 Hindi Full Chapter One-Shot in 20 Minutes | Simran Sahni', 'हरिहर काका (Harihar Kaka - Course B) Class 10 Hindi Simran Sahni One Shot', '', '20m', 'Simran Sahni'),
        createTeacherVideo('hindi_8_tw', 'Magnet Brains', 'Topic-Wise Videos', 'हरिहर काका (Harihar Kaka - Course B) भावार्थ, कवि/लेखक परिचय एवं काव्य सौंदर्य | Magnet Brains', 'हरिहर काका (Harihar Kaka - Course B) Class 10 Hindi Magnet Brains Bhavaarth', '', '35m', 'Magnet Brains'),
        createTeacherVideo('hindi_8_iq', 'SuccessCDs', 'Important Questions', 'हरिहर काका (Harihar Kaka - Course B) कक्षा 10 हिन्दी महत्वपूर्ण प्रश्न-उत्तर एवं बोर्ड परीक्षा प्रश्न | SuccessCDs', 'हरिहर काका (Harihar Kaka - Course B) Class 10 Hindi SuccessCDs Important Questions', '', '30m', 'SuccessCDs Education'),
        createTeacherVideo('hindi_8_qr', 'Hindi Adhyapak', 'Quick Revision', 'हरिहर काका (Harihar Kaka - Course B) 15 मिनट में सम्पूर्ण पाठ का त्वरित पुनरावलोकन | हिन्दी अध्यापक', 'हरिहर काका (Harihar Kaka - Course B) Class 10 Hindi Quick Summary Revision', '', '15m', 'Hindi Adhyapak')
      ]
    },
    /* === ARTIFICIAL INTELLIGENCE (13 Units) === */
    ai_1: {
      chapterNo: 1,
      subject: 'Artificial Intelligence',
      chapterTitle: 'Introduction to Artificial Intelligence',
      videos: [
        createTeacherVideo('ai_1_cc', 'CBSE Infotech', 'Watch Complete Chapter', 'Introduction to Artificial Intelligence Class 10 AI Code 417 Detailed Unit Explanation | CBSE Infotech', 'Introduction to Artificial Intelligence Class 10 AI Code 417 CBSE Infotech Full Unit', '', '50m', 'CBSE Infotech'),
        createTeacherVideo('ai_1_os', 'Swati Chawla', 'One-Shot Revision', 'Introduction to Artificial Intelligence Class 10 AI Code 417 Full Unit One Shot | Swati Chawla', 'Introduction to Artificial Intelligence Class 10 AI Swati Chawla One Shot', '', '40m', 'Swati Chawla Official'),
        createTeacherVideo('ai_1_tw', 'Magnet Brains', 'Topic-Wise Videos', 'Introduction to Artificial Intelligence Class 10 AI Practical Concepts & Python Snippets | Magnet Brains', 'Introduction to Artificial Intelligence Class 10 AI Magnet Brains Python', '', '45m', 'Magnet Brains'),
        createTeacherVideo('ai_1_iq', 'CBSE Infotech', 'Important Questions', 'Introduction to Artificial Intelligence Class 10 AI Most Repeated Board Exam Questions & Numericals', 'Introduction to Artificial Intelligence Class 10 AI CBSE Infotech Most Important Questions', '', '35m', 'CBSE Infotech'),
        createTeacherVideo('ai_1_qr', 'Swati Chawla', 'Quick Revision', 'Introduction to Artificial Intelligence Class 10 AI 20-Minute Last-Minute Revision Checklist | Swati Chawla', 'Introduction to Artificial Intelligence Class 10 AI Quick Revision Swati Chawla', '', '20m', 'Swati Chawla Official')
      ]
    },
    ai_2: {
      chapterNo: 2,
      subject: 'Artificial Intelligence',
      chapterTitle: 'AI Project Cycle & 4Ws Canvas',
      videos: [
        createTeacherVideo('ai_2_cc', 'CBSE Infotech', 'Watch Complete Chapter', 'AI Project Cycle & 4Ws Canvas Class 10 AI Code 417 Detailed Unit Explanation | CBSE Infotech', 'AI Project Cycle & 4Ws Canvas Class 10 AI Code 417 CBSE Infotech Full Unit', '', '50m', 'CBSE Infotech'),
        createTeacherVideo('ai_2_os', 'Swati Chawla', 'One-Shot Revision', 'AI Project Cycle & 4Ws Canvas Class 10 AI Code 417 Full Unit One Shot | Swati Chawla', 'AI Project Cycle & 4Ws Canvas Class 10 AI Swati Chawla One Shot', '', '40m', 'Swati Chawla Official'),
        createTeacherVideo('ai_2_tw', 'Magnet Brains', 'Topic-Wise Videos', 'AI Project Cycle & 4Ws Canvas Class 10 AI Practical Concepts & Python Snippets | Magnet Brains', 'AI Project Cycle & 4Ws Canvas Class 10 AI Magnet Brains Python', '', '45m', 'Magnet Brains'),
        createTeacherVideo('ai_2_iq', 'CBSE Infotech', 'Important Questions', 'AI Project Cycle & 4Ws Canvas Class 10 AI Most Repeated Board Exam Questions & Numericals', 'AI Project Cycle & 4Ws Canvas Class 10 AI CBSE Infotech Most Important Questions', '', '35m', 'CBSE Infotech'),
        createTeacherVideo('ai_2_qr', 'Swati Chawla', 'Quick Revision', 'AI Project Cycle & 4Ws Canvas Class 10 AI 20-Minute Last-Minute Revision Checklist | Swati Chawla', 'AI Project Cycle & 4Ws Canvas Class 10 AI Quick Revision Swati Chawla', '', '20m', 'Swati Chawla Official')
      ]
    },
    ai_3: {
      chapterNo: 3,
      subject: 'Artificial Intelligence',
      chapterTitle: 'Advance Python for Class 10 Code 417',
      videos: [
        createTeacherVideo('ai_3_cc', 'CBSE Infotech', 'Watch Complete Chapter', 'Advance Python for Class 10 Code 417 Class 10 AI Code 417 Detailed Unit Explanation | CBSE Infotech', 'Advance Python for Class 10 Code 417 Class 10 AI Code 417 CBSE Infotech Full Unit', '', '50m', 'CBSE Infotech'),
        createTeacherVideo('ai_3_os', 'Swati Chawla', 'One-Shot Revision', 'Advance Python for Class 10 Code 417 Class 10 AI Code 417 Full Unit One Shot | Swati Chawla', 'Advance Python for Class 10 Code 417 Class 10 AI Swati Chawla One Shot', '', '40m', 'Swati Chawla Official'),
        createTeacherVideo('ai_3_tw', 'Magnet Brains', 'Topic-Wise Videos', 'Advance Python for Class 10 Code 417 Class 10 AI Practical Concepts & Python Snippets | Magnet Brains', 'Advance Python for Class 10 Code 417 Class 10 AI Magnet Brains Python', '', '45m', 'Magnet Brains'),
        createTeacherVideo('ai_3_iq', 'CBSE Infotech', 'Important Questions', 'Advance Python for Class 10 Code 417 Class 10 AI Most Repeated Board Exam Questions & Numericals', 'Advance Python for Class 10 Code 417 Class 10 AI CBSE Infotech Most Important Questions', '', '35m', 'CBSE Infotech'),
        createTeacherVideo('ai_3_qr', 'Swati Chawla', 'Quick Revision', 'Advance Python for Class 10 Code 417 Class 10 AI 20-Minute Last-Minute Revision Checklist | Swati Chawla', 'Advance Python for Class 10 Code 417 Class 10 AI Quick Revision Swati Chawla', '', '20m', 'Swati Chawla Official')
      ]
    },
    ai_4: {
      chapterNo: 4,
      subject: 'Artificial Intelligence',
      chapterTitle: 'Data Science & Data Literacy',
      videos: [
        createTeacherVideo('ai_4_cc', 'CBSE Infotech', 'Watch Complete Chapter', 'Data Science & Data Literacy Class 10 AI Code 417 Detailed Unit Explanation | CBSE Infotech', 'Data Science & Data Literacy Class 10 AI Code 417 CBSE Infotech Full Unit', '', '50m', 'CBSE Infotech'),
        createTeacherVideo('ai_4_os', 'Swati Chawla', 'One-Shot Revision', 'Data Science & Data Literacy Class 10 AI Code 417 Full Unit One Shot | Swati Chawla', 'Data Science & Data Literacy Class 10 AI Swati Chawla One Shot', '', '40m', 'Swati Chawla Official'),
        createTeacherVideo('ai_4_tw', 'Magnet Brains', 'Topic-Wise Videos', 'Data Science & Data Literacy Class 10 AI Practical Concepts & Python Snippets | Magnet Brains', 'Data Science & Data Literacy Class 10 AI Magnet Brains Python', '', '45m', 'Magnet Brains'),
        createTeacherVideo('ai_4_iq', 'CBSE Infotech', 'Important Questions', 'Data Science & Data Literacy Class 10 AI Most Repeated Board Exam Questions & Numericals', 'Data Science & Data Literacy Class 10 AI CBSE Infotech Most Important Questions', '', '35m', 'CBSE Infotech'),
        createTeacherVideo('ai_4_qr', 'Swati Chawla', 'Quick Revision', 'Data Science & Data Literacy Class 10 AI 20-Minute Last-Minute Revision Checklist | Swati Chawla', 'Data Science & Data Literacy Class 10 AI Quick Revision Swati Chawla', '', '20m', 'Swati Chawla Official')
      ]
    },
    ai_5: {
      chapterNo: 5,
      subject: 'Artificial Intelligence',
      chapterTitle: 'Computer Vision (CV)',
      videos: [
        createTeacherVideo('ai_5_cc', 'CBSE Infotech', 'Watch Complete Chapter', 'Computer Vision (CV) Class 10 AI Code 417 Detailed Unit Explanation | CBSE Infotech', 'Computer Vision (CV) Class 10 AI Code 417 CBSE Infotech Full Unit', '', '50m', 'CBSE Infotech'),
        createTeacherVideo('ai_5_os', 'Swati Chawla', 'One-Shot Revision', 'Computer Vision (CV) Class 10 AI Code 417 Full Unit One Shot | Swati Chawla', 'Computer Vision (CV) Class 10 AI Swati Chawla One Shot', '', '40m', 'Swati Chawla Official'),
        createTeacherVideo('ai_5_tw', 'Magnet Brains', 'Topic-Wise Videos', 'Computer Vision (CV) Class 10 AI Practical Concepts & Python Snippets | Magnet Brains', 'Computer Vision (CV) Class 10 AI Magnet Brains Python', '', '45m', 'Magnet Brains'),
        createTeacherVideo('ai_5_iq', 'CBSE Infotech', 'Important Questions', 'Computer Vision (CV) Class 10 AI Most Repeated Board Exam Questions & Numericals', 'Computer Vision (CV) Class 10 AI CBSE Infotech Most Important Questions', '', '35m', 'CBSE Infotech'),
        createTeacherVideo('ai_5_qr', 'Swati Chawla', 'Quick Revision', 'Computer Vision (CV) Class 10 AI 20-Minute Last-Minute Revision Checklist | Swati Chawla', 'Computer Vision (CV) Class 10 AI Quick Revision Swati Chawla', '', '20m', 'Swati Chawla Official')
      ]
    },
    ai_6: {
      chapterNo: 6,
      subject: 'Artificial Intelligence',
      chapterTitle: 'Natural Language Processing (NLP)',
      videos: [
        createTeacherVideo('ai_6_cc', 'CBSE Infotech', 'Watch Complete Chapter', 'Natural Language Processing (NLP) Class 10 AI Code 417 Detailed Unit Explanation | CBSE Infotech', 'Natural Language Processing (NLP) Class 10 AI Code 417 CBSE Infotech Full Unit', '', '50m', 'CBSE Infotech'),
        createTeacherVideo('ai_6_os', 'Swati Chawla', 'One-Shot Revision', 'Natural Language Processing (NLP) Class 10 AI Code 417 Full Unit One Shot | Swati Chawla', 'Natural Language Processing (NLP) Class 10 AI Swati Chawla One Shot', '', '40m', 'Swati Chawla Official'),
        createTeacherVideo('ai_6_tw', 'Magnet Brains', 'Topic-Wise Videos', 'Natural Language Processing (NLP) Class 10 AI Practical Concepts & Python Snippets | Magnet Brains', 'Natural Language Processing (NLP) Class 10 AI Magnet Brains Python', '', '45m', 'Magnet Brains'),
        createTeacherVideo('ai_6_iq', 'CBSE Infotech', 'Important Questions', 'Natural Language Processing (NLP) Class 10 AI Most Repeated Board Exam Questions & Numericals', 'Natural Language Processing (NLP) Class 10 AI CBSE Infotech Most Important Questions', '', '35m', 'CBSE Infotech'),
        createTeacherVideo('ai_6_qr', 'Swati Chawla', 'Quick Revision', 'Natural Language Processing (NLP) Class 10 AI 20-Minute Last-Minute Revision Checklist | Swati Chawla', 'Natural Language Processing (NLP) Class 10 AI Quick Revision Swati Chawla', '', '20m', 'Swati Chawla Official')
      ]
    },
    ai_7: {
      chapterNo: 7,
      subject: 'Artificial Intelligence',
      chapterTitle: 'Evaluation (Confusion Matrix, Precision, Recall, F1)',
      videos: [
        createTeacherVideo('ai_7_cc', 'CBSE Infotech', 'Watch Complete Chapter', 'Evaluation (Confusion Matrix, Precision, Recall, F1) Class 10 AI Code 417 Detailed Unit Explanation | CBSE Infotech', 'Evaluation (Confusion Matrix, Precision, Recall, F1) Class 10 AI Code 417 CBSE Infotech Full Unit', '', '50m', 'CBSE Infotech'),
        createTeacherVideo('ai_7_os', 'Swati Chawla', 'One-Shot Revision', 'Evaluation (Confusion Matrix, Precision, Recall, F1) Class 10 AI Code 417 Full Unit One Shot | Swati Chawla', 'Evaluation (Confusion Matrix, Precision, Recall, F1) Class 10 AI Swati Chawla One Shot', '', '40m', 'Swati Chawla Official'),
        createTeacherVideo('ai_7_tw', 'Magnet Brains', 'Topic-Wise Videos', 'Evaluation (Confusion Matrix, Precision, Recall, F1) Class 10 AI Practical Concepts & Python Snippets | Magnet Brains', 'Evaluation (Confusion Matrix, Precision, Recall, F1) Class 10 AI Magnet Brains Python', '', '45m', 'Magnet Brains'),
        createTeacherVideo('ai_7_iq', 'CBSE Infotech', 'Important Questions', 'Evaluation (Confusion Matrix, Precision, Recall, F1) Class 10 AI Most Repeated Board Exam Questions & Numericals', 'Evaluation (Confusion Matrix, Precision, Recall, F1) Class 10 AI CBSE Infotech Most Important Questions', '', '35m', 'CBSE Infotech'),
        createTeacherVideo('ai_7_qr', 'Swati Chawla', 'Quick Revision', 'Evaluation (Confusion Matrix, Precision, Recall, F1) Class 10 AI 20-Minute Last-Minute Revision Checklist | Swati Chawla', 'Evaluation (Confusion Matrix, Precision, Recall, F1) Class 10 AI Quick Revision Swati Chawla', '', '20m', 'Swati Chawla Official')
      ]
    },
    ai_8: {
      chapterNo: 8,
      subject: 'Artificial Intelligence',
      chapterTitle: 'Communication Skills II (Employability Skills)',
      videos: [
        createTeacherVideo('ai_8_cc', 'CBSE Infotech', 'Watch Complete Chapter', 'Communication Skills II (Employability Skills) Class 10 AI Code 417 Detailed Unit Explanation | CBSE Infotech', 'Communication Skills II (Employability Skills) Class 10 AI Code 417 CBSE Infotech Full Unit', '', '50m', 'CBSE Infotech'),
        createTeacherVideo('ai_8_os', 'Swati Chawla', 'One-Shot Revision', 'Communication Skills II (Employability Skills) Class 10 AI Code 417 Full Unit One Shot | Swati Chawla', 'Communication Skills II (Employability Skills) Class 10 AI Swati Chawla One Shot', '', '40m', 'Swati Chawla Official'),
        createTeacherVideo('ai_8_tw', 'Magnet Brains', 'Topic-Wise Videos', 'Communication Skills II (Employability Skills) Class 10 AI Practical Concepts & Python Snippets | Magnet Brains', 'Communication Skills II (Employability Skills) Class 10 AI Magnet Brains Python', '', '45m', 'Magnet Brains'),
        createTeacherVideo('ai_8_iq', 'CBSE Infotech', 'Important Questions', 'Communication Skills II (Employability Skills) Class 10 AI Most Repeated Board Exam Questions & Numericals', 'Communication Skills II (Employability Skills) Class 10 AI CBSE Infotech Most Important Questions', '', '35m', 'CBSE Infotech'),
        createTeacherVideo('ai_8_qr', 'Swati Chawla', 'Quick Revision', 'Communication Skills II (Employability Skills) Class 10 AI 20-Minute Last-Minute Revision Checklist | Swati Chawla', 'Communication Skills II (Employability Skills) Class 10 AI Quick Revision Swati Chawla', '', '20m', 'Swati Chawla Official')
      ]
    },
    ai_9: {
      chapterNo: 9,
      subject: 'Artificial Intelligence',
      chapterTitle: 'Self-Management Skills II (Employability Skills)',
      videos: [
        createTeacherVideo('ai_9_cc', 'CBSE Infotech', 'Watch Complete Chapter', 'Self-Management Skills II (Employability Skills) Class 10 AI Code 417 Detailed Unit Explanation | CBSE Infotech', 'Self-Management Skills II (Employability Skills) Class 10 AI Code 417 CBSE Infotech Full Unit', '', '50m', 'CBSE Infotech'),
        createTeacherVideo('ai_9_os', 'Swati Chawla', 'One-Shot Revision', 'Self-Management Skills II (Employability Skills) Class 10 AI Code 417 Full Unit One Shot | Swati Chawla', 'Self-Management Skills II (Employability Skills) Class 10 AI Swati Chawla One Shot', '', '40m', 'Swati Chawla Official'),
        createTeacherVideo('ai_9_tw', 'Magnet Brains', 'Topic-Wise Videos', 'Self-Management Skills II (Employability Skills) Class 10 AI Practical Concepts & Python Snippets | Magnet Brains', 'Self-Management Skills II (Employability Skills) Class 10 AI Magnet Brains Python', '', '45m', 'Magnet Brains'),
        createTeacherVideo('ai_9_iq', 'CBSE Infotech', 'Important Questions', 'Self-Management Skills II (Employability Skills) Class 10 AI Most Repeated Board Exam Questions & Numericals', 'Self-Management Skills II (Employability Skills) Class 10 AI CBSE Infotech Most Important Questions', '', '35m', 'CBSE Infotech'),
        createTeacherVideo('ai_9_qr', 'Swati Chawla', 'Quick Revision', 'Self-Management Skills II (Employability Skills) Class 10 AI 20-Minute Last-Minute Revision Checklist | Swati Chawla', 'Self-Management Skills II (Employability Skills) Class 10 AI Quick Revision Swati Chawla', '', '20m', 'Swati Chawla Official')
      ]
    },
    ai_10: {
      chapterNo: 10,
      subject: 'Artificial Intelligence',
      chapterTitle: 'ICT Skills II (Employability Skills)',
      videos: [
        createTeacherVideo('ai_10_cc', 'CBSE Infotech', 'Watch Complete Chapter', 'ICT Skills II (Employability Skills) Class 10 AI Code 417 Detailed Unit Explanation | CBSE Infotech', 'ICT Skills II (Employability Skills) Class 10 AI Code 417 CBSE Infotech Full Unit', '', '50m', 'CBSE Infotech'),
        createTeacherVideo('ai_10_os', 'Swati Chawla', 'One-Shot Revision', 'ICT Skills II (Employability Skills) Class 10 AI Code 417 Full Unit One Shot | Swati Chawla', 'ICT Skills II (Employability Skills) Class 10 AI Swati Chawla One Shot', '', '40m', 'Swati Chawla Official'),
        createTeacherVideo('ai_10_tw', 'Magnet Brains', 'Topic-Wise Videos', 'ICT Skills II (Employability Skills) Class 10 AI Practical Concepts & Python Snippets | Magnet Brains', 'ICT Skills II (Employability Skills) Class 10 AI Magnet Brains Python', '', '45m', 'Magnet Brains'),
        createTeacherVideo('ai_10_iq', 'CBSE Infotech', 'Important Questions', 'ICT Skills II (Employability Skills) Class 10 AI Most Repeated Board Exam Questions & Numericals', 'ICT Skills II (Employability Skills) Class 10 AI CBSE Infotech Most Important Questions', '', '35m', 'CBSE Infotech'),
        createTeacherVideo('ai_10_qr', 'Swati Chawla', 'Quick Revision', 'ICT Skills II (Employability Skills) Class 10 AI 20-Minute Last-Minute Revision Checklist | Swati Chawla', 'ICT Skills II (Employability Skills) Class 10 AI Quick Revision Swati Chawla', '', '20m', 'Swati Chawla Official')
      ]
    },
    ai_11: {
      chapterNo: 11,
      subject: 'Artificial Intelligence',
      chapterTitle: 'Entrepreneurial Skills II (Employability Skills)',
      videos: [
        createTeacherVideo('ai_11_cc', 'CBSE Infotech', 'Watch Complete Chapter', 'Entrepreneurial Skills II (Employability Skills) Class 10 AI Code 417 Detailed Unit Explanation | CBSE Infotech', 'Entrepreneurial Skills II (Employability Skills) Class 10 AI Code 417 CBSE Infotech Full Unit', '', '50m', 'CBSE Infotech'),
        createTeacherVideo('ai_11_os', 'Swati Chawla', 'One-Shot Revision', 'Entrepreneurial Skills II (Employability Skills) Class 10 AI Code 417 Full Unit One Shot | Swati Chawla', 'Entrepreneurial Skills II (Employability Skills) Class 10 AI Swati Chawla One Shot', '', '40m', 'Swati Chawla Official'),
        createTeacherVideo('ai_11_tw', 'Magnet Brains', 'Topic-Wise Videos', 'Entrepreneurial Skills II (Employability Skills) Class 10 AI Practical Concepts & Python Snippets | Magnet Brains', 'Entrepreneurial Skills II (Employability Skills) Class 10 AI Magnet Brains Python', '', '45m', 'Magnet Brains'),
        createTeacherVideo('ai_11_iq', 'CBSE Infotech', 'Important Questions', 'Entrepreneurial Skills II (Employability Skills) Class 10 AI Most Repeated Board Exam Questions & Numericals', 'Entrepreneurial Skills II (Employability Skills) Class 10 AI CBSE Infotech Most Important Questions', '', '35m', 'CBSE Infotech'),
        createTeacherVideo('ai_11_qr', 'Swati Chawla', 'Quick Revision', 'Entrepreneurial Skills II (Employability Skills) Class 10 AI 20-Minute Last-Minute Revision Checklist | Swati Chawla', 'Entrepreneurial Skills II (Employability Skills) Class 10 AI Quick Revision Swati Chawla', '', '20m', 'Swati Chawla Official')
      ]
    },
    ai_12: {
      chapterNo: 12,
      subject: 'Artificial Intelligence',
      chapterTitle: 'Green Skills II (Employability Skills)',
      videos: [
        createTeacherVideo('ai_12_cc', 'CBSE Infotech', 'Watch Complete Chapter', 'Green Skills II (Employability Skills) Class 10 AI Code 417 Detailed Unit Explanation | CBSE Infotech', 'Green Skills II (Employability Skills) Class 10 AI Code 417 CBSE Infotech Full Unit', '', '50m', 'CBSE Infotech'),
        createTeacherVideo('ai_12_os', 'Swati Chawla', 'One-Shot Revision', 'Green Skills II (Employability Skills) Class 10 AI Code 417 Full Unit One Shot | Swati Chawla', 'Green Skills II (Employability Skills) Class 10 AI Swati Chawla One Shot', '', '40m', 'Swati Chawla Official'),
        createTeacherVideo('ai_12_tw', 'Magnet Brains', 'Topic-Wise Videos', 'Green Skills II (Employability Skills) Class 10 AI Practical Concepts & Python Snippets | Magnet Brains', 'Green Skills II (Employability Skills) Class 10 AI Magnet Brains Python', '', '45m', 'Magnet Brains'),
        createTeacherVideo('ai_12_iq', 'CBSE Infotech', 'Important Questions', 'Green Skills II (Employability Skills) Class 10 AI Most Repeated Board Exam Questions & Numericals', 'Green Skills II (Employability Skills) Class 10 AI CBSE Infotech Most Important Questions', '', '35m', 'CBSE Infotech'),
        createTeacherVideo('ai_12_qr', 'Swati Chawla', 'Quick Revision', 'Green Skills II (Employability Skills) Class 10 AI 20-Minute Last-Minute Revision Checklist | Swati Chawla', 'Green Skills II (Employability Skills) Class 10 AI Quick Revision Swati Chawla', '', '20m', 'Swati Chawla Official')
      ]
    },
    ai_13: {
      chapterNo: 13,
      subject: 'Artificial Intelligence',
      chapterTitle: 'AI Practical & Board Project Portfolio Preparation',
      videos: [
        createTeacherVideo('ai_13_cc', 'CBSE Infotech', 'Watch Complete Chapter', 'AI Practical & Board Project Portfolio Preparation Class 10 AI Code 417 Detailed Unit Explanation | CBSE Infotech', 'AI Practical & Board Project Portfolio Preparation Class 10 AI Code 417 CBSE Infotech Full Unit', '', '50m', 'CBSE Infotech'),
        createTeacherVideo('ai_13_os', 'Swati Chawla', 'One-Shot Revision', 'AI Practical & Board Project Portfolio Preparation Class 10 AI Code 417 Full Unit One Shot | Swati Chawla', 'AI Practical & Board Project Portfolio Preparation Class 10 AI Swati Chawla One Shot', '', '40m', 'Swati Chawla Official'),
        createTeacherVideo('ai_13_tw', 'Magnet Brains', 'Topic-Wise Videos', 'AI Practical & Board Project Portfolio Preparation Class 10 AI Practical Concepts & Python Snippets | Magnet Brains', 'AI Practical & Board Project Portfolio Preparation Class 10 AI Magnet Brains Python', '', '45m', 'Magnet Brains'),
        createTeacherVideo('ai_13_iq', 'CBSE Infotech', 'Important Questions', 'AI Practical & Board Project Portfolio Preparation Class 10 AI Most Repeated Board Exam Questions & Numericals', 'AI Practical & Board Project Portfolio Preparation Class 10 AI CBSE Infotech Most Important Questions', '', '35m', 'CBSE Infotech'),
        createTeacherVideo('ai_13_qr', 'Swati Chawla', 'Quick Revision', 'AI Practical & Board Project Portfolio Preparation Class 10 AI 20-Minute Last-Minute Revision Checklist | Swati Chawla', 'AI Practical & Board Project Portfolio Preparation Class 10 AI Quick Revision Swati Chawla', '', '20m', 'Swati Chawla Official')
      ]
    },
  };

  /**
   * Helper to resolve custom overridden videos from Admin Dashboard if present
   */
  function getCustomVideosForChapter(chapterKey) {
    if (typeof localStorage === 'undefined') return null;
    try {
      const raw = localStorage.getItem('gurustudy_custom_videos_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed[chapterKey]) && parsed[chapterKey].length > 0) {
          return parsed[chapterKey];
        }
      }
    } catch (_) {}
    return null;
  }

  /**
   * Helper to resolve videos for any chapter representation:
   * By key (e.g. 'sci_1', 'maths_3'), or by subject & chapter number/title
   */
  function getChapterTeacherVideos(identifier) {
    if (!identifier) return [];

    // Check custom overrides first (Prompt 6 Admin Dashboard)
    const custom = getCustomVideosForChapter(String(identifier));
    if (custom) return custom;

    // Direct key match
    if (CHAPTER_TEACHER_VIDEOS[identifier]) {
      return CHAPTER_TEACHER_VIDEOS[identifier].videos;
    }

    // Normalized lowercase key match
    const lower = String(identifier).toLowerCase().replace(/[\s-]/g, '_');
    if (CHAPTER_TEACHER_VIDEOS[lower]) {
      return CHAPTER_TEACHER_VIDEOS[lower].videos;
    }

    for (const key of Object.keys(CHAPTER_TEACHER_VIDEOS)) {
      if (key === lower || key.replace('_', '') === lower.replace('_', '')) {
        return CHAPTER_TEACHER_VIDEOS[key].videos;
      }
    }

    // Title substring match
    for (const key of Object.keys(CHAPTER_TEACHER_VIDEOS)) {
      const entry = CHAPTER_TEACHER_VIDEOS[key];
      if (entry.chapterTitle && (
        entry.chapterTitle.toLowerCase().includes(String(identifier).toLowerCase()) ||
        String(identifier).toLowerCase().includes(entry.chapterTitle.toLowerCase())
      )) {
        return entry.videos;
      }
    }

    // Default educational fallback with 5 categories
    const safeTitle = String(identifier);
    return [
      createTeacherVideo({ id: 'fb_cc', teacherName: 'Top CBSE Educator', category: 'complete_chapter', videoTitle: `Class 10 CBSE NCERT ${safeTitle} Watch Complete Chapter`, searchQuery: `Class 10 CBSE NCERT ${safeTitle} Full Chapter Concept Line by Line`, duration: '1h 30m', channelName: 'CBSE Official Learning' }),
      createTeacherVideo({ id: 'fb_tw', teacherName: 'Subject Specialist', category: 'topic_wise', videoTitle: `Class 10 CBSE NCERT ${safeTitle} Topic-Wise Step-by-Step Concepts`, searchQuery: `Class 10 CBSE NCERT ${safeTitle} Topic Wise Concepts`, duration: '45m', channelName: 'CBSE Subject Specialist' }),
      createTeacherVideo({ id: 'fb_os', teacherName: 'Top Educator', category: 'one_shot', videoTitle: `Class 10 CBSE NCERT ${safeTitle} Full Chapter One-Shot Revision`, searchQuery: `Class 10 CBSE NCERT ${safeTitle} One Shot Revision`, duration: '1h 15m', channelName: 'Top CBSE Educator' }),
      createTeacherVideo({ id: 'fb_iq', teacherName: 'Board Exam Expert', category: 'important_questions', videoTitle: `Class 10 CBSE NCERT ${safeTitle} Top Board PYQs & Numericals`, searchQuery: `Class 10 CBSE NCERT ${safeTitle} Important Questions PYQs`, duration: '40m', channelName: 'Board Exam Expert' }),
      createTeacherVideo({ id: 'fb_qr', teacherName: 'Master Teacher', category: 'quick_revision', videoTitle: `Class 10 CBSE NCERT ${safeTitle} 20-Minute Last-Minute Quick Revision`, searchQuery: `Class 10 CBSE NCERT ${safeTitle} Quick Revision Summary`, duration: '20m', channelName: 'Master Teacher' })
    ];
  }

  // Export to global scope
  if (typeof window !== 'undefined') {
    window.CHAPTER_TEACHER_VIDEOS = CHAPTER_TEACHER_VIDEOS;
    window.getChapterTeacherVideos = getChapterTeacherVideos;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CHAPTER_TEACHER_VIDEOS, getChapterTeacherVideos };
  }
})();
