/**
 * GuruStudy - Smart Alarm, Web Audio Synthesizer & Notification Engine (`alarm-engine.js`)
 * URL: https://gurustudy.webguruji.online/app/
 *
 * PROMPT 5: SMART STUDY TIMER, ALARM & NOTIFICATION ENGINE
 * - Pure Web Audio API Polyphonic Sound Synthesizer (Zero MP3 dependencies)
 * - Tones: Morning Bell, Digital Pulse, Temple Chime, Soft Piano, Board Exam Clarion, Default Chime, Gentle Ding, Double Bell
 * - Speech Synthesis TTS: Hindi (hi-IN) and English (en-IN)
 * - Smart Reminders Suite:
 *     1. Morning wake-up reminder ("Good Morning! Time to start your Mathematics session.")
 *     2. 10-Minute Pre-warning alarm ("Your Science session starts in 10 minutes.")
 *     3. Subject start alarms with Fullscreen Ringing Overlay
 *     4. Session end reminders ("Mathematics session completed. Next: Science.")
 *     5. Break reminders ("Break time! Drink water and recharge.")
 *     6. Evening revision reminder (21:15 daily revision)
 *     7. Sunday weekly test reminder (08:45 diagnostic test & backlog clearance)
 * - Notification System: Scheduled, high-priority, persistent option, sound, vibration patterns, history logging
 * - Android Integration Bridge: Overlay permission, exact alarm intent, battery optimization guidance
 *
 * Author: HarshGuruJi (contact@webguruji.online)
 */

class AlarmEngine {
  constructor() {
    this.audioCtx = null;
    this.wakeLock = null;
    this.activeRingingSlot = null;
    this.snoozeCountMap = {}; // slotId -> count (max 2)
    this.alarmTimers = [];
    this.soundTones = [
      'Morning Bell',
      'Digital Pulse',
      'Temple Chime',
      'Soft Piano',
      'Board Exam Clarion',
      'Default Chime',
      'Gentle Ding',
      'Double Bell'
    ];
    this.currentTone = 'Morning Bell';
    this.voiceLang = 'en-IN'; // 'en-IN', 'hi-IN', 'chime-only'
    this.isPlayingAlarm = false;
    this.alarmInterval = null;
    this.armedSlotCount = 0;

    this.initAudioContext();
  }

  initAudioContext() {
    if (typeof window === 'undefined') return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
      }
    } catch (e) {
      console.warn('Web Audio API not supported on this platform', e);
    }
  }

  ensureAudioReady() {
    if (!this.audioCtx) {
      this.initAudioContext();
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  // ----------------------------------------------------------------------------
  // WEB AUDIO API POLYPHONIC SOUND SYNTHESIZER (0 MP3 DEPENDENCIES)
  // ----------------------------------------------------------------------------
  playTone(toneName = 'Morning Bell', durationSeconds = 3) {
    this.ensureAudioReady();
    if (!this.audioCtx) return;

    const ctx = this.audioCtx;
    const now = ctx.currentTime;

    switch (toneName) {
      case 'Morning Bell':
        // Harmonious bell using two sine waves with harmonic ratios and exponential decay
        [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.15);
          
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.2, now + idx * 0.15 + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.15 + 1.8);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(now + idx * 0.15);
          osc.stop(now + idx * 0.15 + 2.0);
        });
        break;

      case 'Digital Pulse':
        // Modern tech pulse chime
        for (let i = 0; i < 3; i++) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(880, now + i * 0.25);
          
          gain.gain.setValueAtTime(0.12, now + i * 0.25);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.25 + 0.18);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(now + i * 0.25);
          osc.stop(now + i * 0.25 + 0.2);
        }
        break;

      case 'Temple Chime':
        // Deep resonating Tibetan bowl / temple gong chime
        [220, 440, 660, 880].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now);

          gain.gain.setValueAtTime(0.3 / (idx + 1), now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.0);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(now);
          osc.stop(now + 3.2);
        });
        break;

      case 'Board Exam Clarion':
        // Inspiring brass clarion fanfare chord (C5, E5, G5, C6)
        [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(freq, now + idx * 0.1);

          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.18, now + idx * 0.1 + 0.08);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 2.2);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(now + idx * 0.1);
          osc.stop(now + idx * 0.1 + 2.4);
        });
        break;

      case 'Default Chime':
        // Crisp two-tone educational ping
        [880, 1318.5].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.12);

          gain.gain.setValueAtTime(0.15, now + idx * 0.12);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.6);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(now + idx * 0.12);
          osc.stop(now + idx * 0.12 + 0.7);
        });
        break;

      case 'Gentle Ding':
        // Soft high glass ding
        (() => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(1046.5, now);
          gain.gain.setValueAtTime(0.16, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 1.3);
        })();
        break;

      case 'Double Bell':
        // Double silver bell strike
        [1396.9, 1760.0].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.15);
          gain.gain.setValueAtTime(0.14, now + idx * 0.15);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.15 + 0.8);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.15);
          osc.stop(now + idx * 0.15 + 0.9);
        });
        break;

      case 'Soft Piano':
      default:
        // Soft electric piano chord (C Major 7: C4, E4, G4, B4)
        [261.63, 329.63, 392.00, 493.88].forEach(freq => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now);

          gain.gain.setValueAtTime(0.15, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 2.2);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(now);
          osc.stop(now + 2.5);
        });
        break;
    }
  }

  // ----------------------------------------------------------------------------
  // SPEECH SYNTHESIS VOICE ANNOUNCER (HINDI & ENGLISH)
  // ----------------------------------------------------------------------------
  speakVoice(message, langCode = 'en-IN') {
    if (this.voiceLang === 'chime-only') return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel(); // cancel previous speech
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.rate = 0.95; // clear, pedagogical pace
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    let selectedVoice = null;

    if (langCode && langCode.startsWith('hi')) {
      selectedVoice = voices.find(v => v.lang.includes('hi') || v.name.toLowerCase().includes('hindi'));
      utterance.lang = 'hi-IN';
    } else {
      selectedVoice = voices.find(v => v.lang.includes('IN') || v.name.toLowerCase().includes('india') || v.lang.includes('en-GB') || v.lang.includes('en'));
      utterance.lang = 'en-IN';
    }

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    window.speechSynthesis.speak(utterance);
  }

  // ----------------------------------------------------------------------------
  // VIBRATION PATTERNS
  // ----------------------------------------------------------------------------
  getVibrationPattern(patternName = 'Strong') {
    switch (patternName) {
      case 'Strong':
        return [500, 200, 500, 200, 800];
      case 'Gentle':
        return [200, 100, 200];
      case 'Pulse':
        return [300, 100, 300, 100, 300];
      case 'Off':
        return [];
      default:
        return [500, 200, 500];
    }
  }

  // ----------------------------------------------------------------------------
  // NOTIFICATION HISTORY RECORDER (PROMPT 5)
  // ----------------------------------------------------------------------------
  getHistoryStorageKey() {
    return 'gurustudy_notification_history';
  }

  logNotification(record = {}) {
    if (typeof localStorage === 'undefined') return;
    try {
      const raw = localStorage.getItem(this.getHistoryStorageKey());
      const history = raw ? JSON.parse(raw) : [];
      const now = new Date();
      const entry = {
        id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
        timestamp: now.toISOString(),
        timeFormatted: now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }) + ', ' + now.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
        type: record.type || 'study_reminder',
        title: record.title || 'GuruStudy Alert',
        body: record.body || '',
        subject: record.subject || '',
        status: record.status || 'Triggered'
      };
      history.unshift(entry);
      // Keep maximum 50 records
      const trimmed = history.slice(0, 50);
      localStorage.setItem(this.getHistoryStorageKey(), JSON.stringify(trimmed));
    } catch (e) {
      console.warn('[AlarmEngine] Failed to log notification history', e);
    }
  }

  getNotificationHistory(limit = 30) {
    if (typeof localStorage === 'undefined') return [];
    try {
      const raw = localStorage.getItem(this.getHistoryStorageKey());
      if (raw) {
        const parsed = JSON.parse(raw);
        return parsed.slice(0, limit);
      }
    } catch (_) {}
    return [];
  }

  clearNotificationHistory() {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.removeItem(this.getHistoryStorageKey());
    } catch (_) {}
  }

  // ----------------------------------------------------------------------------
  // SYSTEM NOTIFICATIONS & PERMISSIONS
  // ----------------------------------------------------------------------------
  async requestNotificationPermission() {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      const permission = await Notification.requestPermission();
      return permission === 'granted';
    }
    return false;
  }

  showSystemNotification(slotOrOpts, isPreWarning = false) {
    const cfg = this.loadConfig();
    let opts = {};

    if (slotOrOpts && typeof slotOrOpts === 'object') {
      if ('subject' in slotOrOpts && !('title' in slotOrOpts)) {
        const slot = slotOrOpts;
        const dur = slot.durationMinutes || 60;
        opts = {
          type: isPreWarning ? 'pre_warning' : 'slot_start',
          subject: slot.subject,
          title: isPreWarning 
            ? `⚠️ Your ${slot.subject} session starts in 10 minutes.` 
            : `⏰ Time to start your ${slot.subject} session (${dur}m)`,
          body: slot.topic || slot.assignedChapter || slot.focusGoal || `${slot.subject} CBSE Class 10 Session`,
          highPriority: true
        };
      } else {
        opts = slotOrOpts;
      }
    }

    const title = opts.title || 'GuruStudy Reminder';
    const body = opts.body || '';
    const isHighPriority = opts.highPriority !== false;
    const tag = opts.tag || `gurustudy_${Date.now()}`;
    const vib = this.getVibrationPattern(cfg.vibrationPattern);

    // Play notification sound
    if (cfg.notifSound && cfg.notifSound !== 'Mute') {
      this.playTone(cfg.notifSound, 1.2);
    }

    // Record into history
    this.logNotification({
      type: opts.type || 'study_reminder',
      title,
      body,
      subject: opts.subject || ''
    });

    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      try {
        const notif = new Notification(title, {
          body,
          icon: '/icon-192.png',
          badge: '/icon-192.png',
          tag,
          vibrate: vib,
          requireInteraction: Boolean(cfg.persistentNotifications && isHighPriority)
        });
        notif.onclick = () => {
          window.focus();
          if (opts.onClick) opts.onClick();
        };
        return notif;
      } catch (err) {
        console.warn('[AlarmEngine] Notification creation error', err);
      }
    }
    return null;
  }

  // ----------------------------------------------------------------------------
  // SMART REMINDERS SUITE (PROMPT 5)
  // ----------------------------------------------------------------------------

  // 1. Morning Wake-up Reminder
  triggerWakeUpAlarm(studentName = 'Student') {
    const cfg = this.loadConfig();
    const isHindi = cfg.voiceLang === 'hi-IN';
    const title = '☀️ Good Morning! Time to Conquer Your Board Goal';
    const body = isHindi 
      ? `सुप्रभात ${studentName}! उठें और कक्षा 10 बोर्ड परीक्षा की तैयारी शुरू करें। आज का अध्ययन लक्ष्य 95%+!`
      : `Good Morning ${studentName}! Rise and shine for CBSE Class 10 preparation. Consistency is your superpower!`;

    this.playTone(cfg.ringtone, 3);
    this.showSystemNotification({
      type: 'morning_wake_up',
      title,
      body,
      highPriority: true
    });

    const voiceMsg = isHindi
      ? `सुप्रभात ${studentName}! आज का नया दिन, नई शुरुआत। अपने अध्ययन समय के लिए तैयार हो जाएं!`
      : `Good morning ${studentName}! Time to start your Mathematics session. Your board exam journey starts now.`;
    setTimeout(() => this.speakVoice(voiceMsg, cfg.voiceLang), 600);
  }

  // 2. 10-Minute Pre-warning Alarm
  triggerPreWarning(slot, studentName = 'Student', minutesLeft = 10) {
    const cfg = this.loadConfig();
    const isHindi = cfg.voiceLang === 'hi-IN';
    const title = `⚠️ Your ${slot.subject} session starts in ${minutesLeft} minutes.`;
    const body = slot.topic || slot.assignedChapter || slot.focusGoal || 'Get your NCERT book and notes ready!';

    this.playTone(cfg.notifSound || 'Default Chime', 1.5);
    this.showSystemNotification({
      type: 'pre_warning',
      subject: slot.subject,
      title,
      body,
      highPriority: true
    });

    const voiceMsg = isHindi
      ? `ध्यान दें ${studentName}! ${minutesLeft} मिनट में आपकी ${slot.subject} की पढ़ाई शुरू होने वाली है। अपनी NCERT किताब और नोट्स तैयार रखें।`
      : `Attention ${studentName}! Your ${slot.subject} session starts in ${minutesLeft} minutes. Get your NCERT book and notes ready.`;
    setTimeout(() => this.speakVoice(voiceMsg, cfg.voiceLang), 500);
  }

  // 3. Subject Start Alarm (with Fullscreen Ringing Overlay)
  triggerAlarm(slot, studentName = 'Student', isPreWarning = false) {
    if (isPreWarning) {
      this.triggerPreWarning(slot, studentName, 10);
      return;
    }

    this.activeRingingSlot = slot;
    const cfg = this.loadConfig();

    // 1. Mobile Vibration pattern
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      const vib = this.getVibrationPattern(cfg.vibrationPattern);
      if (vib && vib.length) navigator.vibrate(vib);
    }

    // 2. Continuous Ringing Loop until dismissed
    this.isPlayingAlarm = true;
    this.playTone(cfg.ringtone || this.currentTone);
    if (this.alarmInterval) clearInterval(this.alarmInterval);
    this.alarmInterval = setInterval(() => {
      if (this.isPlayingAlarm) {
        this.playTone(cfg.ringtone || this.currentTone);
      }
    }, 4000);

    // 3. Motivational Voice Alert
    const isHindi = cfg.voiceLang === 'hi-IN';
    const voiceMessage = isHindi
      ? `समय हो गया ${studentName}! कक्षा 10 ${slot.subject} का अध्ययन शुरू करें। लक्ष्य 95 प्रतिशत बोर्ड परीक्षा!`
      : `Hello ${studentName}! It's time for ${slot.subject}. Target duration: ${slot.durationMinutes || 60} minutes. Let's conquer NCERT today!`;
    
    setTimeout(() => {
      this.speakVoice(voiceMessage, cfg.voiceLang);
    }, 800);

    // 4. System Notification
    this.showSystemNotification(slot, false);

    // 5. Native Android Bridge trigger if running inside APK
    if (typeof window !== 'undefined' && window.AndroidAlarm && typeof window.AndroidAlarm.triggerRingingAlarm === 'function') {
      window.AndroidAlarm.triggerRingingAlarm(JSON.stringify(slot));
    }

    // 6. Display Fullscreen UI Overlay
    this.showFullscreenAlarmModal(slot, false);
  }

  // 4. Session End Reminder
  triggerSessionEnd(slot, nextSlot = null, studentName = 'Student') {
    const cfg = this.loadConfig();
    const isHindi = cfg.voiceLang === 'hi-IN';
    const dur = slot.durationMinutes || 60;
    const nextSubj = nextSlot ? nextSlot.subject : 'Relax';
    const title = `🎯 ${slot.subject} session completed. Next: ${nextSubj}`;
    const body = nextSlot 
      ? `Great work! ${dur} minutes completed. Next session: ${nextSlot.subject} in ${slot.breakAfterMinutes || 10} minutes.`
      : `Fantastic job! ${slot.subject} session done. You completed today's study block!`;

    this.playTone(cfg.notifSound || 'Gentle Ding', 1.5);
    this.showSystemNotification({
      type: 'session_end',
      subject: slot.subject,
      title,
      body,
      highPriority: true
    });

    const voiceMsg = isHindi
      ? (nextSlot 
          ? `शाबाश ${studentName}! ${slot.subject} का सत्र पूरा हुआ। अगला सत्र है: ${nextSlot.subject}। थोड़ा विश्राम लें।`
          : `बहुत बढ़िया ${studentName}! ${slot.subject} का अध्ययन पूरा हुआ। आज के लक्ष्य पूरे हुए।`)
      : (nextSlot
          ? `${slot.subject} session completed. Next: ${nextSlot.subject}. Take a ${slot.breakAfterMinutes || 10}-minute break!`
          : `${slot.subject} session completed. Outstanding work today!`);
    setTimeout(() => this.speakVoice(voiceMsg, cfg.voiceLang), 500);
  }

  // 5. Break Reminder
  triggerBreakReminder(breakMinutes = 15, nextSlot = null, studentName = 'Student') {
    const cfg = this.loadConfig();
    const isHindi = cfg.voiceLang === 'hi-IN';
    const title = `☕ Break Time (${breakMinutes} Minutes)`;
    const body = nextSlot 
      ? `Relax your eyes, hydrate, and stretch. Next up: ${nextSlot.subject}.`
      : 'Rest your mind, hydrate, and prepare for your next revision block.';

    this.playTone('Default Chime', 1.0);
    this.showSystemNotification({
      type: 'break_reminder',
      title,
      body,
      highPriority: false
    });

    const voiceMsg = isHindi
      ? `विश्राम का समय! पानी पिएं, आंखों को आराम दें और ${breakMinutes} मिनट बाद फिर से ऊर्जावान हों।`
      : `Break time! Rest your eyes, drink water, and recharge for ${breakMinutes} minutes.`;
    setTimeout(() => this.speakVoice(voiceMsg, cfg.voiceLang), 400);
  }

  // 6. Evening Revision Reminder
  triggerEveningRevision(studentName = 'Student') {
    const cfg = this.loadConfig();
    const isHindi = cfg.voiceLang === 'hi-IN';
    const title = '🌙 Daily Evening Revision Time (30 Mins)';
    const body = 'Synthesize today\'s formulas, tricky solved examples, and summary flashcards.';

    this.playTone(cfg.ringtone || 'Morning Bell', 2);
    this.showSystemNotification({
      type: 'evening_revision',
      title,
      body,
      highPriority: true
    });

    const voiceMsg = isHindi
      ? `नमस्ते ${studentName}! शाम के पुनरावलोकन का समय हो गया है। आज के सभी सूत्रों और नोट्स को 30 मिनट में दोहराएं।`
      : `Evening revision time ${studentName}! Spend 30 minutes revising today's formulas, notes, and flashcards before sleep.`;
    setTimeout(() => this.speakVoice(voiceMsg, cfg.voiceLang), 600);
  }

  // 7. Sunday Weekly Test Reminder
  triggerSundayTestReminder(studentName = 'Student') {
    const cfg = this.loadConfig();
    const isHindi = cfg.voiceLang === 'hi-IN';
    const title = '📝 Sunday Weekly Chapter Test & Backlog Clearance';
    const body = 'Take your 45-minute timed test, complete pending notes, and analyze weak topics.';

    this.playTone(cfg.ringtone || 'Board Exam Clarion', 3);
    this.showSystemNotification({
      type: 'sunday_test',
      title,
      body,
      highPriority: true
    });

    const voiceMsg = isHindi
      ? `रविवार विशेष! अपनी साप्ताहिक प्रगति की जांच करें, अध्याय टेस्ट दें और छूटे हुए नोट्स पूरे करें।`
      : `Sunday weekly test alert ${studentName}! Review this week's chapters, complete your notes checklist, and take your diagnostic test.`;
    setTimeout(() => this.speakVoice(voiceMsg, cfg.voiceLang), 600);
  }

  stopAlarm() {
    this.isPlayingAlarm = false;
    if (this.alarmInterval) {
      clearInterval(this.alarmInterval);
      this.alarmInterval = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.hideFullscreenAlarmModal();
  }

  snoozeAlarm(slotId) {
    this.stopAlarm();
    const count = this.snoozeCountMap[slotId] || 0;
    if (count >= 2) {
      if (typeof alert !== 'undefined') {
        alert('Maximum 2 snoozes allowed! Board exam discipline requires timely study.');
      }
      return;
    }
    this.snoozeCountMap[slotId] = count + 1;

    // Schedule 5 min snooze
    setTimeout(() => {
      if (this.activeRingingSlot && (this.activeRingingSlot.id === slotId || this.activeRingingSlot.slotIndex === slotId)) {
        this.triggerAlarm(this.activeRingingSlot, 'Student', false);
      }
    }, 5 * 60 * 1000); // 5 minutes
  }

  // ----------------------------------------------------------------------------
  // FULLSCREEN ALARM MODAL DOM MANIPULATION
  // ----------------------------------------------------------------------------
  showFullscreenAlarmModal(slot, isPreWarning = false) {
    if (typeof document === 'undefined') return;

    let modal = document.getElementById('guru-alarm-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'guru-alarm-modal';
      modal.className = 'guru-alarm-overlay';
      document.body.appendChild(modal);
    }

    const slotId = slot.id || slot.slotIndex || 0;
    const snoozesLeft = 2 - (this.snoozeCountMap[slotId] || 0);
    const chapterName = slot.chapter || slot.assignedChapter || slot.focusGoal || 'NCERT Class 10 Board Preparation';
    const topicText = slot.topic || slot.focusGoal || 'Concept Mastery & Exercises';

    modal.innerHTML = `
      <div class="alarm-card-glow">
        <div class="alarm-pulsing-badge">⏰ ${isPreWarning ? '10 MIN WARNING' : 'STUDY ALARM RINGING'}</div>
        <div class="alarm-subject-title" style="color: ${slot.color || '#3B82F6'};">${slot.subject}</div>
        <div class="alarm-duration-pill">${slot.durationMinutes || 60} Minutes Focus Session</div>
        <div class="alarm-chapter-name" style="font-weight: 700; color: #FFFFFF;">${chapterName}</div>
        <div style="font-size: 0.78rem; color: #94A3B8; max-width: 340px; margin-top: 4px;">🎯 ${topicText}</div>
        
        <div class="alarm-actions">
          <button id="btn-alarm-start" class="btn-alarm-primary">
            🚀 Start Studying Now
          </button>
          <button id="btn-alarm-snooze" class="btn-alarm-secondary" ${snoozesLeft <= 0 ? 'disabled' : ''}>
            💤 Snooze 5 Mins (${snoozesLeft} Left)
          </button>
          <button id="btn-alarm-dismiss" class="btn-alarm-secondary" style="background: transparent; border-color: rgba(255,255,255,0.15);">
            ✕ Dismiss
          </button>
        </div>
      </div>
    `;

    modal.classList.add('active');

    document.getElementById('btn-alarm-start')?.addEventListener('click', () => {
      this.stopAlarm();
      if (typeof window !== 'undefined' && typeof window.guruLaunchFocusSession === 'function') {
        window.guruLaunchFocusSession(slot);
      }
    });

    document.getElementById('btn-alarm-snooze')?.addEventListener('click', () => {
      this.snoozeAlarm(slotId);
    });

    document.getElementById('btn-alarm-dismiss')?.addEventListener('click', () => {
      this.stopAlarm();
    });
  }

  hideFullscreenAlarmModal() {
    if (typeof document === 'undefined') return;
    const modal = document.getElementById('guru-alarm-modal');
    if (modal) {
      modal.classList.remove('active');
    }
  }

  async toggleWakeLock(enable = true) {
    if (typeof navigator !== 'undefined' && 'wakeLock' in navigator) {
      try {
        if (enable && !this.wakeLock) {
          this.wakeLock = await navigator.wakeLock.request('screen');
          this.wakeLock.addEventListener('release', () => {
            this.wakeLock = null;
          });
          return true;
        } else if (!enable && this.wakeLock) {
          await this.wakeLock.release();
          this.wakeLock = null;
          return false;
        }
      } catch (err) {
        console.warn('Wake Lock request error', err);
        return false;
      }
    }
    return false;
  }

  // ----------------------------------------------------------------------------
  // PERSISTED ALARM CONFIG & TIME PARSING (Web App Android Parity)
  // ----------------------------------------------------------------------------
  getConfigKey() {
    return 'gurustudy_alarm_config_v1';
  }

  loadConfig() {
    const defaults = {
      masterEnabled: true,
      // 1. Wake-up & Sleep times
      wakeUpTime: '06:00',
      wakeUpAlarmEnabled: true,
      sleepTime: '23:30',
      // 2. Session start time
      dailyStartTime: '16:30',
      // 3. Audio & Notification Tones
      ringtone: 'Morning Bell',
      notifSound: 'Default Chime',
      // 4. Vibration
      vibrationPattern: 'Strong', // 'Strong' | 'Gentle' | 'Pulse' | 'Off'
      // 5. Break Duration
      breakDuration: 15,
      breakReminderEnabled: true,
      // 6. Reminder Alerts Suite
      reminderFrequency: 'all', // 'all', 'start_end', 'start_only'
      preWarningEnabled: true,
      preWarningMinutes: 10,
      sessionEndReminderEnabled: true,
      eveningRevisionEnabled: true,
      eveningRevisionTime: '21:15',
      sundayTestReminderEnabled: true,
      sundayTestTime: '08:45',
      // 7. System & Notifications
      persistentNotifications: true,
      displayOverAppsEnabled: false,
      voiceEnabled: true,
      voiceLang: 'en-IN',
      slotOverrides: {}
    };

    try {
      if (typeof localStorage !== 'undefined') {
        const raw = localStorage.getItem(this.getConfigKey());
        if (raw) {
          const parsed = JSON.parse(raw);
          const merged = { ...defaults, ...parsed, slotOverrides: parsed.slotOverrides || {} };
          this.currentTone = merged.ringtone || 'Morning Bell';
          this.voiceLang = merged.voiceEnabled ? (merged.voiceLang || 'en-IN') : 'chime-only';
          return merged;
        }
      }
    } catch (_) {}
    return defaults;
  }

  saveConfig(patch) {
    const cur = this.loadConfig();
    const next = {
      ...cur,
      ...(patch || {}),
      slotOverrides: {
        ...cur.slotOverrides,
        ...((patch && patch.slotOverrides) || {})
      }
    };
    this.currentTone = next.ringtone || 'Morning Bell';
    this.voiceLang = next.voiceEnabled ? (next.voiceLang || 'en-IN') : 'chime-only';
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(this.getConfigKey(), JSON.stringify(next));
      }
    } catch (_) {}
    return next;
  }

  parseTimeToMinutes(timeStr) {
    if (!timeStr) return null;
    const str = String(timeStr).trim().toUpperCase();
    const match = str.match(/^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/);
    if (!match) return null;
    let h = parseInt(match[1], 10);
    const m = parseInt(match[2], 10);
    const mer = match[3];
    if (mer === 'PM' && h < 12) h += 12;
    if (mer === 'AM' && h === 12) h = 0;
    if (Number.isNaN(h) || Number.isNaN(m)) return null;
    return h * 60 + m;
  }

  minutesTo24h(totalMins) {
    const wrapped = ((totalMins % 1440) + 1440) % 1440;
    const h = Math.floor(wrapped / 60);
    const m = wrapped % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }

  getEffectiveSlots(todaySchedule) {
    const cfg = this.loadConfig();
    const rawSlots = (todaySchedule && (todaySchedule.schedule || todaySchedule.slots)) || [];
    const baseStartMins = this.parseTimeToMinutes(cfg.dailyStartTime);
    let cursorMins = baseStartMins !== null ? baseStartMins : 16 * 60 + 30;

    return rawSlots.map((slot, idx) => {
      const dur = parseInt(slot.durationMinutes, 10) || 60;
      const computed24 = this.minutesTo24h(cursorMins);
      const breakMins = slot.breakAfterMinutes || cfg.breakDuration || 15;
      cursorMins += dur + breakMins;

      const override = cfg.slotOverrides[String(idx)] || {};
      const finalTime24 = override.time || computed24;
      const enabled = typeof override.enabled === 'boolean' ? override.enabled : true;

      return {
        ...slot,
        slotIndex: idx,
        alarmTime24: finalTime24,
        alarmEnabled: cfg.masterEnabled && enabled
      };
    });
  }

  getArmedCount() {
    return this.armedSlotCount || 0;
  }

  // ----------------------------------------------------------------------------
  // AUTOMATIC TIMETABLE MONITORING & ALARM ARMING
  // ----------------------------------------------------------------------------
  armTodayAlarms(todaySchedule, studentName = 'Student') {
    this.alarmTimers.forEach(t => clearTimeout(t));
    this.alarmTimers = [];
    this.armedSlotCount = 0;

    const cfg = this.loadConfig();
    if (!cfg.masterEnabled || !todaySchedule) return 0;

    const now = new Date();
    const currentMins = now.getHours() * 60 + now.getMinutes();
    const currentSecs = now.getSeconds();

    // 1. Morning Wake-Up Reminder
    if (cfg.wakeUpAlarmEnabled && cfg.wakeUpTime) {
      const wakeMins = this.parseTimeToMinutes(cfg.wakeUpTime);
      if (wakeMins !== null) {
        const diffMs = ((wakeMins - currentMins) * 60 - currentSecs) * 1000;
        if (diffMs > 0) {
          this.armedSlotCount++;
          const tId = setTimeout(() => {
            this.triggerWakeUpAlarm(studentName);
          }, diffMs);
          this.alarmTimers.push(tId);
        }
      }
    }

    // 2. Evening Revision Reminder
    if (cfg.eveningRevisionEnabled && cfg.eveningRevisionTime) {
      const eveMins = this.parseTimeToMinutes(cfg.eveningRevisionTime);
      if (eveMins !== null) {
        const diffMs = ((eveMins - currentMins) * 60 - currentSecs) * 1000;
        if (diffMs > 0) {
          this.armedSlotCount++;
          const tId = setTimeout(() => {
            this.triggerEveningRevision(studentName);
          }, diffMs);
          this.alarmTimers.push(tId);
        }
      }
    }

    // 3. Sunday Weekly Test Reminder
    if (todaySchedule.isSunday && cfg.sundayTestReminderEnabled && cfg.sundayTestTime) {
      const sunMins = this.parseTimeToMinutes(cfg.sundayTestTime);
      if (sunMins !== null) {
        const diffMs = ((sunMins - currentMins) * 60 - currentSecs) * 1000;
        if (diffMs > 0) {
          this.armedSlotCount++;
          const tId = setTimeout(() => {
            this.triggerSundayTestReminder(studentName);
          }, diffMs);
          this.alarmTimers.push(tId);
        }
      }
    }

    // 4. Per-Slot Alarms & Pre-Warnings
    const effectiveSlots = this.getEffectiveSlots(todaySchedule);
    if (effectiveSlots && effectiveSlots.length) {
      effectiveSlots.forEach((slot, idx) => {
        if (!slot.alarmEnabled) return;
        const targetSlotMins = this.parseTimeToMinutes(slot.alarmTime24);
        if (targetSlotMins === null) return;

        const diffMs = ((targetSlotMins - currentMins) * 60 - currentSecs) * 1000;

        // A. Slot Start Alarm
        if (diffMs > 0) {
          this.armedSlotCount++;
          const timerId = setTimeout(() => {
            this.triggerAlarm(slot, studentName, false);
          }, diffMs);
          this.alarmTimers.push(timerId);
        }

        // B. 10-Minute Pre-warning Alarm
        if (cfg.preWarningEnabled) {
          const preWarningMs = (cfg.preWarningMinutes || 10) * 60 * 1000;
          const warningDiffMs = diffMs - preWarningMs;
          if (warningDiffMs > 0) {
            this.armedSlotCount++;
            const warnTimerId = setTimeout(() => {
              this.triggerPreWarning(slot, studentName, cfg.preWarningMinutes || 10);
            }, warningDiffMs);
            this.alarmTimers.push(warnTimerId);
          }
        }

        // C. Session End Reminder
        if (cfg.sessionEndReminderEnabled) {
          const dur = parseInt(slot.durationMinutes, 10) || 60;
          const endDiffMs = diffMs + (dur * 60 * 1000);
          if (endDiffMs > 0) {
            const nextSlot = effectiveSlots[idx + 1] || null;
            const endTimerId = setTimeout(() => {
              this.triggerSessionEnd(slot, nextSlot, studentName);
            }, endDiffMs);
            this.alarmTimers.push(endTimerId);
          }
        }
      });
    }

    return this.armedSlotCount;
  }
}

// Global instance
const guruAlarms = new AlarmEngine();
if (typeof window !== 'undefined') {
  window.guruAlarms = guruAlarms;
  window.GuruAlarm = guruAlarms;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { AlarmEngine, guruAlarms };
}
