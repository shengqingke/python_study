/**
 * renderer.js - UI 渲染器
 */
var PyQuiz = window.PyQuiz || {};

PyQuiz.renderer = (function() {

  function escapeHtml(str) {
    var div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function highlightCode(code) {
    if (!code) return '';
    // Split by lines, highlight each line independently to avoid cross-line issues
    var lines = code.split('\n');
    var result = [];
    for (var i = 0; i < lines.length; i++) {
      result.push(highlightLine(lines[i]));
    }
    return result.join('\n');
  }

  function highlightLine(line) {
    // Use a token-based approach: collect tokens with their types, then render
    var tokens = [];
    var remaining = line;
    var pos = 0;

    while (pos < line.length) {
      var ch = line[pos];

      // Comments
      if (ch === '#') {
        tokens.push({ type: 'cmt', text: line.slice(pos) });
        pos = line.length;
        continue;
      }

      // Strings (single or double quotes)
      if (ch === "'" || ch === '"') {
        var quote = ch;
        var end = line.indexOf(quote, pos + 1);
        if (end === -1) end = line.length - 1;
        tokens.push({ type: 'str', text: line.slice(pos, end + 1) });
        pos = end + 1;
        continue;
      }

      // Words (identifiers, keywords, builtins)
      if (/[a-zA-Z_]/.test(ch)) {
        var word = '';
        var start = pos;
        while (pos < line.length && /[a-zA-Z0-9_]/.test(line[pos])) {
          word += line[pos];
          pos++;
        }
        var builtins = ['print','input','int','float','str','len','type','range','list','dict','set','tuple','open','import','from','as','abs','max','min','sum','sorted','enumerate','zip','map','filter','bool','round','format','super','isinstance','hasattr','getattr'];
        var keywords = ['def','return','if','elif','else','for','while','in','not','and','or','True','False','None','class','try','except','finally','with','break','continue','pass','lambda','is','yield','raise','del','global','nonlocal','assert'];
        if (keywords.indexOf(word) !== -1) {
          tokens.push({ type: 'kw', text: word });
        } else if (builtins.indexOf(word) !== -1) {
          tokens.push({ type: 'bi', text: word });
        } else {
          tokens.push({ type: 'plain', text: word });
        }
        continue;
      }

      // Numbers
      if (/[0-9]/.test(ch)) {
        var num = '';
        while (pos < line.length && /[0-9.]/.test(line[pos])) {
          num += line[pos];
          pos++;
        }
        tokens.push({ type: 'num', text: num });
        continue;
      }

      // Everything else (operators, spaces, etc.)
      tokens.push({ type: 'plain', text: ch });
      pos++;
    }

    // Render tokens to HTML
    var html = '';
    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i];
      var escaped = escapeHtml(t.text);
      if (t.type === 'plain') {
        html += escaped;
      } else {
        html += '<span class="' + t.type + '">' + escaped + '</span>';
      }
    }
    return html;
  }

  function formatTime(seconds) {
    var m = Math.floor(seconds / 60);
    var s = seconds % 60;
    return m > 0 ? m + '分' + s + '秒' : s + '秒';
  }

  function getOptionText(q, key) {
    for (var i = 0; i < q.options.length; i++) {
      if (q.options[i].key === key) return q.options[i].text;
    }
    return key;
  }

  return {
    /* Render question card */
    renderQuestion: function(question, progress) {
      var typeName = question.type === 'output' ? '代码输出题' : '单选题';
      var codeHtml = '';
      if (question.code) {
        codeHtml = '<div class="q-code"><div class="code-block">' + highlightCode(question.code) + '</div></div>';
      }

      var optsHtml = '';
      for (var i = 0; i < question.options.length; i++) {
        var o = question.options[i];
        optsHtml += '<button class="option" data-key="' + o.key + '" id="opt-' + o.key + '">' +
          '<span class="option-key">' + o.key + '</span>' +
          '<span class="option-text">' + escapeHtml(o.text) + '</span></button>';
      }

      return '<div class="badge badge-green" style="margin-bottom:14px">' + typeName + '</div>' +
        '<div class="q-title">' + escapeHtml(question.title) + '</div>' +
        codeHtml +
        '<div class="q-options" id="q-options">' + optsHtml + '</div>' +
        '<div id="q-feedback"></div>' +
        '<div class="q-actions">' +
          '<button class="btn btn-accent btn-sm" id="btn-hint" onclick="PyQuiz.app.showHint()">💡 提示</button>' +
          '<div class="q-actions-right">' +
            '<button class="btn btn-primary btn-sm" id="btn-next" style="display:none" onclick="PyQuiz.app.nextQuestion()">下一题 →</button>' +
          '</div>' +
        '</div>';
    },

    /* Show answer feedback */
    renderFeedback: function(result) {
      var cls = result.correct ? 'correct' : 'wrong';
      var html = '<div class="explain-box ' + cls + '">' +
        '<span class="explain-label">' + result.encourage + '</span>' +
        result.explanation + '</div>';
      return html;
    },

    /* Render result page content */
    renderResult: function(result) {
      var icon = result.score >= 80 ? '🎊' : result.score >= 60 ? '😊' : '💪';
      var msg = result.score >= 95 ? '太完美了！你是 Python 天才！🐍' :
                result.score >= 80 ? '太棒啦！掌握得非常好！' :
                result.score >= 60 ? '不错哦！继续努力会更好！' :
                '别灰心！多练几次就能进步！加油 💪';

      var starsHtml = '';
      for (var s = 1; s <= 3; s++) {
        starsHtml += '<span style="color:' + (s <= result.stars ? '#fdcb6e' : '#dfe6e9') + ';' +
          (s <= result.stars ? 'animation:starPop .4s ease-out ' + (s * 0.15) + 's both' : '') +
          '">' + (s <= result.stars ? '⭐' : '☆') + '</span>';
      }

      return '<div class="result-icon">' + icon + '</div>' +
        '<div class="result-score">' + result.score + '分</div>' +
        '<div class="result-msg">' + msg + '</div>' +
        '<div class="result-stats">' +
          '<div class="result-stat"><span class="result-stat-val" style="color:var(--green)">' + result.correctCount + '</span><span class="result-stat-label">答对</span></div>' +
          '<div class="result-stat"><span class="result-stat-val" style="color:var(--orange)">' + result.wrongCount + '</span><span class="result-stat-label">答错</span></div>' +
          '<div class="result-stat"><span class="result-stat-val" style="color:var(--purple)">' + formatTime(result.elapsed) + '</span><span class="result-stat-label">用时</span></div>' +
        '</div>' +
        '<div class="result-xp">🔥 +' + result.totalXP + ' 经验值！</div>' +
        '<div class="result-stars">' + starsHtml + '</div>' +
        '<div class="result-btns">' +
          (result.wrongCount > 0 ? '<button class="btn btn-accent btn-sm" onclick="PyQuiz.app.showReview()">📝 查看错题</button>' : '') +
          '<button class="btn btn-accent btn-sm" onclick="PyQuiz.app.showKnowledge()">📚 基础知识</button>' +
        '</div>' +
        '<div class="result-btns" style="margin-top:12px">' +
          '<button class="btn btn-secondary btn-sm" onclick="PyQuiz.app.goMap()">📋 返回地图</button>' +
          '<button class="btn btn-primary btn-sm" onclick="PyQuiz.app.startChapter(' + result.chapterId + ')">🔄 再来一次</button>' +
        '</div>';
    },

    /* Render review (wrong answers) page */
    renderReview: function(wrongList) {
      if (!wrongList || wrongList.length === 0) {
        return '<div style="text-align:center;padding:40px;color:var(--text-mid)">🎉 没有错题，你太棒了！</div>';
      }
      var html = '';
      for (var i = 0; i < wrongList.length; i++) {
        var item = wrongList[i];
        var q = item.question;
        var codeSnippet = '';
        if (q.code) {
          codeSnippet = '<div class="code-block" style="font-size:.8rem;margin:8px 0;padding:10px 14px">' +
            highlightCode(q.code) + '</div>';
        }
        html += '<div class="review-card" style="animation-delay:' + (i * 80) + 'ms">' +
          '<div class="review-q">' + (i + 1) + '. ' + escapeHtml(q.title) + '</div>' +
          codeSnippet +
          '<div class="review-your">❌ 你的答案：' + item.userAnswer + '. ' + escapeHtml(getOptionText(q, item.userAnswer)) + '</div>' +
          '<div class="review-correct">✅ 正确答案：' + q.answer + '. ' + escapeHtml(getOptionText(q, q.answer)) + '</div>' +
          '<div class="review-explain">💡 ' + q.explain + '</div>' +
        '</div>';
      }
      return html;
    },

    /* Render knowledge base */
    renderKnowledge: function(chapterId) {
      var kList = PyQuiz.knowledgeList[chapterId];
      if (!kList || kList.length === 0) {
        return '<div style="text-align:center;padding:40px;color:var(--text-mid)">本关暂无基础知识库。</div>';
      }
      var html = '';
      for (var i = 0; i < kList.length; i++) {
        var item = kList[i];
        html += '<div class="review-card" style="animation-delay:' + (i * 80) + 'ms">' +
          '<div class="review-q" style="color:var(--accent);margin-bottom:8px">' + item.title + '</div>' +
          '<div class="review-explain" style="margin-top:0">' + item.content + '</div>' +
        '</div>';
      }
      return html;
    },

    /* Render chapter map */
    renderChapterMap: function() {
      var html = '';
      for (var i = 0; i < PyQuiz.chapters.length; i++) {
        var ch = PyQuiz.chapters[i];
        if (i > 0) html += '<div class="path-line"></div>';
        var unlocked = true;
        if (ch.unlockRule) {
          var prevBest = PyQuiz.store.getChapterBest(ch.unlockRule.chapter);
          unlocked = prevBest >= ch.unlockRule.minScore;
        }
        var best = PyQuiz.store.getChapterBest(ch.id);
        var stars = best >= 95 ? 3 : best >= 80 ? 2 : best >= 60 ? 1 : 0;
        var starsHtml = '';
        for (var s = 1; s <= 3; s++) {
          starsHtml += '<span class="star ' + (s <= stars ? 'active' : '') + '">★</span>';
        }
        var hasQuestions = PyQuiz.questions[ch.id] && PyQuiz.questions[ch.id].length > 0;
        var clickAction = (unlocked && hasQuestions) ? 'onclick="PyQuiz.app.startChapter(' + ch.id + ')"' : '';
        var lockedClass = (!unlocked || !hasQuestions) ? 'locked' : '';
        var progText = best > 0 ? '最高 ' + best + '%' : (hasQuestions ? '未开始' : '即将推出');

        html += '<div class="ch-card ch-c' + i + ' card-interactive ' + lockedClass + '" ' + clickAction +
          ' style="animation:fadeUp .4s ease-out ' + (i * 60) + 'ms both">' +
          '<div class="ch-icon-wrap">' + ch.icon + '</div>' +
          '<div class="ch-body"><div class="ch-title">' + ch.title + '</div><div class="ch-desc">' + ch.desc + '</div></div>' +
          '<div class="ch-right"><div class="ch-prog">' + progText + '</div><div class="stars">' + starsHtml + '</div></div>' +
          (!unlocked ? '<span class="ch-lock">🔒</span>' : '') +
          (!hasQuestions && unlocked ? '<span class="ch-lock">🔜</span>' : '') +
        '</div>';
      }
      return html;
    },

    /* Render map header */
    renderMapHeader: function() {
      var s = PyQuiz.store.get();
      var name = s.user.nickname || '小蛇同学';
      var title = PyQuiz.store.getLevelTitle();
      var curXP = PyQuiz.store.getCurrentLevelXP();
      var nextXP = 100;
      var pct = Math.min(Math.round((curXP / nextXP) * 100), 100);
      var streak = s.user.streak;

      document.getElementById('map-name').textContent = name;
      document.getElementById('map-title').textContent = title;
      document.getElementById('map-level').textContent = s.user.level;
      document.getElementById('map-streak').textContent = '🔥 连续学习 ' + streak + ' 天';
      document.getElementById('map-xp-label').textContent = curXP + ' / ' + nextXP + ' XP';
      document.getElementById('map-xp-fill').style.width = pct + '%';
    },

    highlightCode: highlightCode,
    formatTime: formatTime
  };
})();
