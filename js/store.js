/**
 * store.js - LocalStorage 状态管理
 */
var PyQuiz = window.PyQuiz || {};

PyQuiz.store = (function() {
  var STORAGE_KEY = 'pyquiz_state';

  var defaultState = {
    user: { nickname: '', level: 1, totalXP: 0, streak: 0, lastDate: '' },
    progress: {},   // { "1": { bestScore: 85, completed: true }, ... }
    history: [],     // [{ qId, correct, timestamp }]
    achievements: [] // ['first_answer', ...]
  };

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        // merge with defaults for forward compatibility
        return Object.assign({}, defaultState, parsed, {
          user: Object.assign({}, defaultState.user, parsed.user || {}),
        });
      }
    } catch (e) { console.warn('Store load error', e); }
    return JSON.parse(JSON.stringify(defaultState));
  }

  function save(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) { console.warn('Store save error', e); }
  }

  var state = load();

  return {
    get: function() { return state; },

    setNickname: function(name) {
      state.user.nickname = name;
      save(state);
    },

    addXP: function(xp) {
      state.user.totalXP += xp;
      // Level up: every 100 XP
      state.user.level = Math.floor(state.user.totalXP / 100) + 1;
      save(state);
      return state.user;
    },

    updateStreak: function() {
      var today = new Date().toISOString().slice(0, 10);
      if (state.user.lastDate === today) return; // already counted today
      var yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      state.user.streak = (state.user.lastDate === yesterday) ? state.user.streak + 1 : 1;
      state.user.lastDate = today;
      save(state);
    },

    saveChapterResult: function(chapterId, score) {
      var key = String(chapterId);
      var prev = state.progress[key] || { bestScore: 0, completed: false };
      state.progress[key] = {
        bestScore: Math.max(prev.bestScore, score),
        completed: true
      };
      save(state);
    },

    getChapterBest: function(chapterId) {
      var p = state.progress[String(chapterId)];
      return p ? p.bestScore : 0;
    },

    isChapterCompleted: function(chapterId) {
      var p = state.progress[String(chapterId)];
      return p ? p.completed : false;
    },

    addHistory: function(qId, correct) {
      state.history.push({ qId: qId, correct: correct, ts: Date.now() });
      if (state.history.length > 500) state.history = state.history.slice(-300);
      save(state);
    },

    unlockAchievement: function(id) {
      if (state.achievements.indexOf(id) === -1) {
        state.achievements.push(id);
        save(state);
        return true; // newly unlocked
      }
      return false;
    },

    hasAchievement: function(id) {
      return state.achievements.indexOf(id) !== -1;
    },

    reset: function() {
      state = JSON.parse(JSON.stringify(defaultState));
      save(state);
    },

    getLevelTitle: function() {
      var lv = state.user.level;
      for (var i = 0; i < PyQuiz.levelTitles.length; i++) {
        var t = PyQuiz.levelTitles[i];
        if (lv >= t.min && lv <= t.max) return t.title;
      }
      return '🐍 蛇王传说';
    },

    getXPForNextLevel: function() {
      return state.user.level * 100;
    },

    getCurrentLevelXP: function() {
      return state.user.totalXP % 100;
    }
  };
})();
