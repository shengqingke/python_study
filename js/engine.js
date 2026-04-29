/**
 * engine.js - 考试引擎核心逻辑
 */
var PyQuiz = window.PyQuiz || {};

PyQuiz.engine = (function() {
  var currentChapter = null;
  var currentQuestions = [];
  var currentIndex = 0;
  var answered = false;
  var results = [];  // [{ question, userAnswer, correct }]
  var startTime = 0;
  var correctStreak = 0;

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  return {
    startChapter: function(chapterId) {
      currentChapter = chapterId;
      var qs = PyQuiz.questions[chapterId];
      if (!qs || qs.length === 0) return false;
      currentQuestions = shuffle(qs);
      currentIndex = 0;
      answered = false;
      results = [];
      startTime = Date.now();
      correctStreak = 0;
      PyQuiz.store.updateStreak();
      return true;
    },

    getCurrentQuestion: function() {
      if (currentIndex >= currentQuestions.length) return null;
      return currentQuestions[currentIndex];
    },

    getProgress: function() {
      return {
        current: currentIndex + 1,
        total: currentQuestions.length,
        percent: Math.round(((currentIndex + 1) / currentQuestions.length) * 100)
      };
    },

    isAnswered: function() { return answered; },

    submitAnswer: function(userAnswer) {
      if (answered) return null;
      answered = true;
      var q = currentQuestions[currentIndex];
      var correct = (userAnswer === q.answer);

      results.push({ question: q, userAnswer: userAnswer, correct: correct });
      PyQuiz.store.addHistory(q.id, correct);

      var xpGained = 0;
      if (correct) {
        xpGained = q.xp || 10;
        correctStreak++;
        PyQuiz.store.addXP(xpGained);
        // Check streak achievements
        if (correctStreak >= 3) PyQuiz.store.unlockAchievement('streak_3');
        if (correctStreak >= 7) PyQuiz.store.unlockAchievement('streak_7');
      } else {
        correctStreak = 0;
      }

      // First answer achievement
      if (!PyQuiz.store.hasAchievement('first_answer')) {
        PyQuiz.store.unlockAchievement('first_answer');
      }

      var encourageList = correct ? PyQuiz.encourageCorrect : PyQuiz.encourageWrong;
      var encourage = encourageList[Math.floor(Math.random() * encourageList.length)];

      return {
        correct: correct,
        correctAnswer: q.answer,
        explanation: q.explain,
        encourage: encourage,
        xpGained: xpGained
      };
    },

    nextQuestion: function() {
      currentIndex++;
      answered = false;
      return currentIndex < currentQuestions.length;
    },

    isFinished: function() {
      return currentIndex >= currentQuestions.length;
    },

    getResults: function() {
      var correctCount = 0;
      var wrongList = [];
      var totalXP = 0;
      for (var i = 0; i < results.length; i++) {
        if (results[i].correct) {
          correctCount++;
          totalXP += (results[i].question.xp || 10);
        } else {
          wrongList.push(results[i]);
        }
      }
      var total = results.length;
      var score = total > 0 ? Math.round((correctCount / total) * 100) : 0;
      var elapsed = Math.round((Date.now() - startTime) / 1000);

      // Save chapter result
      PyQuiz.store.saveChapterResult(currentChapter, score);

      // Check perfect chapter
      if (correctCount === total && total > 0) {
        PyQuiz.store.unlockAchievement('perfect_chapter');
      }

      // Check half/all chapters
      var completedCount = 0;
      for (var c = 1; c <= PyQuiz.chapters.length; c++) {
        if (PyQuiz.store.isChapterCompleted(c)) completedCount++;
      }
      if (completedCount >= Math.ceil(PyQuiz.chapters.length / 2)) {
        PyQuiz.store.unlockAchievement('half_done');
      }
      if (completedCount >= PyQuiz.chapters.length) {
        PyQuiz.store.unlockAchievement('all_done');
      }

      // Level achievements
      var user = PyQuiz.store.get().user;
      if (user.level >= 5) PyQuiz.store.unlockAchievement('level_5');
      if (user.level >= 10) PyQuiz.store.unlockAchievement('level_10');

      // Stars: 60% = 1, 80% = 2, 95% = 3
      var stars = 0;
      if (score >= 60) stars = 1;
      if (score >= 80) stars = 2;
      if (score >= 95) stars = 3;

      return {
        chapterId: currentChapter,
        score: score,
        correctCount: correctCount,
        wrongCount: total - correctCount,
        total: total,
        totalXP: totalXP,
        elapsed: elapsed,
        stars: stars,
        wrongList: wrongList
      };
    },

    getChapterId: function() { return currentChapter; },
    getChapterInfo: function() {
      for (var i = 0; i < PyQuiz.chapters.length; i++) {
        if (PyQuiz.chapters[i].id === currentChapter) return PyQuiz.chapters[i];
      }
      return null;
    }
  };
})();
