/**
 * GuruStudy - Persistent Work Completion & Chapter Mastery Engine (`completion-manager.js`)
 * URL: https://gurustudy.webguruji.online/app/
 *
 * Central persistence layer for Web App Android Parity:
 * - Today's per-slot completion state (survives refresh & syncs with GuruStore/GuruDB)
 * - 88-Day Blueprint per-day completion state
 * - 4-Step NCERT Chapter Mastery (NCERT Reading, Exercises, Board PYQs, Revision)
 * - Chapter Bookmarks, Personal Notes & "Continue Reading" tracker
 *
 * Author: HarshGuruJi (contact@webguruji.online)
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'gurustudy_completion_v1';

  function getDefaultData() {
    return {
      version: 1,
      completedSlotsByDate: {}, // { 'YYYY-MM-DD': { '0': true, '1': true } }
      missedSlotsByDate: {},    // { 'YYYY-MM-DD': { '0': true } }
      rescheduledSlots: [],     // [ { originalDate, slotIndex, targetBufferDay, rescheduledAt } ]
      completedDays: {},        // { '1': true, '2': true, ... }
      chapterMastery: {},       // { [chapterId]: { ncertRead, exercisesDone, pyqDone, revisionDone, bookmarked, notes } }
      lastRead: null            // { subject, chapterId, chapterTitle, updatedAt }
    };
  }

  class CompletionManager {
    constructor() {
      this.data = this.load();
      this.listeners = new Set();
    }

    load() {
      try {
        if (typeof localStorage !== 'undefined') {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            return {
              ...getDefaultData(),
              ...parsed,
              completedSlotsByDate: parsed.completedSlotsByDate || {},
              missedSlotsByDate: parsed.missedSlotsByDate || {},
              rescheduledSlots: parsed.rescheduledSlots || [],
              completedDays: parsed.completedDays || {},
              chapterMastery: parsed.chapterMastery || {}
            };
          }
        }
      } catch (e) {
        console.warn('[CompletionManager] Failed to load state:', e);
      }
      return getDefaultData();
    }

    save() {
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
        }
        // Mirror syllabusProgress into GuruStore if available
        if (typeof window !== 'undefined' && window.GuruStore && typeof window.GuruStore.setState === 'function') {
          window.GuruStore.setState({
            syllabusProgress: this.data.chapterMastery
          });
        }
      } catch (e) {
        console.error('[CompletionManager] Failed to persist state:', e);
      }
      this.emit();
    }

    subscribe(fn) {
      if (typeof fn === 'function') this.listeners.add(fn);
      return () => this.listeners.delete(fn);
    }

    emit() {
      this.listeners.forEach((fn) => {
        try { fn(this.data); } catch (_) {}
      });
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('gurustudy:completion-updated', { detail: this.data }));
      }
    }

    /* =========================================================================
       1. SLOT COMPLETION (Today / Selected Date)
       ========================================================================= */
    isSlotDone(dateStr, slotIndex) {
      const dayMap = this.data.completedSlotsByDate[dateStr];
      return Boolean(dayMap && dayMap[String(slotIndex)]);
    }

    getCompletedSlotsCount(dateStr) {
      const dayMap = this.data.completedSlotsByDate[dateStr];
      if (!dayMap) return 0;
      return Object.values(dayMap).filter(Boolean).length;
    }

    toggleSlotDone(dateStr, slotIndex, forceState) {
      if (!dateStr) return false;
      if (!this.data.completedSlotsByDate[dateStr]) {
        this.data.completedSlotsByDate[dateStr] = {};
      }
      const key = String(slotIndex);
      const nextState = typeof forceState === 'boolean' ? forceState : !this.data.completedSlotsByDate[dateStr][key];
      this.data.completedSlotsByDate[dateStr][key] = nextState;
      if (nextState && this.data.missedSlotsByDate && this.data.missedSlotsByDate[dateStr]) {
        delete this.data.missedSlotsByDate[dateStr][key];
      }
      this.save();
      return nextState;
    }

    /* =========================================================================
       1B. MISSED SESSION HANDLING & BUFFER RESCHEDULING (PROMPT 5)
       ========================================================================= */
    isSlotMissed(dateStr, slotIndex) {
      const dayMap = this.data.missedSlotsByDate;
      return Boolean(dayMap && dayMap[dateStr] && dayMap[dateStr][String(slotIndex)]);
    }

    markSlotMissed(dateStr, slotIndex, missedState = true) {
      if (!dateStr) return false;
      if (!this.data.missedSlotsByDate) this.data.missedSlotsByDate = {};
      if (!this.data.missedSlotsByDate[dateStr]) this.data.missedSlotsByDate[dateStr] = {};
      const key = String(slotIndex);
      this.data.missedSlotsByDate[dateStr][key] = Boolean(missedState);
      if (missedState && this.data.completedSlotsByDate && this.data.completedSlotsByDate[dateStr]) {
        delete this.data.completedSlotsByDate[dateStr][key];
      }
      this.save();
      return Boolean(missedState);
    }

    toggleSlotMissed(dateStr, slotIndex) {
      const cur = this.isSlotMissed(dateStr, slotIndex);
      return this.markSlotMissed(dateStr, slotIndex, !cur);
    }

    getSlotStatus(dateStr, slotIndex, slotEndTime = null) {
      if (this.isSlotDone(dateStr, slotIndex)) return 'Completed';
      if (this.isSlotMissed(dateStr, slotIndex)) return 'Missed';
      if (dateStr && slotEndTime) {
        try {
          const todayStr = new Date().toISOString().split('T')[0];
          if (dateStr < todayStr) return 'Missed';
          if (dateStr === todayStr) {
            const now = new Date();
            const currentMins = now.getHours() * 60 + now.getMinutes();
            let endMins = null;
            if (typeof slotEndTime === 'string') {
              const m = slotEndTime.trim().match(/^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/i);
              if (m) {
                let h = parseInt(m[1], 10);
                const min = parseInt(m[2], 10);
                if (m[3] && m[3].toUpperCase() === 'PM' && h < 12) h += 12;
                if (m[3] && m[3].toUpperCase() === 'AM' && h === 12) h = 0;
                endMins = h * 60 + min;
              }
            }
            if (endMins !== null && currentMins > endMins + 30) {
              return 'Missed';
            }
          }
        } catch (_) {}
      }
      return 'Pending';
    }

    getMissedSlots() {
      const list = [];
      const missedMap = this.data.missedSlotsByDate || {};
      Object.keys(missedMap).forEach((d) => {
        Object.keys(missedMap[d]).forEach((sIdx) => {
          if (missedMap[d][sIdx]) {
            list.push({ date: d, slotIndex: parseInt(sIdx, 10) });
          }
        });
      });
      return list;
    }

    rescheduleMissedSlot(dateStr, slotIndex, targetBufferDay = 'Nearest Buffer Day') {
      if (!this.data.rescheduledSlots) this.data.rescheduledSlots = [];
      this.data.rescheduledSlots.push({
        originalDate: dateStr,
        slotIndex,
        targetBufferDay,
        rescheduledAt: new Date().toISOString()
      });
      if (this.data.missedSlotsByDate && this.data.missedSlotsByDate[dateStr]) {
        delete this.data.missedSlotsByDate[dateStr][String(slotIndex)];
      }
      this.save();
      return true;
    }

    getRescheduledSlots() {
      return this.data.rescheduledSlots || [];
    }

    /* =========================================================================
       2. 88-DAY PLAN COMPLETION (Days 1–88)
       ========================================================================= */
    isDayDone(dayNumber) {
      return Boolean(this.data.completedDays[String(dayNumber)]);
    }

    toggleDayDone(dayNumber, forceState) {
      const key = String(dayNumber);
      const nextState = typeof forceState === 'boolean' ? forceState : !this.data.completedDays[key];
      if (nextState) {
        this.data.completedDays[key] = true;
      } else {
        delete this.data.completedDays[key];
      }
      this.save();
      return nextState;
    }

    getCompletedDaysCount() {
      return Object.keys(this.data.completedDays).filter((k) => this.data.completedDays[k]).length;
    }

    /* =========================================================================
       3. CHAPTER 4-STEP MASTERY, BOOKMARKS & NOTES
       ========================================================================= */
    getChapterMastery(chapterId) {
      const existing = this.data.chapterMastery[chapterId] || {};
      return {
        ncertRead: Boolean(existing.ncertRead),
        exercisesDone: Boolean(existing.exercisesDone),
        pyqDone: Boolean(existing.pyqDone),
        revisionDone: Boolean(existing.revisionDone),
        bookmarked: Boolean(existing.bookmarked),
        notes: existing.notes || ''
      };
    }

    toggleChapterStep(chapterId, stepKey, forceState) {
      const validKeys = ['ncertRead', 'exercisesDone', 'pyqDone', 'revisionDone'];
      if (!validKeys.includes(stepKey)) return false;
      const cur = this.getChapterMastery(chapterId);
      cur[stepKey] = typeof forceState === 'boolean' ? forceState : !cur[stepKey];
      this.data.chapterMastery[chapterId] = cur;
      this.save();
      return cur[stepKey];
    }

    toggleChapterComplete(chapterId, forceComplete) {
      const cur = this.getChapterMastery(chapterId);
      const isCurrentlyDone = this.getChapterProgressPct(chapterId) === 100;
      const target = typeof forceComplete === 'boolean' ? forceComplete : !isCurrentlyDone;
      cur.ncertRead = target;
      cur.exercisesDone = target;
      cur.pyqDone = target;
      cur.revisionDone = target;
      this.data.chapterMastery[chapterId] = cur;
      this.save();
      return target;
    }

    toggleBookmark(chapterId) {
      const cur = this.getChapterMastery(chapterId);
      cur.bookmarked = !cur.bookmarked;
      this.data.chapterMastery[chapterId] = cur;
      this.save();
      return cur.bookmarked;
    }

    saveChapterNotes(chapterId, text) {
      const cur = this.getChapterMastery(chapterId);
      cur.notes = String(text || '');
      this.data.chapterMastery[chapterId] = cur;
      this.save();
    }

    getChapterProgressPct(chapterId) {
      const m = this.getChapterMastery(chapterId);
      const count = [m.ncertRead, m.exercisesDone, m.pyqDone, m.revisionDone].filter(Boolean).length;
      return count * 25;
    }

    getChapterStatus(chapterId) {
      const pct = this.getChapterProgressPct(chapterId);
      if (pct >= 100) return 'Completed';
      if (pct > 0) return 'In Progress';
      return 'Not Started';
    }

    getOverallSyllabusStats(allChaptersList) {
      const list = Array.isArray(allChaptersList)
        ? allChaptersList
        : (typeof GURU_SYLLABUS !== 'undefined' && typeof GURU_SYLLABUS.getAllChapters === 'function'
            ? GURU_SYLLABUS.getAllChapters()
            : []);
      const total = list.length || 0;
      let completed = 0;
      let inProgress = 0;
      let notesCompleted = 0;
      let pctSum = 0;

      for (const ch of list) {
        const mastery = this.getChapterMastery(ch.id);
        const pct = this.getChapterProgressPct(ch.id);
        pctSum += pct;
        if (pct >= 100) completed++;
        else if (pct > 0) inProgress++;
        if (mastery.notes || mastery.revisionDone || mastery.ncertRead) notesCompleted++;
      }

      const rawPct = total > 0 ? Math.round(pctSum / total) : 0;
      // Critical Rule: Do not mark 100% until every applicable topic has been verified
      const overallPct = (completed === total && total > 0) ? 100 : Math.min(rawPct, 99);

      return {
        totalCount: total,
        completedCount: completed,
        pendingCount: Math.max(0, total - completed),
        inProgressCount: inProgress,
        notesCompletedCount: notesCompleted,
        overallPct
      };
    }

    /* =========================================================================
       4. CONTINUE READING TRACKER
       ========================================================================= */
    setLastRead(subject, chapterId, chapterTitle) {
      this.data.lastRead = {
        subject: subject || 'Mathematics',
        chapterId: chapterId || '',
        chapterTitle: chapterTitle || '',
        updatedAt: new Date().toISOString()
      };
      this.save();
    }

    getLastRead() {
      return this.data.lastRead;
    }
  }

  const instance = new CompletionManager();
  if (typeof window !== 'undefined') {
    window.GuruCompletion = instance;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CompletionManager, GuruCompletion: instance };
  }
})();
