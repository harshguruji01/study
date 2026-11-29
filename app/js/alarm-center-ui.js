/**
 * GuruStudy - Interactive Alarm Center & Setup Controller (`alarm-center-ui.js`)
 * URL: https://gurustudy.webguruji.online/app/
 *
 * PROMPT 5: SMART STUDY TIMER, ALARM & NOTIFICATION ENGINE
 * Full Web & Android Parity Suite:
 * - Master Study Alarms switch + Live Armed Alarms Count
 * - User Settings: Wake-up time, Sleep time, Session start time, Ringtone, Notification sound, Vibration pattern, Break duration, Reminder frequency
 * - Smart Reminders Suite: Morning Wake-up, 10-Minute Pre-warning, Session End, Break Reminders, Evening Revision, Sunday Weekly Test
 * - Daily Timeline: Subject, Chapter, Topic, Start-End Time, Duration, Study Instructions, Status
 * - Smart Missed Session Handling: Mark as missed, buffer-day rescheduling without overloading tomorrow
 * - Android Permissions & Diagnostics: Overlay permission, Exact Alarms, Battery Optimization explanation
 * - Instant Live Testing Hub: 5-Sec Test Alarm, Test Notification
 * - Notification History Log viewer
 *
 * Author: HarshGuruJi (contact@webguruji.online)
 */

(function () {
  'use strict';

  const AlarmCenterUI = {
    testCountdownTimer: null,

    open() {
      const modal = document.getElementById('modal-alarm-center');
      if (!modal) return;
      this.render();
      modal.classList.add('active');
    },

    close() {
      const modal = document.getElementById('modal-alarm-center');
      if (modal) modal.classList.remove('active');
    },

    getTodaySchedule() {
      if (typeof GuruTimetable !== 'undefined' && typeof GuruTimetable.getDaySchedule === 'function') {
        return GuruTimetable.getDaySchedule(new Date());
      }
      return { schedule: [], isSunday: false };
    },

    rearmNow() {
      if (typeof guruAlarms === 'undefined') return 0;
      const sched = this.getTodaySchedule();
      let name = 'Student';
      try {
        const prof = window.GuruStore ? window.GuruStore.getState().profile : null;
        name = (prof && (prof.name || prof.fullName)) || 'Student';
      } catch (_) {}
      return guruAlarms.armTodayAlarms(sched, name);
    },

    render() {
      const container = document.getElementById('alarm-center-body');
      if (!container || typeof guruAlarms === 'undefined') return;

      const cfg = guruAlarms.loadConfig();
      const sched = this.getTodaySchedule();
      const slots = guruAlarms.getEffectiveSlots(sched);
      const armedCount = this.rearmNow();

      const notifSupported = typeof Notification !== 'undefined';
      const notifStatus = notifSupported ? Notification.permission : 'unsupported';
      const notifBadgeColor = notifStatus === 'granted' ? '#10B981' : (notifStatus === 'denied' ? '#EF4444' : '#F59E0B');
      const notifLabel = notifStatus === 'granted' ? '✓ Allowed' : (notifStatus === 'denied' ? 'Blocked' : 'Enable Permission');

      // Tones dropdown options
      const tonesHtml = guruAlarms.soundTones
        .map((tone) => `<option value="${tone}" ${cfg.ringtone === tone ? 'selected' : ''}>${tone}</option>`)
        .join('');

      // Notification Sound options
      const notifSounds = ['Default Chime', 'Gentle Ding', 'Double Bell', 'Mute'];
      const notifSoundsHtml = notifSounds
        .map((snd) => `<option value="${snd}" ${cfg.notifSound === snd ? 'selected' : ''}>${snd}</option>`)
        .join('');

      // Vibration patterns
      const vibrationPatterns = ['Strong', 'Gentle', 'Pulse', 'Off'];
      const vibrationHtml = vibrationPatterns
        .map((vib) => `<option value="${vib}" ${cfg.vibrationPattern === vib ? 'selected' : ''}>${vib}</option>`)
        .join('');

      // Break duration options
      const breakDurations = [5, 10, 15, 20];
      const breakHtml = breakDurations
        .map((b) => `<option value="${b}" ${cfg.breakDuration === b ? 'selected' : ''}>${b} Minutes</option>`)
        .join('');

      // Missed session check
      const todayDateKey = new Date().toISOString().split('T')[0];
      const missedSlots = typeof window.GuruCompletion !== 'undefined' ? window.GuruCompletion.getMissedSlots() : [];
      const hasMissedSessions = missedSlots.length > 0;

      // Slot Rows with full details (Subject, Chapter, Topic, Start-End, Duration, Instructions, Status)
      const slotsHtml = slots
        .map((slot, idx) => {
          const isDone = typeof window.GuruCompletion !== 'undefined' && window.GuruCompletion.isSlotDone(todayDateKey, idx);
          const isMissed = typeof window.GuruCompletion !== 'undefined' && window.GuruCompletion.isSlotMissed(todayDateKey, idx);
          const statusBadge = isDone
            ? '<span style="color:#10B981; font-weight:700; font-size:0.7rem;">✓ Done</span>'
            : (isMissed 
                ? '<span style="color:#EF4444; font-weight:700; font-size:0.7rem;">⚠️ Missed</span>'
                : '<span style="color:#F59E0B; font-weight:600; font-size:0.7rem;">⏳ Pending</span>');

          return `
            <div class="alarm-slot-row" data-slot-idx="${idx}" style="padding: 10px; background: rgba(15, 23, 42, 0.6); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 12px; margin-bottom: 8px;">
              <div style="min-width: 0; flex: 1;">
                <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                  <span style="font-size: 0.88rem; font-weight: 800; color: #FFFFFF;">${slot.subject}</span>
                  ${statusBadge}
                </div>
                <div style="font-size: 0.74rem; color: #E2E8F0; margin-top: 2px;">
                  📖 ${slot.chapter || 'Class 10 NCERT'}
                </div>
                <div style="font-size: 0.7rem; color: #94A3B8; margin-top: 2px;">
                  🎯 ${slot.topic || slot.focusGoal || 'Syllabus Session'} • ${slot.durationMinutes}m
                </div>
              </div>
              <div style="display: flex; align-items: center; gap: 8px; flex-shrink: 0;">
                <input type="time" class="form-input alarm-slot-time-input" data-slot-idx="${idx}" value="${slot.alarmTime24}" style="width: 104px; padding: 6px 8px; font-size: 0.8rem;" ${!cfg.masterEnabled ? 'disabled' : ''}>
                <label class="alarm-toggle-wrap" title="Enable/Disable Alarm">
                  <input type="checkbox" class="alarm-slot-toggle" data-slot-idx="${idx}" ${slot.alarmEnabled ? 'checked' : ''} ${!cfg.masterEnabled ? 'disabled' : ''}>
                  <span class="alarm-toggle-slider"></span>
                </label>
              </div>
            </div>
          `;
        })
        .join('');

      // Notification History list
      const notifHistory = guruAlarms.getNotificationHistory(6);
      const historyHtml = notifHistory.length > 0
        ? notifHistory.map((item) => `
            <div style="display: flex; justify-content: space-between; align-items: flex-start; padding: 6px 8px; background: rgba(0,0,0,0.2); border-radius: 8px; font-size: 0.72rem; margin-bottom: 4px;">
              <div style="min-width: 0; flex: 1;">
                <div style="font-weight: 700; color: #F1F5F9;">${item.title}</div>
                <div style="color: #94A3B8; font-size: 0.68rem; margin-top: 1px;">${item.body}</div>
              </div>
              <div style="color: #64748B; font-size: 0.65rem; margin-left: 8px; flex-shrink: 0;">${item.timeFormatted || ''}</div>
            </div>
          `).join('')
        : '<div style="font-size: 0.72rem; color: #64748B; text-align: center; padding: 6px;">No recent alarms fired yet.</div>';

      container.innerHTML = `
        <!-- 1. Master Alarms Switch -->
        <div class="alarm-section-card" style="display: flex; justify-content: space-between; align-items: center; gap: 12px; background: linear-gradient(135deg, rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.9)); border: 1px solid rgba(99, 102, 241, 0.3);">
          <div style="min-width: 0;">
            <div style="font-size: 0.96rem; font-weight: 800; color: #FFFFFF;">🔔 Study Timetable Master Alarms</div>
            <div style="font-size: 0.74rem; color: ${cfg.masterEnabled ? '#34D399' : '#94A3B8'}; margin-top: 2px;" id="alarm-armed-status-text">
              ${cfg.masterEnabled ? `✓ ${armedCount} Upcoming Alarm(s) Armed Today` : 'Alarms Paused'}
            </div>
          </div>
          <label class="alarm-toggle-wrap">
            <input type="checkbox" id="alarm-master-toggle" ${cfg.masterEnabled ? 'checked' : ''}>
            <span class="alarm-toggle-slider"></span>
          </label>
        </div>

        <!-- 2. Missed Session Handling Banner (Prompt 5) -->
        ${hasMissedSessions ? `
          <div class="alarm-section-card" style="background: rgba(239, 68, 68, 0.12); border: 1px solid rgba(239, 68, 68, 0.4);">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
              <div>
                <div style="font-size: 0.86rem; font-weight: 800; color: #FCA5A5;">⚠️ Missed Session Alert</div>
                <div style="font-size: 0.72rem; color: #CBD5E1; margin-top: 2px;">
                  You have ${missedSlots.length} study session(s) marked as missed.
                </div>
              </div>
              <button class="btn-primary" id="btn-alarm-reschedule-buffer" style="background: #EF4444; border-color: #EF4444; font-size: 0.74rem; padding: 6px 12px;">
                🔄 Reschedule to Buffer Day
              </button>
            </div>
          </div>
        ` : ''}

        <!-- 3. Smart Reminders Suite (Prompt 5) -->
        <div class="alarm-section-card">
          <div style="font-size: 0.86rem; font-weight: 800; color: #E2E8F0; margin-bottom: 10px;">
            ⏰ Smart Reminders Suite
          </div>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px;">
            <!-- Morning Wake-up -->
            <div style="padding: 10px; background: rgba(15, 23, 42, 0.6); border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 10px;">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="font-size: 0.78rem; font-weight: 700; color: #FFFFFF;">☀️ Morning Wake-up</span>
                <label class="alarm-toggle-wrap">
                  <input type="checkbox" id="alarm-wakeup-toggle" ${cfg.wakeUpAlarmEnabled ? 'checked' : ''}>
                  <span class="alarm-toggle-slider"></span>
                </label>
              </div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 6px;">
                <span style="font-size: 0.68rem; color: #94A3B8;">Alarm Time</span>
                <input type="time" id="alarm-wake-up-time" class="form-input" value="${cfg.wakeUpTime}" style="width: 95px; padding: 4px 6px; font-size: 0.75rem;">
              </div>
            </div>

            <!-- 10-Minute Pre-warning -->
            <div style="padding: 10px; background: rgba(15, 23, 42, 0.6); border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 10px;">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="font-size: 0.78rem; font-weight: 700; color: #FFFFFF;">⏳ 10-Min Pre-warning</span>
                <label class="alarm-toggle-wrap">
                  <input type="checkbox" id="alarm-prewarning-toggle" ${cfg.preWarningEnabled ? 'checked' : ''}>
                  <span class="alarm-toggle-slider"></span>
                </label>
              </div>
              <div style="font-size: 0.68rem; color: #94A3B8; margin-top: 8px;">
                "Your Science session starts in 10 minutes."
              </div>
            </div>

            <!-- Session End Reminder -->
            <div style="padding: 10px; background: rgba(15, 23, 42, 0.6); border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 10px;">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="font-size: 0.78rem; font-weight: 700; color: #FFFFFF;">🎯 Session End Alert</span>
                <label class="alarm-toggle-wrap">
                  <input type="checkbox" id="alarm-session-end-toggle" ${cfg.sessionEndReminderEnabled ? 'checked' : ''}>
                  <span class="alarm-toggle-slider"></span>
                </label>
              </div>
              <div style="font-size: 0.68rem; color: #94A3B8; margin-top: 8px;">
                "Mathematics completed. Next: Science."
              </div>
            </div>

            <!-- Evening Revision -->
            <div style="padding: 10px; background: rgba(15, 23, 42, 0.6); border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 10px;">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="font-size: 0.78rem; font-weight: 700; color: #FFFFFF;">🌙 Evening Revision</span>
                <label class="alarm-toggle-wrap">
                  <input type="checkbox" id="alarm-evening-toggle" ${cfg.eveningRevisionEnabled ? 'checked' : ''}>
                  <span class="alarm-toggle-slider"></span>
                </label>
              </div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 6px;">
                <span style="font-size: 0.68rem; color: #94A3B8;">Revision Time</span>
                <input type="time" id="alarm-evening-time" class="form-input" value="${cfg.eveningRevisionTime}" style="width: 95px; padding: 4px 6px; font-size: 0.75rem;">
              </div>
            </div>

            <!-- Sunday Weekly Test -->
            <div style="padding: 10px; background: rgba(15, 23, 42, 0.6); border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 10px;">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="font-size: 0.78rem; font-weight: 700; color: #FFFFFF;">📝 Sunday Weekly Test</span>
                <label class="alarm-toggle-wrap">
                  <input type="checkbox" id="alarm-sunday-toggle" ${cfg.sundayTestReminderEnabled ? 'checked' : ''}>
                  <span class="alarm-toggle-slider"></span>
                </label>
              </div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 6px;">
                <span style="font-size: 0.68rem; color: #94A3B8;">Test Time</span>
                <input type="time" id="alarm-sunday-time" class="form-input" value="${cfg.sundayTestTime}" style="width: 95px; padding: 4px 6px; font-size: 0.75rem;">
              </div>
            </div>
          </div>
        </div>

        <!-- 4. User Settings Customization (Prompt 5 Section 5) -->
        <div class="alarm-section-card">
          <div style="font-size: 0.86rem; font-weight: 800; color: #E2E8F0; margin-bottom: 10px;">
            ⚙️ Timetable & Alarm Settings
          </div>
          
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 12px; margin-bottom: 12px;">
            <!-- Daily Study Start Time -->
            <div>
              <label style="font-size: 0.74rem; font-weight: 700; color: #CBD5E1; display: block; margin-bottom: 4px;">
                Study Start Time
              </label>
              <div style="display: flex; gap: 6px;">
                <input type="time" id="alarm-daily-start-time" class="form-input" value="${cfg.dailyStartTime}" style="flex: 1; padding: 6px 8px; font-size: 0.8rem;">
                <button class="btn-secondary" id="btn-alarm-auto-space" style="font-size: 0.72rem; padding: 6px 10px;">Auto-Fill</button>
              </div>
            </div>

            <!-- Sleep Time -->
            <div>
              <label style="font-size: 0.74rem; font-weight: 700; color: #CBD5E1; display: block; margin-bottom: 4px;">
                Target Sleep Time
              </label>
              <input type="time" id="alarm-sleep-time" class="form-input" value="${cfg.sleepTime}" style="width: 100%; padding: 6px 8px; font-size: 0.8rem;">
            </div>

            <!-- Inter-Subject Break Duration -->
            <div>
              <label style="font-size: 0.74rem; font-weight: 700; color: #CBD5E1; display: block; margin-bottom: 4px;">
                Break Duration
              </label>
              <select id="alarm-break-duration" class="form-input" style="width: 100%; padding: 6px 8px; font-size: 0.8rem;">
                ${breakHtml}
              </select>
            </div>

            <!-- Reminder Frequency -->
            <div>
              <label style="font-size: 0.74rem; font-weight: 700; color: #CBD5E1; display: block; margin-bottom: 4px;">
                Reminder Frequency
              </label>
              <select id="alarm-reminder-freq" class="form-input" style="width: 100%; padding: 6px 8px; font-size: 0.8rem;">
                <option value="all" ${cfg.reminderFrequency === 'all' ? 'selected' : ''}>10m Pre + Start + End</option>
                <option value="start_end" ${cfg.reminderFrequency === 'start_end' ? 'selected' : ''}>Start & End Only</option>
                <option value="start_only" ${cfg.reminderFrequency === 'start_only' ? 'selected' : ''}>Start Only</option>
              </select>
            </div>
          </div>

          <!-- Sound & Vibration Controls -->
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 12px; margin-bottom: 12px;">
            <!-- Ringtone -->
            <div>
              <label style="font-size: 0.74rem; font-weight: 700; color: #CBD5E1; display: block; margin-bottom: 4px;">
                Alarm Ringtone (Web Audio)
              </label>
              <div style="display: flex; gap: 6px;">
                <select id="alarm-ringtone-select" class="form-input" style="flex: 1; padding: 6px 8px; font-size: 0.8rem;">
                  ${tonesHtml}
                </select>
                <button class="btn-secondary" id="btn-alarm-preview-tone" style="font-size: 0.72rem; padding: 6px 10px;">▶</button>
              </div>
            </div>

            <!-- Notification Sound -->
            <div>
              <label style="font-size: 0.74rem; font-weight: 700; color: #CBD5E1; display: block; margin-bottom: 4px;">
                Notification Sound
              </label>
              <div style="display: flex; gap: 6px;">
                <select id="alarm-notif-sound-select" class="form-input" style="flex: 1; padding: 6px 8px; font-size: 0.8rem;">
                  ${notifSoundsHtml}
                </select>
                <button class="btn-secondary" id="btn-alarm-preview-notif-sound" style="font-size: 0.72rem; padding: 6px 10px;">▶</button>
              </div>
            </div>

            <!-- Vibration Pattern -->
            <div>
              <label style="font-size: 0.74rem; font-weight: 700; color: #CBD5E1; display: block; margin-bottom: 4px;">
                Vibration Pattern
              </label>
              <select id="alarm-vibration-select" class="form-input" style="width: 100%; padding: 6px 8px; font-size: 0.8rem;">
                ${vibrationHtml}
              </select>
            </div>

            <!-- Persistent Notification Option -->
            <div>
              <label style="font-size: 0.74rem; font-weight: 700; color: #CBD5E1; display: block; margin-bottom: 4px;">
                Lockscreen Persistence
              </label>
              <label style="display: flex; align-items: center; gap: 8px; padding: 6px 8px; background: rgba(0,0,0,0.2); border-radius: 8px; cursor: pointer; font-size: 0.76rem; color: #CBD5E1;">
                <input type="checkbox" id="alarm-persistent-toggle" ${cfg.persistentNotifications ? 'checked' : ''}>
                <span>Keep Active on Lockscreen</span>
              </label>
            </div>
          </div>

          <!-- Spoken Voice Alert Settings -->
          <div style="padding: 10px; background: rgba(0, 0, 0, 0.2); border-radius: 10px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
            <label style="display: flex; align-items: center; gap: 8px; font-size: 0.8rem; color: #CBD5E1; cursor: pointer;">
              <input type="checkbox" id="alarm-voice-toggle" ${cfg.voiceEnabled ? 'checked' : ''}>
              <span>🗣️ Speak Spoken Voice Announcements</span>
            </label>
            <select id="alarm-voice-lang" class="form-input" style="width: 140px; padding: 5px 8px; font-size: 0.76rem;" ${!cfg.voiceEnabled ? 'disabled' : ''}>
              <option value="en-IN" ${cfg.voiceLang === 'en-IN' ? 'selected' : ''}>English (IN)</option>
              <option value="hi-IN" ${cfg.voiceLang === 'hi-IN' ? 'selected' : ''}>हिंदी (Hindi)</option>
            </select>
          </div>
        </div>

        <!-- 5. Today's Scheduled Subject Alarms (Prompt 5 Section 1) -->
        <div class="alarm-section-card">
          <div style="font-size: 0.86rem; font-weight: 800; color: #E2E8F0; margin-bottom: 10px;">
            📅 Today's Scheduled Subject Alarms (${sched.isSunday ? 'Sunday Boost' : 'Mon–Sat'})
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            ${slotsHtml || '<div style="font-size: 0.78rem; color: #94A3B8;">No scheduled slots found for today.</div>'}
          </div>
        </div>

        <!-- 6. Android Permissions & Background Restrictions (Prompt 5 Section 3) -->
        <div class="alarm-section-card" style="background: rgba(30, 41, 59, 0.4); border: 1px solid rgba(255, 255, 255, 0.08);">
          <div style="font-size: 0.86rem; font-weight: 800; color: #E2E8F0; margin-bottom: 6px;">
            🛡️ Android System Health & Background Restrictions
          </div>
          <div style="font-size: 0.72rem; color: #94A3B8; line-height: 1.45; margin-bottom: 10px;">
            To ensure study alarms ring reliably even when your phone is asleep, verify system permissions:
          </div>

          <div style="display: flex; flex-direction: column; gap: 8px;">
            <!-- Post Notifications -->
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 10px; background: rgba(15, 23, 42, 0.6); border-radius: 8px;">
              <div>
                <div style="font-size: 0.76rem; font-weight: 700; color: #F1F5F9;">Study Notifications (POST_NOTIFICATIONS)</div>
                <div style="font-size: 0.68rem; color: ${notifBadgeColor};">${notifLabel}</div>
              </div>
              <button class="btn-secondary" id="btn-alarm-notif-perm" style="font-size: 0.72rem; padding: 5px 10px; color: ${notifBadgeColor}; border-color: ${notifBadgeColor};">
                ${notifStatus === 'granted' ? 'Allowed' : 'Grant Permission'}
              </button>
            </div>

            <!-- Exact Alarms -->
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 10px; background: rgba(15, 23, 42, 0.6); border-radius: 8px;">
              <div>
                <div style="font-size: 0.76rem; font-weight: 700; color: #F1F5F9;">Exact Alarms (SCHEDULE_EXACT_ALARM)</div>
                <div style="font-size: 0.68rem; color: #94A3B8;">Precise minute timing without battery delay</div>
              </div>
              <span style="font-size: 0.72rem; color: #10B981; font-weight: 700;">✓ Supported</span>
            </div>

            <!-- Display Over Other Apps -->
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 10px; background: rgba(15, 23, 42, 0.6); border-radius: 8px;">
              <div>
                <div style="font-size: 0.76rem; font-weight: 700; color: #F1F5F9;">Display Over Other Apps (Overlay)</div>
                <div style="font-size: 0.68rem; color: #94A3B8;">Shows floating reminder over YouTube/PDFs</div>
              </div>
              <label class="alarm-toggle-wrap">
                <input type="checkbox" id="alarm-overlay-toggle" ${cfg.displayOverAppsEnabled ? 'checked' : ''}>
                <span class="alarm-toggle-slider"></span>
              </label>
            </div>

            <!-- Battery Optimization Notice -->
            <div style="padding: 8px 10px; background: rgba(245, 158, 11, 0.08); border: 1px solid rgba(245, 158, 11, 0.2); border-radius: 8px; font-size: 0.7rem; color: #FBBF24; line-height: 1.4;">
              ⚡ <strong>Battery Optimization Tip:</strong> Aggressive task killers on Xiaomi (HyperOS/MIUI), Samsung (One UI), and Oppo/Realme may silence alarms. Whitelist GuruStudy in Android Settings &gt; Battery &gt; Unrestricted.
            </div>
          </div>
        </div>

        <!-- 7. Live Testing & History -->
        <div class="alarm-section-card" style="display: flex; flex-direction: column; gap: 10px;">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
            <div style="font-size: 0.86rem; font-weight: 800; color: #E2E8F0;">⚡ Live Testing &amp; Diagnostics</div>
            <div style="display: flex; gap: 8px;">
              <button class="btn-primary" id="btn-alarm-quick-test" style="font-size: 0.76rem; padding: 8px 14px;">
                ⚡ Test Alarm (5 Sec)
              </button>
              <button class="btn-secondary" id="btn-alarm-test-notif" style="font-size: 0.76rem; padding: 8px 12px;">
                🔔 Test Notification
              </button>
            </div>
          </div>

          <!-- Notification History Log -->
          <div style="margin-top: 6px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
              <span style="font-size: 0.74rem; font-weight: 700; color: #94A3B8;">📜 Recent Triggered Reminders History</span>
              <button id="btn-alarm-clear-history" style="background: none; border: none; font-size: 0.68rem; color: #818CF8; cursor: pointer;">Clear</button>
            </div>
            <div id="alarm-history-container">
              ${historyHtml}
            </div>
          </div>
        </div>
      `;

      this.bindEvents();
    },

    bindEvents() {
      // 1. Master Toggle
      const masterToggle = document.getElementById('alarm-master-toggle');
      if (masterToggle) {
        masterToggle.addEventListener('change', () => {
          guruAlarms.saveConfig({ masterEnabled: masterToggle.checked });
          this.render();
          if (window.showGuruToast) {
            window.showGuruToast(masterToggle.checked ? '🔔 Study alarms enabled & armed!' : '🔕 Study alarms paused');
          }
        });
      }

      // 2. Start Time & Auto-Space
      const startInput = document.getElementById('alarm-daily-start-time');
      const autoBtn = document.getElementById('btn-alarm-auto-space');
      const applyStartTime = () => {
        if (!startInput || !startInput.value) return;
        guruAlarms.saveConfig({ dailyStartTime: startInput.value, slotOverrides: {} });
        const cfg = guruAlarms.loadConfig();
        cfg.slotOverrides = {};
        try { localStorage.setItem(guruAlarms.getConfigKey(), JSON.stringify(cfg)); } catch (_) {}
        if (window.GuruStore) {
          const prof = window.GuruStore.getState().profile || {};
          window.GuruStore.setState({ profile: { ...prof, dailyStartTime: startInput.value } });
        }
        this.render();
        if (window.showGuruToast) window.showGuruToast(`⏰ Timetable alarms recalculated from ${startInput.value}`);
      };
      if (autoBtn) autoBtn.addEventListener('click', applyStartTime);
      if (startInput) startInput.addEventListener('change', applyStartTime);

      // 3. User Settings Inputs
      const sleepInput = document.getElementById('alarm-sleep-time');
      if (sleepInput) {
        sleepInput.addEventListener('change', () => {
          guruAlarms.saveConfig({ sleepTime: sleepInput.value });
        });
      }

      const breakDurSelect = document.getElementById('alarm-break-duration');
      if (breakDurSelect) {
        breakDurSelect.addEventListener('change', () => {
          guruAlarms.saveConfig({ breakDuration: parseInt(breakDurSelect.value, 10) });
          this.rearmNow();
        });
      }

      const reminderFreqSelect = document.getElementById('alarm-reminder-freq');
      if (reminderFreqSelect) {
        reminderFreqSelect.addEventListener('change', () => {
          guruAlarms.saveConfig({ reminderFrequency: reminderFreqSelect.value });
          this.rearmNow();
        });
      }

      const vibrationSelect = document.getElementById('alarm-vibration-select');
      if (vibrationSelect) {
        vibrationSelect.addEventListener('change', () => {
          guruAlarms.saveConfig({ vibrationPattern: vibrationSelect.value });
          if ('vibrate' in navigator) {
            navigator.vibrate(guruAlarms.getVibrationPattern(vibrationSelect.value));
          }
        });
      }

      const persistentToggle = document.getElementById('alarm-persistent-toggle');
      if (persistentToggle) {
        persistentToggle.addEventListener('change', () => {
          guruAlarms.saveConfig({ persistentNotifications: persistentToggle.checked });
        });
      }

      // 4. Smart Reminders Toggles & Inputs
      const wakeupToggle = document.getElementById('alarm-wakeup-toggle');
      const wakeupTimeInput = document.getElementById('alarm-wake-up-time');
      if (wakeupToggle) {
        wakeupToggle.addEventListener('change', () => {
          guruAlarms.saveConfig({ wakeUpAlarmEnabled: wakeupToggle.checked });
          this.rearmNow();
        });
      }
      if (wakeupTimeInput) {
        wakeupTimeInput.addEventListener('change', () => {
          guruAlarms.saveConfig({ wakeUpTime: wakeupTimeInput.value });
          this.rearmNow();
        });
      }

      const prewarningToggle = document.getElementById('alarm-prewarning-toggle');
      if (prewarningToggle) {
        prewarningToggle.addEventListener('change', () => {
          guruAlarms.saveConfig({ preWarningEnabled: prewarningToggle.checked });
          this.rearmNow();
        });
      }

      const sessionEndToggle = document.getElementById('alarm-session-end-toggle');
      if (sessionEndToggle) {
        sessionEndToggle.addEventListener('change', () => {
          guruAlarms.saveConfig({ sessionEndReminderEnabled: sessionEndToggle.checked });
          this.rearmNow();
        });
      }

      const eveningToggle = document.getElementById('alarm-evening-toggle');
      const eveningTimeInput = document.getElementById('alarm-evening-time');
      if (eveningToggle) {
        eveningToggle.addEventListener('change', () => {
          guruAlarms.saveConfig({ eveningRevisionEnabled: eveningToggle.checked });
          this.rearmNow();
        });
      }
      if (eveningTimeInput) {
        eveningTimeInput.addEventListener('change', () => {
          guruAlarms.saveConfig({ eveningRevisionTime: eveningTimeInput.value });
          this.rearmNow();
        });
      }

      const sundayToggle = document.getElementById('alarm-sunday-toggle');
      const sundayTimeInput = document.getElementById('alarm-sunday-time');
      if (sundayToggle) {
        sundayToggle.addEventListener('change', () => {
          guruAlarms.saveConfig({ sundayTestReminderEnabled: sundayToggle.checked });
          this.rearmNow();
        });
      }
      if (sundayTimeInput) {
        sundayTimeInput.addEventListener('change', () => {
          guruAlarms.saveConfig({ sundayTestTime: sundayTimeInput.value });
          this.rearmNow();
        });
      }

      // 5. Per-slot overrides
      document.querySelectorAll('.alarm-slot-time-input').forEach((inp) => {
        inp.addEventListener('change', () => {
          const idx = inp.getAttribute('data-slot-idx');
          const cfg = guruAlarms.loadConfig();
          const cur = cfg.slotOverrides[idx] || { enabled: true };
          guruAlarms.saveConfig({ slotOverrides: { [idx]: { ...cur, time: inp.value } } });
          this.rearmNow();
          if (window.showGuruToast) window.showGuruToast(`✓ Slot alarm updated to ${inp.value}`);
        });
      });

      document.querySelectorAll('.alarm-slot-toggle').forEach((chk) => {
        chk.addEventListener('change', () => {
          const idx = chk.getAttribute('data-slot-idx');
          const cfg = guruAlarms.loadConfig();
          const cur = cfg.slotOverrides[idx] || {};
          guruAlarms.saveConfig({ slotOverrides: { [idx]: { ...cur, enabled: chk.checked } } });
          const armed = this.rearmNow();
          const statusEl = document.getElementById('alarm-armed-status-text');
          if (statusEl) statusEl.textContent = `✓ ${armed} Upcoming Alarm(s) Armed Today`;
        });
      });

      // 6. Ringtone & Notification Sound Preview
      const toneSelect = document.getElementById('alarm-ringtone-select');
      if (toneSelect) {
        toneSelect.addEventListener('change', () => {
          guruAlarms.saveConfig({ ringtone: toneSelect.value });
        });
      }

      const previewBtn = document.getElementById('btn-alarm-preview-tone');
      if (previewBtn) {
        previewBtn.addEventListener('click', () => {
          const selectedTone = toneSelect ? toneSelect.value : 'Morning Bell';
          guruAlarms.ensureAudioReady();
          guruAlarms.playTone(selectedTone, 2);
        });
      }

      const notifSoundSelect = document.getElementById('alarm-notif-sound-select');
      if (notifSoundSelect) {
        notifSoundSelect.addEventListener('change', () => {
          guruAlarms.saveConfig({ notifSound: notifSoundSelect.value });
        });
      }

      const previewNotifBtn = document.getElementById('btn-alarm-preview-notif-sound');
      if (previewNotifBtn) {
        previewNotifBtn.addEventListener('click', () => {
          const snd = notifSoundSelect ? notifSoundSelect.value : 'Default Chime';
          guruAlarms.ensureAudioReady();
          guruAlarms.playTone(snd, 1);
        });
      }

      // 7. Voice Spoken Announcement
      const voiceToggle = document.getElementById('alarm-voice-toggle');
      const voiceLang = document.getElementById('alarm-voice-lang');
      if (voiceToggle) {
        voiceToggle.addEventListener('change', () => {
          guruAlarms.saveConfig({ voiceEnabled: voiceToggle.checked });
          if (voiceLang) voiceLang.disabled = !voiceToggle.checked;
        });
      }
      if (voiceLang) {
        voiceLang.addEventListener('change', () => {
          guruAlarms.saveConfig({ voiceLang: voiceLang.value });
        });
      }

      // 8. Reschedule Missed Sessions to Buffer Day
      const rescheduleBufferBtn = document.getElementById('btn-alarm-reschedule-buffer');
      if (rescheduleBufferBtn) {
        rescheduleBufferBtn.addEventListener('click', () => {
          if (typeof window.GuruCompletion !== 'undefined') {
            const missed = window.GuruCompletion.getMissedSlots();
            missed.forEach((m) => {
              window.GuruCompletion.rescheduleMissedSlot(m.date, m.slotIndex, 'Upcoming Phase Buffer Day');
            });
            if (window.showGuruToast) {
              window.showGuruToast(`✓ ${missed.length} missed task(s) reallocated to buffer days!`);
            }
            this.render();
          }
        });
      }

      // 9. Overlay Permission Toggle
      const overlayToggle = document.getElementById('alarm-overlay-toggle');
      if (overlayToggle) {
        overlayToggle.addEventListener('change', () => {
          guruAlarms.saveConfig({ displayOverAppsEnabled: overlayToggle.checked });
          if (overlayToggle.checked) {
            if (window.AndroidAlarm && typeof window.AndroidAlarm.requestOverlayPermission === 'function') {
              window.AndroidAlarm.requestOverlayPermission();
            } else {
              alert('On Android, please allow "Display over other apps" for GuruStudy in Settings.');
            }
          }
        });
      }

      // 10. Live Quick Test Alarm
      const testBtn = document.getElementById('btn-alarm-quick-test');
      if (testBtn) {
        testBtn.addEventListener('click', () => {
          guruAlarms.ensureAudioReady();
          clearInterval(this.testCountdownTimer);
          let left = 5;
          testBtn.disabled = true;
          testBtn.textContent = `⏳ Ringing in ${left}s...`;
          this.testCountdownTimer = setInterval(() => {
            left--;
            if (left > 0) {
              testBtn.textContent = `⏳ Ringing in ${left}s...`;
            } else {
              clearInterval(this.testCountdownTimer);
              testBtn.disabled = false;
              testBtn.textContent = '⚡ Test Alarm (5 Sec)';
              this.close();
              const sched = this.getTodaySchedule();
              const firstSlot = (sched.schedule && sched.schedule[0]) || {
                subject: 'Mathematics',
                chapter: 'Real Numbers',
                topic: 'Fundamental Theorem of Arithmetic',
                durationMinutes: 90
              };
              const name = (window.GuruStore && window.GuruStore.getState().profile?.name) || 'Topper';
              guruAlarms.triggerAlarm(firstSlot, name, false);
            }
          }, 1000);
        });
      }

      // 11. Test Notification
      const testNotifBtn = document.getElementById('btn-alarm-test-notif');
      if (testNotifBtn) {
        testNotifBtn.addEventListener('click', async () => {
          guruAlarms.ensureAudioReady();
          if (typeof Notification !== 'undefined' && Notification.permission !== 'granted') {
            await guruAlarms.requestNotificationPermission();
          }
          guruAlarms.showSystemNotification({
            type: 'test_notification',
            title: '🔔 GuruStudy Notification Test',
            body: 'Smart study reminders, exact timing and sound synthesis active!',
            highPriority: true
          });
          this.render();
          if (window.showGuruToast) window.showGuruToast('✓ Test notification dispatched!');
        });
      }

      // 12. Notification Permission
      const notifBtn = document.getElementById('btn-alarm-notif-perm');
      if (notifBtn) {
        notifBtn.addEventListener('click', async () => {
          await guruAlarms.requestNotificationPermission();
          this.render();
        });
      }

      // 13. Clear Notification History
      const clearHistBtn = document.getElementById('btn-alarm-clear-history');
      if (clearHistBtn) {
        clearHistBtn.addEventListener('click', () => {
          guruAlarms.clearNotificationHistory();
          const cont = document.getElementById('alarm-history-container');
          if (cont) cont.innerHTML = '<div style="font-size: 0.72rem; color: #64748B; text-align: center; padding: 6px;">Notification history cleared.</div>';
        });
      }
    }
  };

  if (typeof window !== 'undefined') {
    window.GuruAlarmCenter = AlarmCenterUI;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AlarmCenterUI };
  }
})();
