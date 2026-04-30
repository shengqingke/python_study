/**
 * app.js - 应用入口 & 页面路由
 */
var PyQuiz = window.PyQuiz || {};

PyQuiz.app = (function() {
  var lastResult = null;

  function showPage(id) {
    var pages = document.querySelectorAll('.page');
    for (var i = 0; i < pages.length; i++) {
      pages[i].classList.remove('active');
    }
    document.getElementById('page-' + id).classList.add('active');
    window.scrollTo(0, 0);
  }

  function bindOptionClicks() {
    var opts = document.querySelectorAll('#q-options .option');
    for (var i = 0; i < opts.length; i++) {
      (function(opt) {
        opt.addEventListener('click', function() {
          if (PyQuiz.engine.isAnswered()) return;
          var key = opt.getAttribute('data-key');
          submitAnswer(key);
        });
      })(opts[i]);
    }
  }

  function submitAnswer(key) {
    var result = PyQuiz.engine.submitAnswer(key);
    if (!result) return;

    // Mark options
    var opts = document.querySelectorAll('#q-options .option');
    for (var i = 0; i < opts.length; i++) {
      var optKey = opts[i].getAttribute('data-key');
      opts[i].classList.add('disabled');
      if (optKey === result.correctAnswer) {
        opts[i].classList.add('correct');
      } else if (optKey === key && !result.correct) {
        opts[i].classList.add('wrong');
      }
    }

    // Show feedback
    document.getElementById('q-feedback').innerHTML = PyQuiz.renderer.renderFeedback(result);

    // Show XP popup if correct
    if (result.correct && result.xpGained > 0) {
      showXPPopup(result.xpGained);
    }

    // Toggle buttons
    document.getElementById('btn-hint').style.display = 'none';
    var btnNext = document.getElementById('btn-next');
    btnNext.style.display = 'inline-flex';
    // Change text if last question
    var prog = PyQuiz.engine.getProgress();
    if (prog.current >= prog.total) {
      btnNext.textContent = '查看结果 🎯';
    }
  }

  function showXPPopup(xp) {
    var popup = document.createElement('div');
    popup.className = 'toast-xp';
    popup.textContent = '+' + xp + ' XP ✨';
    popup.style.left = (Math.random() * 60 + 20) + '%';
    popup.style.top = '40%';
    document.body.appendChild(popup);
    setTimeout(function() { popup.remove(); }, 1500);
  }

  function renderQuizScreen() {
    var q = PyQuiz.engine.getCurrentQuestion();
    if (!q) return;
    var prog = PyQuiz.engine.getProgress();
    var chInfo = PyQuiz.engine.getChapterInfo();

    document.getElementById('quiz-chapter').textContent = chInfo.icon + ' ' + chInfo.title;
    document.getElementById('quiz-progress').textContent = prog.current + ' / ' + prog.total;
    document.getElementById('quiz-bar-fill').style.width = prog.percent + '%';
    document.getElementById('q-card').innerHTML = PyQuiz.renderer.renderQuestion(q, prog);

    bindOptionClicks();
  }

  return {
    init: function() {
      // Check if returning user
      var s = PyQuiz.store.get();
      if (s.user.nickname) {
        document.getElementById('home-nickname').value = s.user.nickname;
      }
      PyQuiz.store.updateStreak();
    },

    goHome: function() {
      showPage('home');
    },

    goMap: function() {
      var nickname = document.getElementById('home-nickname').value.trim();
      if (nickname) {
        PyQuiz.store.setNickname(nickname);
      }
      // Render map
      document.getElementById('chapter-path').innerHTML = PyQuiz.renderer.renderChapterMap();
      PyQuiz.renderer.renderMapHeader();
      showPage('map');
    },

    startChapter: function(chapterId) {
      if (!PyQuiz.engine.startChapter(chapterId)) {
        alert('该章节暂无题目，敬请期待！');
        return;
      }
      renderQuizScreen();
      showPage('quiz');
    },

    showHint: function() {
      var q = PyQuiz.engine.getCurrentQuestion();
      if (!q || !q.hint) return;
      var existing = document.querySelector('.hint-box');
      if (existing) return;
      var hint = document.createElement('div');
      hint.className = 'hint-box';
      hint.textContent = '💡 ' + q.hint;
      document.getElementById('q-options').before(hint);
      document.getElementById('btn-hint').style.display = 'none';
    },

    nextQuestion: function() {
      var hasMore = PyQuiz.engine.nextQuestion();
      if (hasMore) {
        renderQuizScreen();
      } else {
        // Show result
        lastResult = PyQuiz.engine.getResults();
        document.getElementById('result-content').innerHTML = PyQuiz.renderer.renderResult(lastResult);
        showPage('result');
      }
    },

    showReview: function() {
      if (!lastResult || !lastResult.wrongList || lastResult.wrongList.length === 0) return;
      document.getElementById('review-count').textContent = lastResult.wrongList.length;
      document.getElementById('review-list').innerHTML = PyQuiz.renderer.renderReview(lastResult.wrongList);
      showPage('review');
    },

    showKnowledge: function() {
      if (!lastResult) return;
      document.getElementById('knowledge-list').innerHTML = PyQuiz.renderer.renderKnowledge(lastResult.chapterId);
      showPage('knowledge');
    },

    backToResult: function() {
      showPage('result');
    }
  };
})();

// Init on DOM ready
document.addEventListener('DOMContentLoaded', function() {
  PyQuiz.app.init();
});
