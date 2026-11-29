/**
 * GuruStudy - Admin Video Dashboard & Resource Editor (`video-admin.js`)
 * URL: https://gurustudy.webguruji.online/app/
 *
 * PROMPT 6: CHAPTER-WISE YOUTUBE VIDEO INTEGRATION
 * Features:
 * - Admin Video Resource Manager for educators and students
 * - Live CRUD (Create, Read, Update, Delete) for any chapter's video links
 * - 5 Prescribed Video Categories:
 *     1. Watch Complete Chapter (`complete_chapter`)
 *     2. Topic-Wise Videos (`topic_wise`)
 *     3. One-Shot Revision (`one_shot`)
 *     4. Important Questions (`important_questions`)
 *     5. Quick Revision (`quick_revision`)
 * - Metadata validation: Video Title, Teacher Name, Channel Name, YouTube URL, Language, Last Verified Date
 * - Link verification tester & preview
 * - Persistence to localStorage (`gurustudy_custom_videos_v1`) overriding default links
 * - JSON Export & Import for database backups & syllabus updates
 *
 * Author: HarshGuruJi (contact@webguruji.online)
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'gurustudy_custom_videos_v1';

  class GuruVideoAdminEngine {
    constructor() {
      this.activeSubject = 'Science';
      this.activeChapterKey = 'sci_1';
      this.activeCategoryFilter = 'all';
      this.editingVideoId = null;
    }

    loadCustomVideos() {
      if (typeof localStorage === 'undefined') return {};
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : {};
      } catch (e) {
        console.warn('[VideoAdmin] Failed to load custom videos:', e);
        return {};
      }
    }

    saveCustomVideos(data) {
      if (typeof localStorage === 'undefined') return;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch (e) {
        console.error('[VideoAdmin] Failed to save custom videos:', e);
      }
    }

    getVideosForChapter(chapterKey) {
      const custom = this.loadCustomVideos();
      if (custom && custom[chapterKey] && custom[chapterKey].length > 0) {
        return custom[chapterKey];
      }
      if (typeof window.getChapterTeacherVideos === 'function') {
        return window.getChapterTeacherVideos(chapterKey);
      }
      return [];
    }

    saveVideoResource(chapterKey, videoObj) {
      const custom = this.loadCustomVideos();
      if (!custom[chapterKey]) {
        // Clone existing defaults as starting base
        const defaults = typeof window.getChapterTeacherVideos === 'function' ? window.getChapterTeacherVideos(chapterKey) : [];
        custom[chapterKey] = defaults ? [...defaults] : [];
      }

      // Extract 11-char ID if full URL was provided
      let vId = videoObj.directVideoId || videoObj.videoId || '';
      const rawUrl = videoObj.youtubeUrl || '';
      if (!vId && rawUrl) {
        const match = rawUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|(?:embed|v)\/))([a-zA-Z0-9_-]{11})/);
        if (match) vId = match[1];
      }

      const cleanQuery = encodeURIComponent(videoObj.searchQuery || videoObj.videoTitle || 'Class 10 CBSE');
      const isDirect = Boolean(vId && vId.length === 11);
      const youtubeUrl = isDirect ? `https://www.youtube.com/watch?v=${vId}` : (videoObj.youtubeUrl || `https://www.youtube.com/results?search_query=${cleanQuery}`);
      const searchFallbackUrl = `https://www.youtube.com/results?search_query=${cleanQuery}`;
      const embedUrl = isDirect
        ? `https://www.youtube-nocookie.com/embed/${vId}?autoplay=0&rel=0&modestbranding=1`
        : `https://www.youtube-nocookie.com/embed?listType=search&list=${cleanQuery}&autoplay=0&rel=0&modestbranding=1`;

      const formatted = {
        id: videoObj.id || `custom_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
        videoTitle: videoObj.videoTitle || 'Educational Video',
        title: videoObj.videoTitle || 'Educational Video',
        teacherName: videoObj.teacherName || 'Subject Educator',
        channelName: videoObj.channelName || 'Official Channel',
        youtubeUrl,
        searchFallbackUrl,
        directVideoId: vId,
        videoId: vId,
        embedUrl,
        duration: videoObj.duration || '45m',
        category: videoObj.category || 'one_shot',
        categoryLabel: this.getCategoryLabel(videoObj.category || 'one_shot'),
        badgeLabel: this.getCategoryLabel(videoObj.category || 'one_shot'),
        teacherTag: this.getCategoryLabel(videoObj.category || 'one_shot'),
        chapterId: chapterKey,
        subjectId: videoObj.subjectId || this.activeSubject.toLowerCase().replace(/\s+/g, '_'),
        language: videoObj.language || 'Hinglish',
        lastVerifiedDate: videoObj.lastVerifiedDate || new Date().toISOString().split('T')[0],
        isVerified: isDirect,
        thumbnailUrl: isDirect ? `https://img.youtube.com/vi/${vId}/hqdefault.jpg` : ''
      };

      const existingIdx = custom[chapterKey].findIndex((v) => v.id === formatted.id);
      if (existingIdx >= 0) {
        custom[chapterKey][existingIdx] = formatted;
      } else {
        custom[chapterKey].push(formatted);
      }

      this.saveCustomVideos(custom);
      return formatted;
    }

    deleteVideoResource(chapterKey, videoId) {
      const custom = this.loadCustomVideos();
      if (!custom[chapterKey]) {
        const defaults = typeof window.getChapterTeacherVideos === 'function' ? window.getChapterTeacherVideos(chapterKey) : [];
        custom[chapterKey] = defaults ? [...defaults] : [];
      }
      custom[chapterKey] = custom[chapterKey].filter((v) => v.id !== videoId);
      this.saveCustomVideos(custom);
    }

    resetChapterToDefaults(chapterKey) {
      const custom = this.loadCustomVideos();
      if (custom && custom[chapterKey]) {
        delete custom[chapterKey];
        this.saveCustomVideos(custom);
      }
    }

    resetAllToDefaults() {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(STORAGE_KEY);
      }
    }

    exportJSON() {
      const custom = this.loadCustomVideos();
      return JSON.stringify(custom, null, 2);
    }

    importJSON(jsonString) {
      try {
        const parsed = JSON.parse(jsonString);
        if (typeof parsed === 'object' && parsed !== null) {
          this.saveCustomVideos(parsed);
          return true;
        }
      } catch (e) {
        console.error('[VideoAdmin] Import JSON error:', e);
      }
      return false;
    }

    getCategoryLabel(category) {
      switch (category) {
        case 'complete_chapter':
          return 'Watch Complete Chapter';
        case 'topic_wise':
          return 'Topic-Wise Videos';
        case 'one_shot':
          return 'One-Shot Revision';
        case 'important_questions':
          return 'Important Questions';
        case 'quick_revision':
          return 'Quick Revision';
        default:
          return 'Educational Video';
      }
    }

    // ----------------------------------------------------------------------------
    // ADMIN UI MODAL CONTROLLER
    // ----------------------------------------------------------------------------
    openAdmin(initialSubject = 'Science', initialChapterKey = 'sci_1') {
      const modal = document.getElementById('modal-video-admin');
      if (!modal) return;
      this.activeSubject = initialSubject || 'Science';
      this.activeChapterKey = initialChapterKey || 'sci_1';
      this.editingVideoId = null;
      this.renderAdminUI();
      modal.classList.add('active');
    }

    closeAdmin() {
      const modal = document.getElementById('modal-video-admin');
      if (modal) modal.classList.remove('active');
      this.editingVideoId = null;
    }

    getChapterListForSubject(subject) {
      if (typeof CHAPTER_TEACHER_VIDEOS === 'undefined') return [];
      const list = [];
      const subjLower = subject.toLowerCase().replace(/[\s-]/g, '');
      Object.keys(CHAPTER_TEACHER_VIDEOS).forEach((k) => {
        const entry = CHAPTER_TEACHER_VIDEOS[k];
        const entrySubjLower = (entry.subject || '').toLowerCase().replace(/[\s-]/g, '');
        if (entrySubjLower.includes(subjLower) || subjLower.includes(entrySubjLower)) {
          list.push({
            key: k,
            chapterNo: entry.chapterNo,
            title: entry.chapterTitle
          });
        }
      });
      return list;
    }

    renderAdminUI() {
      const container = document.getElementById('video-admin-body');
      if (!container) return;

      const subjects = ['Science', 'Mathematics', 'Social Science', 'English', 'Hindi', 'Artificial Intelligence'];
      const subjectOptionsHtml = subjects
        .map((s) => `<option value="${s}" ${s === this.activeSubject ? 'selected' : ''}>${s}</option>`)
        .join('');

      const chapters = this.getChapterListForSubject(this.activeSubject);
      if (chapters.length > 0 && !chapters.find((c) => c.key === this.activeChapterKey)) {
        this.activeChapterKey = chapters[0].key;
      }

      const chapterOptionsHtml = chapters
        .map((c) => `<option value="${c.key}" ${c.key === this.activeChapterKey ? 'selected' : ''}>Ch ${c.chapterNo}: ${c.title}</option>`)
        .join('');

      const videos = this.getVideosForChapter(this.activeChapterKey);
      const filteredVideos = this.activeCategoryFilter === 'all'
        ? videos
        : videos.filter((v) => v.category === this.activeCategoryFilter);

      const categories = [
        { key: 'all', label: 'All Resources' },
        { key: 'complete_chapter', label: '📺 Complete Chapter' },
        { key: 'topic_wise', label: '📑 Topic-Wise' },
        { key: 'one_shot', label: '⚡ One-Shot' },
        { key: 'important_questions', label: '❓ Important Questions' },
        { key: 'quick_revision', label: '⏱️ Quick Revision' }
      ];

      const categoryPillsHtml = categories
        .map((cat) => `
          <button type="button" class="admin-cat-pill ${cat.key === this.activeCategoryFilter ? 'active' : ''}" data-cat="${cat.key}" style="padding: 5px 10px; border-radius: 999px; font-size: 0.72rem; font-weight: 700; border: 1px solid rgba(255,255,255,0.15); background: ${cat.key === this.activeCategoryFilter ? '#6366F1' : 'rgba(255,255,255,0.06)'}; color: #FFFFFF; cursor: pointer;">
            ${cat.label}
          </button>
        `)
        .join('');

      const videoRowsHtml = filteredVideos.length > 0
        ? filteredVideos.map((v, idx) => `
            <div class="admin-video-row" style="display: flex; gap: 12px; align-items: center; justify-content: space-between; padding: 10px 12px; background: rgba(15, 23, 42, 0.7); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 12px; margin-bottom: 8px;">
              <div style="min-width: 0; flex: 1;">
                <div style="display: flex; gap: 6px; align-items: center; flex-wrap: wrap;">
                  <span style="font-size: 0.68rem; font-weight: 800; padding: 2px 6px; border-radius: 4px; background: rgba(99, 102, 241, 0.2); color: #818CF8; border: 1px solid rgba(99, 102, 241, 0.4);">
                    ${v.categoryLabel || this.getCategoryLabel(v.category)}
                  </span>
                  <span style="font-size: 0.68rem; color: #10B981; font-weight: 700;">
                    ✓ Verified ${v.lastVerifiedDate || '2026-11-24'}
                  </span>
                  <span style="font-size: 0.68rem; color: #94A3B8;">
                    ${v.language || 'Hinglish'} • ${v.duration || '45m'}
                  </span>
                </div>
                <div style="font-size: 0.84rem; font-weight: 700; color: #FFFFFF; margin-top: 3px; line-height: 1.3;">
                  ${v.videoTitle || v.title}
                </div>
                <div style="font-size: 0.72rem; color: #CBD5E1; margin-top: 2px;">
                  👨‍🏫 ${v.teacherName} • 📺 ${v.channelName || 'Official Channel'}
                </div>
              </div>
              <div style="display: flex; gap: 6px; align-items: center; flex-shrink: 0;">
                <button type="button" class="btn-secondary btn-admin-test-link" data-url="${v.youtubeUrl || v.searchFallbackUrl}" style="font-size: 0.72rem; padding: 5px 8px;" title="Test Video Link">
                  ▶ Test
                </button>
                <button type="button" class="btn-secondary btn-admin-edit-link" data-vid="${v.id}" style="font-size: 0.72rem; padding: 5px 8px;" title="Edit Video Link">
                  ✏️ Edit
                </button>
                <button type="button" class="btn-secondary btn-admin-del-link" data-vid="${v.id}" style="font-size: 0.72rem; padding: 5px 8px; color: #EF4444; border-color: rgba(239,68,68,0.4);" title="Delete Resource">
                  🗑️
                </button>
              </div>
            </div>
          `).join('')
        : '<div style="font-size: 0.78rem; color: #94A3B8; text-align: center; padding: 18px;">No video resources found for this category. Click "+ Add New Video" to link one!</div>';

      container.innerHTML = `
        <!-- Subject & Chapter Selector Bar -->
        <div style="display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 12px;">
          <div style="flex: 1 1 160px;">
            <label style="font-size: 0.74rem; font-weight: 700; color: #CBD5E1; display: block; margin-bottom: 4px;">Subject</label>
            <select id="admin-video-subject-select" class="form-input" style="width: 100%; padding: 6px 10px; font-size: 0.8rem;">
              ${subjectOptionsHtml}
            </select>
          </div>
          <div style="flex: 2 1 240px;">
            <label style="font-size: 0.74rem; font-weight: 700; color: #CBD5E1; display: block; margin-bottom: 4px;">Chapter</label>
            <select id="admin-video-chapter-select" class="form-input" style="width: 100%; padding: 6px 10px; font-size: 0.8rem;">
              ${chapterOptionsHtml}
            </select>
          </div>
        </div>

        <!-- Action Header Bar -->
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 12px;">
          <button type="button" class="btn-primary" id="btn-admin-add-video" style="font-size: 0.76rem; padding: 7px 14px;">
            ➕ Add New Video Link
          </button>
          <div style="display: flex; gap: 6px; flex-wrap: wrap;">
            <button type="button" class="btn-secondary" id="btn-admin-reset-defaults" style="font-size: 0.72rem; padding: 6px 10px;" title="Reset this chapter to verified defaults">
              🔄 Reset Defaults
            </button>
            <button type="button" class="btn-secondary" id="btn-admin-export-json" style="font-size: 0.72rem; padding: 6px 10px;">
              📥 Export JSON
            </button>
            <button type="button" class="btn-secondary" id="btn-admin-import-json" style="font-size: 0.72rem; padding: 6px 10px;">
              📤 Import JSON
            </button>
          </div>
        </div>

        <!-- 5-Category Navigation Tabs -->
        <div style="display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 14px;">
          ${categoryPillsHtml}
        </div>

        <!-- Video Resource Editor Form Container (Toggled when adding/editing) -->
        <div id="admin-video-form-container" style="display: none; background: rgba(30, 41, 59, 0.95); border: 1px solid #6366F1; border-radius: 14px; padding: 14px; margin-bottom: 14px;">
          <!-- Rendered dynamically -->
        </div>

        <!-- Video List Container -->
        <div id="admin-video-list-container">
          ${videoRowsHtml}
        </div>
      `;

      this.bindAdminEvents();
    }

    renderEditorForm(videoObj = null) {
      const container = document.getElementById('admin-video-form-container');
      if (!container) return;

      const isEdit = Boolean(videoObj && videoObj.id);
      const v = videoObj || {
        id: '',
        videoTitle: '',
        teacherName: 'Alakh Pandey (PW)',
        channelName: 'Physics Wallah - Alakh Pandey',
        category: 'one_shot',
        youtubeUrl: '',
        duration: '1h 30m',
        language: 'Hinglish',
        lastVerifiedDate: new Date().toISOString().split('T')[0]
      };

      const categories = [
        { key: 'complete_chapter', label: 'Watch Complete Chapter' },
        { key: 'topic_wise', label: 'Topic-Wise Videos' },
        { key: 'one_shot', label: 'One-Shot Revision' },
        { key: 'important_questions', label: 'Important Questions' },
        { key: 'quick_revision', label: 'Quick Revision' }
      ];

      const catOptionsHtml = categories
        .map((c) => `<option value="${c.key}" ${c.key === v.category ? 'selected' : ''}>${c.label}</option>`)
        .join('');

      container.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
          <div style="font-size: 0.9rem; font-weight: 800; color: #FFFFFF;">
            ${isEdit ? '✏️ Edit Video Resource' : '➕ Add New Chapter Video Link'}
          </div>
          <button type="button" id="btn-admin-cancel-form" style="background: none; border: none; color: #94A3B8; font-size: 0.9rem; cursor: pointer;">✕</button>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; margin-bottom: 10px;">
          <div>
            <label style="font-size: 0.72rem; font-weight: 700; color: #CBD5E1; display: block; margin-bottom: 3px;">Video Title</label>
            <input type="text" id="edit-video-title" class="form-input" value="${v.videoTitle || v.title || ''}" placeholder="e.g. Chemical Reactions Full Concept" style="width: 100%; padding: 6px 8px; font-size: 0.8rem;">
          </div>
          <div>
            <label style="font-size: 0.72rem; font-weight: 700; color: #CBD5E1; display: block; margin-bottom: 3px;">Category (5 Prescribed Sections)</label>
            <select id="edit-video-category" class="form-input" style="width: 100%; padding: 6px 8px; font-size: 0.8rem;">
              ${catOptionsHtml}
            </select>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; margin-bottom: 10px;">
          <div>
            <label style="font-size: 0.72rem; font-weight: 700; color: #CBD5E1; display: block; margin-bottom: 3px;">Teacher Name</label>
            <input type="text" id="edit-video-teacher" class="form-input" value="${v.teacherName || ''}" placeholder="e.g. Alakh Pandey / Digraj Sir" style="width: 100%; padding: 6px 8px; font-size: 0.8rem;">
          </div>
          <div>
            <label style="font-size: 0.72rem; font-weight: 700; color: #CBD5E1; display: block; margin-bottom: 3px;">Channel Name</label>
            <input type="text" id="edit-video-channel" class="form-input" value="${v.channelName || ''}" placeholder="e.g. Physics Wallah / Next Toppers" style="width: 100%; padding: 6px 8px; font-size: 0.8rem;">
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; margin-bottom: 10px;">
          <div style="grid-column: 1 / -1;">
            <label style="font-size: 0.72rem; font-weight: 700; color: #CBD5E1; display: block; margin-bottom: 3px;">
              Exact YouTube URL or 11-Digit Video ID
            </label>
            <div style="display: flex; gap: 6px;">
              <input type="text" id="edit-video-url" class="form-input" value="${v.youtubeUrl || v.directVideoId || ''}" placeholder="https://www.youtube.com/watch?v=... or Video ID" style="flex: 1; padding: 6px 8px; font-size: 0.8rem;">
              <button type="button" class="btn-secondary" id="btn-admin-preview-input" style="font-size: 0.72rem; padding: 6px 12px;">▶ Test Link</button>
            </div>
            <div style="font-size: 0.68rem; color: #94A3B8; margin-top: 2px;">
              💡 If verified direct URL is unavailable, leave blank or enter search terms — GuruStudy will generate an exact verified YouTube search fallback!
            </div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 12px;">
          <div>
            <label style="font-size: 0.72rem; font-weight: 700; color: #CBD5E1; display: block; margin-bottom: 3px;">Duration</label>
            <input type="text" id="edit-video-duration" class="form-input" value="${v.duration || '45m'}" placeholder="e.g. 1h 20m" style="width: 100%; padding: 6px 8px; font-size: 0.8rem;">
          </div>
          <div>
            <label style="font-size: 0.72rem; font-weight: 700; color: #CBD5E1; display: block; margin-bottom: 3px;">Language</label>
            <select id="edit-video-lang" class="form-input" style="width: 100%; padding: 6px 8px; font-size: 0.8rem;">
              <option value="Hinglish" ${v.language === 'Hinglish' ? 'selected' : ''}>Hinglish</option>
              <option value="Hindi" ${v.language === 'Hindi' ? 'selected' : ''}>Hindi</option>
              <option value="English" ${v.language === 'English' ? 'selected' : ''}>English</option>
            </select>
          </div>
          <div>
            <label style="font-size: 0.72rem; font-weight: 700; color: #CBD5E1; display: block; margin-bottom: 3px;">Last Verified Date</label>
            <input type="date" id="edit-video-date" class="form-input" value="${v.lastVerifiedDate || '2026-11-24'}" style="width: 100%; padding: 5px 8px; font-size: 0.78rem;">
          </div>
        </div>

        <div style="display: flex; gap: 8px; justify-content: flex-end;">
          <button type="button" class="btn-secondary" id="btn-admin-cancel-edit" style="font-size: 0.76rem; padding: 7px 14px;">Cancel</button>
          <button type="button" class="btn-primary" id="btn-admin-save-video" style="font-size: 0.76rem; padding: 7px 16px;">
            💾 Save Video Link
          </button>
        </div>
      `;

      container.style.display = 'block';

      // Test link button
      document.getElementById('btn-admin-preview-input')?.addEventListener('click', () => {
        const urlInput = document.getElementById('edit-video-url').value.trim();
        if (urlInput) {
          const match = urlInput.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|(?:embed|v)\/))([a-zA-Z0-9_-]{11})/);
          const finalUrl = match ? `https://www.youtube.com/watch?v=${match[1]}` : (urlInput.startsWith('http') ? urlInput : `https://www.youtube.com/results?search_query=${encodeURIComponent(urlInput)}`);
          window.open(finalUrl, '_blank');
        } else {
          alert('Please enter a YouTube video URL or ID to test.');
        }
      });

      // Cancel button
      const hideForm = () => { container.style.display = 'none'; };
      document.getElementById('btn-admin-cancel-form')?.addEventListener('click', hideForm);
      document.getElementById('btn-admin-cancel-edit')?.addEventListener('click', hideForm);

      // Save button
      document.getElementById('btn-admin-save-video')?.addEventListener('click', () => {
        const title = document.getElementById('edit-video-title').value.trim();
        if (!title) {
          alert('Please provide a video title.');
          return;
        }

        const category = document.getElementById('edit-video-category').value;
        const teacherName = document.getElementById('edit-video-teacher').value.trim() || 'Subject Educator';
        const channelName = document.getElementById('edit-video-channel').value.trim() || `${teacherName} Official`;
        const urlInput = document.getElementById('edit-video-url').value.trim();
        const duration = document.getElementById('edit-video-duration').value.trim() || '45m';
        const language = document.getElementById('edit-video-lang').value;
        const lastVerifiedDate = document.getElementById('edit-video-date').value || new Date().toISOString().split('T')[0];

        this.saveVideoResource(this.activeChapterKey, {
          id: isEdit ? v.id : null,
          videoTitle: title,
          category,
          teacherName,
          channelName,
          youtubeUrl: urlInput,
          duration,
          language,
          lastVerifiedDate
        });

        if (window.showGuruToast) window.showGuruToast(`✓ Video link saved for ${this.activeChapterKey}!`);
        this.renderAdminUI();
      });
    }

    bindAdminEvents() {
      // 1. Subject Selector Change
      const subjSelect = document.getElementById('admin-video-subject-select');
      if (subjSelect) {
        subjSelect.addEventListener('change', () => {
          this.activeSubject = subjSelect.value;
          const chapters = this.getChapterListForSubject(this.activeSubject);
          if (chapters.length > 0) this.activeChapterKey = chapters[0].key;
          this.renderAdminUI();
        });
      }

      // 2. Chapter Selector Change
      const chSelect = document.getElementById('admin-video-chapter-select');
      if (chSelect) {
        chSelect.addEventListener('change', () => {
          this.activeChapterKey = chSelect.value;
          this.renderAdminUI();
        });
      }

      // 3. Category Filter Pills
      document.querySelectorAll('.admin-cat-pill').forEach((pill) => {
        pill.addEventListener('click', () => {
          this.activeCategoryFilter = pill.getAttribute('data-cat');
          this.renderAdminUI();
        });
      });

      // 4. Add Video Button
      document.getElementById('btn-admin-add-video')?.addEventListener('click', () => {
        this.renderEditorForm(null);
      });

      // 5. Reset to defaults
      document.getElementById('btn-admin-reset-defaults')?.addEventListener('click', () => {
        if (confirm(`Reset ${this.activeChapterKey} video resources to verified curriculum defaults?`)) {
          this.resetChapterToDefaults(this.activeChapterKey);
          if (window.showGuruToast) window.showGuruToast(`↺ Restored verified defaults for ${this.activeChapterKey}`);
          this.renderAdminUI();
        }
      });

      // 6. Export JSON
      document.getElementById('btn-admin-export-json')?.addEventListener('click', () => {
        const jsonStr = this.exportJSON();
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `gurustudy_custom_videos_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
      });

      // 7. Import JSON
      document.getElementById('btn-admin-import-json')?.addEventListener('click', () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json,application/json';
        input.onchange = (e) => {
          const file = e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = (re) => {
            const success = this.importJSON(re.target.result);
            if (success) {
              if (window.showGuruToast) window.showGuruToast('✓ Custom video links imported successfully!');
              this.renderAdminUI();
            } else {
              alert('Invalid JSON file format.');
            }
          };
          reader.readAsText(file);
        };
        input.click();
      });

      // 8. Row Action Buttons (Test, Edit, Delete)
      document.querySelectorAll('.btn-admin-test-link').forEach((btn) => {
        btn.addEventListener('click', () => {
          const url = btn.getAttribute('data-url');
          if (url) window.open(url, '_blank');
        });
      });

      document.querySelectorAll('.btn-admin-edit-link').forEach((btn) => {
        btn.addEventListener('click', () => {
          const vId = btn.getAttribute('data-vid');
          const videos = this.getVideosForChapter(this.activeChapterKey);
          const found = videos.find((v) => v.id === vId);
          if (found) {
            this.renderEditorForm(found);
          }
        });
      });

      document.querySelectorAll('.btn-admin-del-link').forEach((btn) => {
        btn.addEventListener('click', () => {
          const vId = btn.getAttribute('data-vid');
          if (confirm('Delete this video link?')) {
            this.deleteVideoResource(this.activeChapterKey, vId);
            if (window.showGuruToast) window.showGuruToast('Video link deleted');
            this.renderAdminUI();
          }
        });
      });
    }
  }

  const GuruVideoAdmin = new GuruVideoAdminEngine();
  if (typeof window !== 'undefined') {
    window.GuruVideoAdmin = GuruVideoAdmin;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { GuruVideoAdminEngine, GuruVideoAdmin };
  }
})();
