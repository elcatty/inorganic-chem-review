(function(){
  'use strict';

  var EXAM_DATE = new Date(2027, 0, 12, 0, 0, 0);
  var DAILY_GOAL = 10;
  var STORE_KEY = 'inorganic-chem-review-v2';
  var OLD_KEY = 'inorganic-chem-review-v1';
  var SECRET_CODE = '1108';

  var $ = function(sel, root){ return (root || document).querySelector(sel); };
  var $$ = function(sel, root){ return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  function esc(s){
    return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }
  function pad(n){ return String(n).padStart(2, '0'); }
  function dateStr(d){
    d = d || new Date();
    return d.getFullYear() + '-' + pad(d.getMonth()+1) + '-' + pad(d.getDate());
  }
  function yesterdayStr(){ var d = new Date(); d.setDate(d.getDate()-1); return dateStr(d); }
  function greeting(){
    var h = new Date().getHours();
    if(h < 5) return '凌晨好';
    if(h < 9) return '早上好';
    if(h < 12) return '上午好';
    if(h < 14) return '中午好';
    if(h < 18) return '下午好';
    return '晚上好';
  }
  function daysLeft(){
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.ceil((EXAM_DATE - today) / 86400000);
  }
  function stripTags(html){
    var d = document.createElement('div');
    d.innerHTML = html || '';
    return (d.textContent || '').replace(/\s+/g, ' ').trim();
  }
  function shuffle(arr){
    var a = arr.slice();
    for(var i = a.length - 1; i > 0; i--){
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* ============ state ============ */
  function defaultSettings(){ return { theme:'pink', fs:'m', font:'claude', sound:true, showPet:true, petPos:null, settingsVer:2, tutorialSeen:false }; }
  function defaultState(){
    return {
      records:{}, wrong:{}, favorites:{}, daily:{}, streak:{last:'',count:0},
      lastPractice:null, settings: defaultSettings()
    };
  }
  function loadState(){
    var s = defaultState();
    try{
      var raw = localStorage.getItem(STORE_KEY);
      if(!raw){
        raw = localStorage.getItem(OLD_KEY);
        if(raw){
          var old = JSON.parse(raw);
          if(old && old.records) s.records = old.records;
          if(old && old.wrong) s.wrong = old.wrong;
          if(old && old.daily) s.daily = old.daily;
          if(old && old.streak) s.streak = old.streak;
        }
      }
      if(raw){
        var d = JSON.parse(raw);
        if(d && typeof d === 'object'){
          if(d.records) s.records = d.records;
          if(d.wrong) s.wrong = d.wrong;
          if(d.favorites) s.favorites = d.favorites;
          if(d.daily) s.daily = d.daily;
          if(d.streak) s.streak = d.streak;
          if(d.lastPractice) s.lastPractice = d.lastPractice;
          if(d.settings){
            var st = defaultSettings();
            Object.keys(st).forEach(function(k){ if(d.settings[k] != null) st[k] = d.settings[k]; });
            s.settings = st;
          }
          if(s.settings.settingsVer !== 2){
            s.settings.theme = 'pink';
            s.settings.font = 'claude';
            s.settings.settingsVer = 2;
          }
        }
      }
    }catch(e){}
    return s;
  }
  var state = loadState();

  function save(){
    try{ localStorage.setItem(STORE_KEY, JSON.stringify(state)); }catch(e){}
  }

  function applySettings(){
    var st = state.settings || defaultSettings();
    document.documentElement.setAttribute('data-theme', st.theme || 'light');
    document.documentElement.setAttribute('data-fs', st.fs || 'm');
    document.documentElement.setAttribute('data-font', st.font || 'sans');
  }

  /* ============ data helpers ============ */
  var ALL = [];
  var CHAPTER_MAP = {};
  var Q_MAP = {};
  (function buildIndex(){
    CHAPTERS.forEach(function(ch){
      CHAPTER_MAP[ch.id] = ch;
      (ch.questions || []).forEach(function(q){
        q.chapterId = ch.id;
        q.chapterTitle = ch.title;
        q.book = ch.book;
        ALL.push(q);
        Q_MAP[q.id] = q;
      });
    });
  })();

  function chapterStats(ch){
    var total = (ch.questions || []).length, done = 0, ok = 0;
    (ch.questions || []).forEach(function(q){
      var r = state.records[q.id];
      if(r){ done++; if(r.ok) ok++; }
    });
    return { total: total, done: done, ok: ok, rate: done ? Math.round(ok / done * 100) : 0 };
  }
  function overallStats(){
    var total = ALL.length, done = 0, ok = 0;
    ALL.forEach(function(q){
      var r = state.records[q.id];
      if(r){ done++; if(r.ok) ok++; }
    });
    return { total: total, done: done, ok: ok, rate: done ? Math.round(ok / done * 100) : 0 };
  }
  function todayStat(){
    var t = dateStr();
    if(!state.daily[t]) state.daily[t] = { done: 0, ok: 0 };
    return state.daily[t];
  }
  function wrongIds(){ return Object.keys(state.wrong).filter(function(id){ return Q_MAP[id]; }); }
  function favIds(){ return Object.keys(state.favorites).filter(function(id){ return Q_MAP[id]; }); }
  function isFav(qid){ return !!state.favorites[qid]; }

  function recordAnswer(q, ok){
    var ts = Date.now();
    state.records[q.id] = { ok: !!ok, ts: ts };
    var t = dateStr();
    var td = todayStat();
    td.done += 1;
    if(ok) td.ok += 1;
    if(state.streak.last !== t){
      state.streak.count = (state.streak.last === yesterdayStr()) ? (state.streak.count + 1) : 1;
      state.streak.last = t;
    }
    if(ok){
      if(state.wrong[q.id]) delete state.wrong[q.id];
    }else{
      var w = state.wrong[q.id] || { ts: 0, count: 0 };
      w.ts = ts; w.count += 1;
      state.wrong[q.id] = w;
    }
    save();
  }

  function toggleFav(qid){
    if(state.favorites[qid]){ delete state.favorites[qid]; toast('已取消收藏'); }
    else { state.favorites[qid] = { ts: Date.now() }; toast('已收藏 ★'); }
    save();
  }

  /* ============ session ============ */
  var session = null;
  function saveLastPractice(){
    if(session){
      state.lastPractice = { mode: session.mode, title: session.title, list: session.list, idx: session.idx, chapterId: session.chapterId || null };
      save();
    }
  }
  function clearLastPractice(){ state.lastPractice = null; save(); }
  function startSession(opts){
    session = {
      mode: opts.mode, title: opts.title, list: opts.list.slice(), idx: opts.idx || 0,
      chapterId: opts.chapterId || null, answered: {}, revealed: {}, selfDone: {}, chosen: {},
      correct: 0, wrong: 0
    };
    saveLastPractice();
    showView('practice');
  }
  function startChapter(chapterId, idx){
    var ch = CHAPTER_MAP[chapterId];
    if(!ch || !ch.questions || !ch.questions.length) return;
    startSession({ mode:'chapter', title: ch.short, list: ch.questions.map(function(q){ return q.id; }), idx: idx || 0, chapterId: chapterId });
  }
  function startRandom(n){
    var ids = shuffle(ALL.map(function(q){ return q.id; })).slice(0, n || 10);
    startSession({ mode:'random', title:'随机抽题', list: ids });
  }
  function startDaily(){
    var ids = shuffle(ALL.map(function(q){ return q.id; })).slice(0, DAILY_GOAL);
    startSession({ mode:'daily', title:'今日任务', list: ids });
  }
  function startWrong(){
    var ids = shuffle(wrongIds());
    if(!ids.length){ toast('还没有错题'); return; }
    startSession({ mode:'wrong', title:'错题重做', list: ids });
  }
  function startSingle(qid, title){ startSession({ mode:'single', title: title || '错题重做', list: [qid] }); }

  /* ============ router ============ */
  var currentView = 'home';
  var viewParams = {};
  var previousView = null;

  function setChrome(title, opts){
    opts = opts || {};
    $('#top-title').textContent = title;
    var back = $('#back-btn');
    if(opts.back){ back.removeAttribute('hidden'); } else { back.setAttribute('hidden',''); }
    var right = $('#top-count');
    if(opts.rightHtml != null){ right.innerHTML = opts.rightHtml; }
    else {
      var d = daysLeft();
      right.innerHTML = d > 0 ? '距考试 <b>' + d + '</b> 天' : '考试已结束';
    }
    $('#bottomnav').style.display = opts.hideNav ? 'none' : '';
    $$('.navbtn').forEach(function(b){ b.classList.toggle('active', b.dataset.tab === opts.tab); });
  }

  function showView(name, params){
    viewParams = params || {};
    if(name !== 'practice' && currentView !== name) previousView = currentView;
    currentView = name;
    var view = $('#view');
    window.scrollTo(0, 0);
    if(name === 'home') renderHome(view);
    else if(name === 'notes') renderNotes(view);
    else if(name === 'note') renderNote(view, viewParams.id, viewParams.anchor);
    else if(name === 'graph') renderGraph(view);
    else if(name === 'practice') renderPractice(view);
    else if(name === 'wrong') renderWrong(view, viewParams.seg);
    else if(name === 'stats') renderStats(view);
  }

  function bindChapterOpeners(root){
    $$('[data-chapter]', root).forEach(function(el){
      el.addEventListener('click', function(){
        var id = el.dataset.chapter;
        if(CHAPTER_MAP[id]) showView('note', { id: id });
      });
    });
  }

  /* ---------- home ---------- */
  function renderHome(view){
    var g = greeting(), d = daysLeft(), td = todayStat();
    var pct = Math.min(100, Math.round(td.done / DAILY_GOAL * 100));
    var ov = overallStats();
    var ringLen = 2 * Math.PI * 20;
    var dash = ringLen * (1 - pct / 100);
    var now = new Date();
    var dateTxt = (now.getMonth()+1) + ' 月 ' + now.getDate() + ' 日 · 星期' + '日一二三四五六'.charAt(now.getDay());
    var weakIds = ['pc8','pc9','pc10','dl3','dl5','dl6'];
    var weakChips = weakIds.map(function(id){
      var ch = CHAPTER_MAP[id]; if(!ch) return '';
      var st = chapterStats(ch);
      return '<button class="chip" data-chapter="' + id + '">' + esc(ch.short) + '<span class="cnt">' + st.done + '/' + st.total + '</span></button>';
    }).join('');
    var last = state.lastPractice, resumeHtml = '';
    if(last && last.list && last.list.length){
      resumeHtml = '<button class="quick" id="quick-resume"><span class="qi">▷</span><span class="qt">继续上次</span><span class="qd">' + esc(last.title) + ' · 第 ' + (last.idx+1) + '/' + last.list.length + ' 题</span></button>';
    }
    var favN = favIds().length, wrongN = wrongIds().length;
    var noteCount = CHAPTERS.length, qCount = ALL.length;

    view.innerHTML =
      '<section class="hero">' +
        '<div class="hero-top">' +
          '<div><div class="hero-greet">' + g + '，同学</div><div class="hero-date">' + dateTxt + '</div></div>' +
          '<div class="hero-count"><div class="num">' + (d > 0 ? d : 0) + '</div><div class="lbl">' + (d > 0 ? '天后考试' : '考试已结束') + '</div></div>' +
        '</div>' +
        '<div class="hero-daily">' +
          '<div class="txt"><div class="t1">' + (td.done >= DAILY_GOAL ? '今日任务已完成 ✓' : ('今日任务 · 完成 ' + DAILY_GOAL + ' 题')) + '</div><div class="t2">已做 ' + td.done + ' 题，答对 ' + td.ok + ' 题</div></div>' +
          '<div class="ring"><svg viewBox="0 0 46 46"><circle class="bgc" cx="23" cy="23" r="20"></circle>' +
          '<circle class="fgc" cx="23" cy="23" r="20" stroke-dasharray="' + ringLen.toFixed(1) + '" stroke-dashoffset="' + dash.toFixed(1) + '"></circle></svg>' +
          '<div class="pct">' + pct + '%</div></div>' +
        '</div>' +
      '</section>' +

      '<div class="section-title"><h2>开始复习</h2></div>' +
      '<div class="quick-grid">' +
        '<button class="quick" id="quick-daily"><span class="qi">✓</span><span class="qt">今日任务</span><span class="qd">随机 ' + DAILY_GOAL + ' 题，完成打卡</span></button>' +
        '<button class="quick" id="quick-notes"><span class="qi">▤</span><span class="qt">知识笔记</span><span class="qd">' + noteCount + ' 章精讲 · 像 Obsidian 一样翻</span></button>' +
        '<button class="quick" id="quick-wrong"><span class="qi">✎</span><span class="qt">错题本</span><span class="qd">' + wrongN + ' 道错题 · ' + favN + ' 道收藏</span></button>' +
        (resumeHtml || '<button class="quick" id="quick-random"><span class="qi">⇄</span><span class="qt">随机抽题</span><span class="qd">从全部章节抽 10 题</span></button>') +
      '</div>' +

      '<div class="section-title"><h2>薄弱章节</h2><button class="more" id="go-notes">全部笔记 ›</button></div>' +
      '<div class="weak-list">' + weakChips + '</div>' +

      '<div class="section-title"><h2>学习进度</h2><span class="more" style="cursor:default;color:var(--muted)">已做 ' + ov.done + '/' + ov.total + ' · 正确率 ' + ov.rate + '%</span></div>' +
      '<div>' + CHAPTERS.map(function(ch){
        var st = chapterStats(ch);
        var w = st.total ? Math.round(st.done / st.total * 100) : 0;
        return '<div class="progress-card" data-chapter="' + ch.id + '" style="cursor:pointer">' +
          '<div class="pc-row"><span class="pc-name">' + esc(ch.no + ' ' + ch.short) + '</span><span class="pc-num">' + st.done + '/' + st.total + ' · ' + st.rate + '%</span></div>' +
          '<div class="bar"><i style="width:' + w + '%"></i></div></div>';
      }).join('') + '</div>' +
      '<div style="height:20px"></div>';

    setChrome('期末复习', { tab:'home' });
    bindChapterOpeners(view);
    $('#quick-daily').addEventListener('click', startDaily);
    $('#quick-notes').addEventListener('click', function(){ showView('notes'); });
    $('#quick-wrong').addEventListener('click', function(){ showView('wrong', { seg:'wrong' }); });
    $('#go-notes').addEventListener('click', function(){ showView('notes'); });
    var qr = $('#quick-resume');
    if(qr){
      qr.addEventListener('click', function(){
        var l = state.lastPractice;
        if(!l || !l.list || !l.list.length) return;
        startSession({ mode:l.mode, title:l.title, list:l.list, idx:l.idx, chapterId:l.chapterId });
      });
    }
    var qrand = $('#quick-random');
    if(qrand) qrand.addEventListener('click', function(){ startRandom(10); });
  }

  /* ---------- notes vault ---------- */
  var vaultQuery = '';
  var vaultFilter = 'all';

  function noteMatches(ch, q){
    if(!q) return true;
    q = q.toLowerCase();
    var hay = [ch.title, ch.short, ch.intro || '', (ch.tags || []).join(' ')].join(' ') + ' ' +
      (ch.notes || []).map(function(n){ return n.h + ' ' + stripTags(n.html); }).join(' ');
    return hay.toLowerCase().indexOf(q) >= 0;
  }

  function renderNotes(view){
    var books = [];
    CHAPTERS.forEach(function(ch){ if(books.indexOf(ch.book) < 0) books.push(ch.book); });
    var html = '';
    var count = 0;
    books.forEach(function(book){
      if(vaultFilter !== 'all' && vaultFilter !== book) return;
      var list = CHAPTERS.filter(function(ch){ return ch.book === book && (vaultFilter !== 'weak' || ch.weak) && noteMatches(ch, vaultQuery); });
      if(!list.length) return;
      html += '<div class="book-label">' + esc(BOOK_NAMES[book] || book) + '</div>';
      list.forEach(function(ch){
        count++;
        var st = chapterStats(ch);
        var excerpt = '';
        if(vaultQuery){
          var sec = (ch.notes || []).filter(function(n){ return stripTags(n.html).toLowerCase().indexOf(vaultQuery.toLowerCase()) >= 0 || n.h.toLowerCase().indexOf(vaultQuery.toLowerCase()) >= 0; })[0];
          if(sec) excerpt = '<div class="nc-intro">…' + esc(stripTags(sec.html).slice(0, 90)) + '…</div>';
        }
        html += '<div class="note-card" data-chapter="' + ch.id + '">' +
          '<div class="nc-head"><div class="nc-title"><span class="no">' + esc(ch.no) + '</span>' + esc(ch.title.replace(/^第\d+章\s*/, '')) + '</div>' +
          (ch.weak ? '<span class="nc-badge weak">薄弱重点</span>' : '') + '</div>' +
          '<div class="nc-intro">' + esc(ch.intro || '') + '</div>' + excerpt +
          '<div class="nc-tags">' + (ch.tags || []).map(function(t){ return '<span class="tag">#' + esc(t) + '</span>'; }).join('') + '</div>' +
          '<div class="nc-foot"><span>' + (ch.notes || []).length + ' 个知识块 · ' + st.total + ' 题</span><span>' + (st.done ? '已做 ' + st.done + '/' + st.total + ' · ' + st.rate + '%' : '未开始') + '</span></div>' +
          '</div>';
      });
    });
    if(!count) html = '<div class="empty"><div class="e-ico">🔍</div>没有找到匹配的笔记，换个关键词试试。</div>';

    view.innerHTML =
      '<div class="vault-search"><span class="s-ico">⌕</span><input id="vault-search-input" type="search" placeholder="搜索笔记、概念、公式…" value="' + esc(vaultQuery) + '"></div>' +
      '<div class="vault-tools">' +
        '<button class="vault-tool' + (vaultFilter==='all'?' active':'') + '" data-filter="all">全部</button>' +
        '<button class="vault-tool' + (vaultFilter==='pc'?' active':'') + '" data-filter="pc">普通化学</button>' +
        '<button class="vault-tool' + (vaultFilter==='dl'?' active':'') + '" data-filter="dl">定量分析</button>' +
        '<button class="vault-tool' + (vaultFilter==='weak'?' active':'') + '" data-filter="weak">薄弱章节</button>' +
        '<button class="vault-tool" id="open-graph">知识图谱 ↗</button>' +
      '</div>' +
      html + '<div style="height:20px"></div>';

    setChrome('笔记 · 知识库', { tab:'notes' });
    bindChapterOpeners(view);
    var input = $('#vault-search-input');
    input.addEventListener('input', function(){
      vaultQuery = input.value.trim();
      renderNotes(view);
      var el = $('#vault-search-input');
      if(el){ el.focus(); try{ el.setSelectionRange(el.value.length, el.value.length); }catch(e){} }
    });
    $$('.vault-tool[data-filter]', view).forEach(function(b){
      b.addEventListener('click', function(){ vaultFilter = b.dataset.filter; renderNotes(view); });
    });
    $('#open-graph').addEventListener('click', function(){ showView('graph'); });
  }

  /* ---------- note detail ---------- */
  function renderNote(view, id, anchor){
    var ch = CHAPTER_MAP[id];
    if(!ch){ showView('notes'); return; }
    var st = chapterStats(ch);
    var notes = ch.notes || [];
    var toc = notes.map(function(n, i){
      return '<a href="#note-sec-' + i + '" data-toc="' + i + '">' + esc(n.h) + '</a>';
    }).join('');
    var body = notes.map(function(n, i){
      return '<section class="note-sec" id="note-sec-' + i + '"><h3>' + n.h + '</h3>' + n.html + '</section>';
    }).join('');
    var links = (ch.links || []).map(function(lid){
      var lc = CHAPTER_MAP[lid]; if(!lc) return '';
      return '<button class="related-link" data-chapter="' + lid + '">' + esc(lc.no + ' ' + lc.short) + '</button>';
    }).join('');
    var backlinks = CHAPTERS.filter(function(c){ return c.id !== id && (c.links || []).indexOf(id) >= 0; });
    var backHtml = backlinks.length ? '<div class="related-box"><h4>反向链接 · 提到本章的笔记</h4><div class="related-links">' +
      backlinks.map(function(c){ return '<button class="related-link" data-chapter="' + c.id + '">' + esc(c.no + ' ' + c.short) + '</button>'; }).join('') + '</div></div>' : '';

    view.innerHTML =
      '<div class="note-head">' +
        '<div class="book">' + esc(BOOK_NAMES[ch.book] || ch.book) + '</div>' +
        '<h2>' + esc(ch.title) + '</h2>' +
        '<div class="meta">' + notes.length + ' 个知识块 · ' + st.total + ' 道题 · 已做 ' + st.done + ' · 正确率 ' + st.rate + '%</div>' +
        '<div class="tags">' + (ch.tags || []).map(function(t){ return '<span class="tag">#' + esc(t) + '</span>'; }).join('') + '</div>' +
        '<div class="actions">' +
          '<button class="btn-primary" id="note-practice">' + (st.done ? '继续刷题' : '开始刷题') + '</button>' +
          '<button class="btn-ghost" id="note-notes-back">返回知识库</button>' +
        '</div>' +
      '</div>' +
      '<div class="note-layout">' +
        '<aside class="note-toc"><div class="toc-title">目录</div>' + toc + '</aside>' +
        '<div>' +
          '<div class="note-body" id="note-body">' + body + '</div>' +
          '<div class="note-foot">' +
            (links ? '<div class="related-box"><h4>相关笔记</h4><div class="related-links">' + links + '</div></div>' : '') +
            backHtml +
            '<div class="related-box"><h4>本章习题</h4><div class="related-links"><button class="related-link" id="note-practice-2">开始练习 ' + st.total + ' 题 ›</button></div></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div style="height:20px"></div>';

    setChrome(ch.title, { tab:'notes', back:true });
    bindChapterOpeners(view);
    $('#note-practice').addEventListener('click', function(){
      var idx = 0;
      for(var i = 0; i < ch.questions.length; i++){ if(!state.records[ch.questions[i].id]){ idx = i; break; } }
      startChapter(id, idx);
    });
    $('#note-practice-2').addEventListener('click', function(){ startChapter(id, 0); });
    $('#note-notes-back').addEventListener('click', function(){ showView('notes'); });
    $$('.note-toc a', view).forEach(function(a){
      a.addEventListener('click', function(e){
        e.preventDefault();
        var sec = $('#note-sec-' + a.dataset.toc);
        if(sec) sec.scrollIntoView({ behavior:'smooth', block:'start' });
      });
    });
    $$('.wikilink', view).forEach(function(el){
      el.addEventListener('click', function(){
        var target = el.dataset.link;
        if(CHAPTER_MAP[target]) showView('note', { id: target });
      });
    });
    if(anchor){
      var sec = $('#note-sec-' + anchor);
      if(sec) setTimeout(function(){ sec.scrollIntoView({ behavior:'smooth', block:'start' }); }, 120);
    }
  }

  /* ---------- graph ---------- */
  function renderGraph(view){
    var W = 560, H = 440, cx = W/2, cy = H/2, R = 160;
    var pos = {};
    CHAPTERS.forEach(function(ch, i){
      var ang = (Math.PI * 2 * i / CHAPTERS.length) - Math.PI/2;
      pos[ch.id] = { x: cx + R * Math.cos(ang), y: cy + R * Math.sin(ang), ang: ang };
    });
    var edges = '';
    CHAPTERS.forEach(function(ch){
      (ch.links || []).forEach(function(lid){
        if(!pos[lid]) return;
        if(ch.id < lid){
          edges += '<line x1="' + pos[ch.id].x.toFixed(1) + '" y1="' + pos[ch.id].y.toFixed(1) + '" x2="' + pos[lid].x.toFixed(1) + '" y2="' + pos[lid].y.toFixed(1) + '" stroke="var(--line-2)" stroke-width="1.2" opacity=".8"/>';
        }
      });
    });
    var nodes = CHAPTERS.map(function(ch){
      var p = pos[ch.id];
      var color = ch.book === 'pc' ? 'var(--green)' : 'var(--amber)';
      var lx = p.x + Math.cos(p.ang) * 30;
      var ly = p.y + Math.sin(p.ang) * 30;
      var anchor = Math.cos(p.ang) >= 0 ? 'start' : 'end';
      var label = ch.no.replace('第', '').replace('章', '') + ' ' + ch.short;
      return '<g class="graph-node" data-chapter="' + ch.id + '" transform="translate(' + p.x.toFixed(1) + ',' + p.y.toFixed(1) + ')">' +
        '<circle r="' + (ch.weak ? 11 : 9) + '" fill="' + color + '" stroke="var(--card)" stroke-width="2"/>' +
        '<text x="' + (lx - p.x).toFixed(1) + '" y="' + (ly - p.y + 4).toFixed(1) + '" text-anchor="' + anchor + '" font-size="10.5" fill="var(--ink-2)">' + esc(label) + '</text></g>';
    }).join('');

    view.innerHTML =
      '<div class="section-title"><h2>知识图谱</h2><span class="more" style="cursor:default;color:var(--muted)">点节点打开笔记</span></div>' +
      '<div class="graph-wrap"><svg viewBox="0 0 ' + W + ' ' + H + '">' + edges + nodes + '</svg>' +
      '<div class="graph-legend"><span><i style="background:var(--green)"></i>普通化学</span><span><i style="background:var(--amber)"></i>定量分析</span><span>大圆点 = 薄弱重点</span></div></div>' +
      '<div style="height:20px"></div>';
    setChrome('知识图谱', { tab:'notes', back:true });
    bindChapterOpeners(view);
  }

  /* ---------- practice ---------- */
  function currentQ(){
    if(!session) return null;
    return Q_MAP[session.list[session.idx]];
  }
  function typeLabel(t){
    return t === 'choice' ? '选择' : t === 'judge' ? '判断' : t === 'fill' ? '填空' : t === 'short' ? '简答' : t === 'calc' ? '计算' : '题目';
  }

  function renderPractice(view){
    if(!session){ showView('home'); return; }
    if(session.idx >= session.list.length){ finishSession(); return; }
    var q = currentQ();
    if(!q){ finishSession(); return; }
    var total = session.list.length;
    var pct = Math.round(session.idx / total * 100);
    var answered = !!session.answered[q.id];
    var revealed = !!session.revealed[q.id];
    var fav = isFav(q.id);

    var body = '';
    if(q.type === 'choice'){
      var keys = ['A','B','C','D','E','F'];
      var opts = q.options.map(function(o, i){
        var cls = 'opt', dis = '';
        if(answered){
          dis = ' disabled';
          if(i === q.answer) cls += ' correct';
          else if(session.chosen[q.id] === i) cls += ' wrong';
          else cls += ' dim';
        }
        return '<button type="button" class="' + cls + '" data-opt="' + i + '"' + dis + '><span class="key">' + keys[i] + '</span><span class="otext">' + o + '</span></button>';
      }).join('');
      body = '<div class="options" id="options">' + opts + '</div>';
    }else if(q.type === 'judge'){
      var jbtn = function(val, txt){
        var cls = 'judge-btn', dis = '';
        if(answered){
          dis = ' disabled';
          if(val === q.answer) cls += ' correct';
          else if(session.chosen[q.id] === val) cls += ' wrong';
        }
        return '<button type="button" class="' + cls + '" data-judge="' + val + '"' + dis + '>' + txt + '</button>';
      };
      body = '<div class="judge-row" id="judge-row">' + jbtn('对','对 ✓') + jbtn('错','错 ✗') + '</div>';
    }else{
      body = '<div class="reveal-row"><button type="button" class="btn-primary grow" id="reveal-btn">' + (revealed ? '收起答案与详细解析' : '查看答案与详细解析') + '</button></div>';
    }

    var answerHtml = '';
    if(answered || revealed){
      var ab = '';
      if(q.type === 'choice'){
        ab = '<div class="answerbox"><div class="ab-title">正确答案</div><div class="ab-text"><b>' + ['A','B','C','D','E','F'][q.answer] + '</b>　' + q.options[q.answer] + '</div></div>';
      }else if(q.type === 'judge'){
        ab = '<div class="answerbox"><div class="ab-title">正确答案</div><div class="ab-text"><b>' + q.answer + '</b></div></div>';
      }else{
        ab = '<div class="answerbox"><div class="ab-title">参考答案</div><div class="ab-text">' + q.answerText + '</div></div>';
        if(!session.selfDone[q.id]){
          ab += '<div class="self-assess" id="self-assess">' +
            '<button type="button" class="self-btn ok" data-self="1">会了 ✓</button>' +
            '<button type="button" class="self-btn bad" data-self="0">不会 ✗</button></div>';
        }else{
          ab += '<div class="hint" style="margin-top:10px;font-size:.78rem;color:var(--muted)">已记录：' + (state.records[q.id] && state.records[q.id].ok ? '会了' : '不会，已加入错题本') + '</div>';
        }
      }
      answerHtml = ab + '<div class="explain"><div class="ex-title">详细解析</div><div class="ex-body">' + q.explain + '</div></div>';
    }

    var nextLabel = (session.idx === total - 1) ? '完成练习' : '下一题';
    var nextDisabled = (q.type === 'choice' || q.type === 'judge') ? !answered : !session.selfDone[q.id];

    view.innerHTML =
      '<div class="practice-top"><div class="bar"><i style="width:' + pct + '%"></i></div><span class="cnt">' + (session.idx+1) + ' / ' + total + '</span></div>' +
      '<div class="qcard">' +
        '<button type="button" class="fav-btn' + (fav ? ' on' : '') + '" id="fav-btn" aria-label="收藏">' + (fav ? '★' : '☆') + '</button>' +
        '<div class="qcard-meta"><span class="qtype">' + typeLabel(q.type) + '</span><span class="qsrc">' + esc(q.src || '') + '</span></div>' +
        '<div class="qstem">' + q.stem + '</div>' +
        body + answerHtml +
      '</div>' +
      '<div class="practice-actions">' +
        '<button type="button" class="btn-ghost" id="redo-btn"' + ((answered || revealed) ? '' : ' hidden') + '>重做本题</button>' +
        '<button type="button" class="btn-primary grow" id="next-btn"' + (nextDisabled ? ' disabled' : '') + '>' + nextLabel + '</button>' +
      '</div>' +
      '<div style="height:20px"></div>';

    setChrome(session.title, { back:true, hideNav:true, rightHtml:'对 <b>' + session.correct + '</b> · 错 <b>' + session.wrong + '</b>' });

    $('#fav-btn').addEventListener('click', function(){
      toggleFav(q.id);
      renderPractice(view);
    });

    if(q.type === 'choice'){
      $$('.opt', view).forEach(function(btn){
        btn.addEventListener('click', function(){
          if(session.answered[q.id]) return;
          var i = parseInt(btn.dataset.opt, 10);
          session.answered[q.id] = true;
          session.chosen[q.id] = i;
          var ok = i === q.answer;
          if(ok) session.correct++; else session.wrong++;
          recordAnswer(q, ok);
          petReaction(ok);
          saveLastPractice();
          renderPractice(view);
        });
      });
    }
    if(q.type === 'judge'){
      $$('.judge-btn', view).forEach(function(btn){
        btn.addEventListener('click', function(){
          if(session.answered[q.id]) return;
          var v = btn.dataset.judge;
          session.answered[q.id] = true;
          session.chosen[q.id] = v;
          var ok = v === q.answer;
          if(ok) session.correct++; else session.wrong++;
          recordAnswer(q, ok);
          petReaction(ok);
          saveLastPractice();
          renderPractice(view);
        });
      });
    }
    var rb = $('#reveal-btn');
    if(rb){
      rb.addEventListener('click', function(){
        session.revealed[q.id] = !session.revealed[q.id];
        renderPractice(view);
      });
    }
    $$('.self-btn', view).forEach(function(btn){
      btn.addEventListener('click', function(){
        if(session.selfDone[q.id]) return;
        var ok = btn.dataset.self === '1';
        session.selfDone[q.id] = true;
        session.answered[q.id] = true;
        if(ok) session.correct++; else session.wrong++;
        recordAnswer(q, ok);
        petReaction(ok);
        saveLastPractice();
        renderPractice(view);
      });
    });
    var redo = $('#redo-btn');
    if(redo){
      redo.addEventListener('click', function(){
        delete session.answered[q.id];
        delete session.revealed[q.id];
        delete session.selfDone[q.id];
        delete session.chosen[q.id];
        renderPractice(view);
      });
    }
    $('#next-btn').addEventListener('click', function(){
      if(session.idx < session.list.length - 1){
        session.idx++;
        saveLastPractice();
        renderPractice(view);
        window.scrollTo(0, 0);
      }else{
        finishSession();
      }
    });
  }

  function finishSession(){
    var total = session.list.length;
    var correct = session.correct, wrong = session.wrong;
    var rate = total ? Math.round(correct / Math.max(1, correct + wrong) * 100) : 0;
    var title = session.title, mode = session.mode, chapterId = session.chapterId;
    clearLastPractice();
    var overlay = $('#overlay'), modal = $('#modal');
    modal.innerHTML =
      '<h3>练习完成</h3>' +
      '<p>' + esc(title) + '：共完成 ' + (correct + wrong) + ' 题，会了 ' + correct + ' 题，不会 ' + wrong + ' 题，正确率 ' + rate + '%。</p>' +
      '<div class="modal-actions">' +
        '<button class="btn-primary" id="fin-home">返回首页</button>' +
        '<button class="btn-ghost" id="fin-again">再练一组</button>' +
        (chapterId ? '<button class="btn-ghost" id="fin-chapter">回到本章</button>' : '') +
      '</div>';
    overlay.removeAttribute('hidden');
    $('#fin-home').addEventListener('click', function(){ closeOverlay(); session = null; showView('home'); });
    $('#fin-again').addEventListener('click', function(){
      closeOverlay();
      if(mode === 'daily') startDaily();
      else if(mode === 'wrong' || mode === 'single') startWrong();
      else if(mode === 'chapter' && chapterId) startChapter(chapterId, 0);
      else startRandom(total);
    });
    var fc = $('#fin-chapter');
    if(fc) fc.addEventListener('click', function(){ closeOverlay(); session = null; showView('note', { id: chapterId }); });
    session = null;
  }

  /* ---------- wrong / favorites ---------- */
  function renderWrong(view, seg){
    seg = seg || 'wrong';
    var ids = seg === 'fav' ? favIds() : wrongIds();
    var html = '<div class="seg">' +
      '<button class="' + (seg==='wrong'?'active':'') + '" data-seg="wrong">错题本（' + wrongIds().length + '）</button>' +
      '<button class="' + (seg==='fav'?'active':'') + '" data-seg="fav">收藏（' + favIds().length + '）</button>' +
      '</div>';
    if(!ids.length){
      html += '<div class="empty"><div class="e-ico">' + (seg==='fav' ? '☆' : '✓') + '</div>' + (seg==='fav' ? '还没有收藏，刷题时点右上角 ☆ 就能收藏。' : '还没有错题，继续保持。') + '</div>';
    }else{
      if(seg === 'wrong') html += '<div class="section-title"><h2>错题重做</h2><button class="more" id="wrong-all">全部重做 ›</button></div>';
      else html += '<div class="section-title"><h2>我的收藏</h2><button class="more" id="fav-all">全部重做 ›</button></div>';
      ids.sort(function(a,b){
        var ta = seg==='fav' ? (state.favorites[a].ts||0) : (state.wrong[a].ts||0);
        var tb = seg==='fav' ? (state.favorites[b].ts||0) : (state.wrong[b].ts||0);
        return tb - ta;
      });
      html += ids.map(function(id){
        var q = Q_MAP[id], ch = CHAPTER_MAP[q.chapterId];
        var meta = seg==='fav' ? ('收藏于 ' + new Date(state.favorites[id].ts || Date.now()).toLocaleDateString('zh-CN')) : ('错 ' + (state.wrong[id].count || 1) + ' 次');
        return '<div class="wrong-card" data-qid="' + id + '">' +
          '<div class="wt"><div class="t">' + esc(stripTags(q.stem)).slice(0, 42) + '</div>' +
          '<div class="s">' + esc(ch.short) + ' · ' + esc(q.src || '') + ' · ' + meta + '</div></div>' +
          (seg==='fav' ? '<button class="unfav" data-unfav="' + id + '" aria-label="取消收藏">★</button>' : '') +
          '<span class="wx">重做 ›</span></div>';
      }).join('');
    }
    view.innerHTML = html + '<div style="height:20px"></div>';
    setChrome(seg === 'fav' ? '收藏' : '错题本', { tab:'wrong' });
    $$('.seg button', view).forEach(function(b){
      b.addEventListener('click', function(){ showView('wrong', { seg: b.dataset.seg }); });
    });
    $$('.wrong-card', view).forEach(function(el){
      el.addEventListener('click', function(e){
        if(e.target && e.target.dataset && e.target.dataset.unfav) return;
        startSingle(el.dataset.qid, seg === 'fav' ? '收藏重做' : '错题重做');
      });
    });
    $$('[data-unfav]', view).forEach(function(btn){
      btn.addEventListener('click', function(e){
        e.stopPropagation();
        delete state.favorites[btn.dataset.unfav];
        save();
        showView('wrong', { seg:'fav' });
      });
    });
    var allBtn = $('#wrong-all') || $('#fav-all');
    if(allBtn) allBtn.addEventListener('click', function(){
      var list = seg === 'fav' ? shuffle(favIds()) : shuffle(wrongIds());
      if(!list.length) return;
      startSession({ mode: seg==='fav' ? 'fav' : 'wrong', title: seg==='fav' ? '收藏重做' : '错题重做', list: list });
    });
  }

  /* ---------- stats ---------- */
  function renderStats(view){
    var ov = overallStats(), streak = state.streak.count || 0;
    var last7 = [];
    for(var i = 6; i >= 0; i--){
      var d = new Date(); d.setDate(d.getDate() - i);
      var key = dateStr(d);
      last7.push({ key:key, label:(d.getMonth()+1)+'/'+d.getDate(), v: state.daily[key] ? state.daily[key].done : 0 });
    }
    var maxV = Math.max.apply(null, last7.map(function(x){ return x.v; }).concat([1]));
    var bars = last7.map(function(x){
      var h = Math.round(x.v / maxV * 88);
      return '<div class="col"><div class="v">' + (x.v || '') + '</div><div class="b" style="height:' + (x.v ? h : 2) + 'px"></div><div class="n">' + x.label + '</div></div>';
    }).join('');
    var rows = CHAPTERS.map(function(ch){
      var st = chapterStats(ch);
      return '<div class="stat-row"><span>' + esc(ch.no + ' ' + ch.short) + '</span><span class="r">' + st.done + '/' + st.total + ' · ' + (st.done ? st.rate + '%' : '—') + '</span></div>';
    }).join('');
    view.innerHTML =
      '<div class="stat-grid">' +
        '<div class="stat-box"><div class="v">' + ov.done + '</div><div class="l">已做题数</div></div>' +
        '<div class="stat-box"><div class="v">' + (ov.done ? ov.rate + '%' : '—') + '</div><div class="l">正确率</div></div>' +
        '<div class="stat-box"><div class="v">' + streak + '</div><div class="l">连续天数</div></div>' +
      '</div>' +
      '<div class="chart"><div class="chart-title">最近 7 天做题数</div><div class="bars">' + bars + '</div></div>' +
      '<div class="chart"><div class="chart-title">各章掌握情况</div>' + rows + '</div>' +
      '<div style="margin-top:18px;text-align:center"><button class="btn-ghost" id="reset-btn" style="font-size:.78rem;color:var(--muted)">清空全部记录</button></div>' +
      '<div style="height:20px"></div>';
    setChrome('统计', { tab:'stats' });
    $('#reset-btn').addEventListener('click', function(){
      var overlay = $('#overlay'), modal = $('#modal');
      modal.innerHTML = '<h3>清空全部记录？</h3><p>做题记录、错题本、收藏、每日统计都会清空，且不能恢复。</p>' +
        '<div class="modal-actions"><button class="btn-primary" id="reset-yes">确认清空</button><button class="btn-ghost" id="reset-no">取消</button></div>';
      overlay.removeAttribute('hidden');
      $('#reset-yes').addEventListener('click', function(){
        var st = state.settings;
        state = defaultState(); state.settings = st; save(); closeOverlay(); showView('stats');
      });
      $('#reset-no').addEventListener('click', closeOverlay);
    });
  }

  /* ---------- settings ---------- */
  function openSettings(){
    var st = state.settings;
    var overlay = $('#overlay'), modal = $('#modal');
    function opts(key, list){
      return list.map(function(o){
        return '<button type="button" class="set-opt' + (st[key] === o.v ? ' active' : '') + '" data-set="' + key + '" data-val="' + o.v + '">' + o.t + '</button>';
      }).join('');
    }
    modal.innerHTML =
      '<h3>设置</h3>' +
      '<div class="set-group"><div class="set-label">主题风格</div><div class="set-opts">' +
        opts('theme', [{v:'pink',t:'粉色小猪'},{v:'light',t:'浅色清爽'},{v:'claude',t:'Claude 暖白'},{v:'dark',t:'深色护眼'},{v:'sepia',t:'羊皮纸'}]) + '</div></div>' +
      '<div class="set-group"><div class="set-label">字号</div><div class="set-opts">' +
        opts('fs', [{v:'s',t:'小'},{v:'m',t:'标准'},{v:'l',t:'大'},{v:'xl',t:'特大'}]) + '</div></div>' +
      '<div class="set-group"><div class="set-label">字体</div><div class="set-opts">' +
        opts('font', [{v:'claude',t:'Claude 风格'},{v:'sans',t:'系统默认'},{v:'serif',t:'宋体'},{v:'kai',t:'楷体'}]) + '</div></div>' +
      '<div class="set-group"><div class="set-label">小吉祥物</div>' +
        '<div class="set-row"><span class="sl">在界面上显示聪明猪（可拖拽）</span>' +
        '<button type="button" class="set-opt' + (st.showPet ? ' active' : '') + '" id="pet-toggle">' + (st.showPet ? '已开启' : '已关闭') + '</button></div>' +
      '</div>' +
      '<div class="modal-actions"><button type="button" class="btn-ghost" id="set-tutorial">使用教程</button><button class="btn-primary" id="set-close">完成</button></div>';
    overlay.removeAttribute('hidden');
    $$('.set-opt[data-set]', modal).forEach(function(b){
      b.addEventListener('click', function(){
        st[b.dataset.set] = b.dataset.val;
        save(); applySettings(); openSettings();
      });
    });
    var pt = $('#pet-toggle');
    if(pt){
      pt.addEventListener('click', function(){
        st.showPet = !st.showPet;
        save(); applySettings(); updatePetVisibility();
        openSettings();
      });
    }
    $('#set-close').addEventListener('click', closeOverlay);
    var stBtn = $('#set-tutorial');
    if(stBtn) stBtn.addEventListener('click', function(){ closeOverlay(); openTutorial(); });
  }

  /* ---------- cake easter egg ---------- */
  var audioCtx = null;
  function playTone(freq, dur, vol){
    if(!state.settings.sound) return;
    try{
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      var o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = 'sine'; o.frequency.value = freq;
      g.gain.setValueAtTime(vol || 0.06, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + (dur || 0.25));
      o.connect(g); g.connect(audioCtx.destination);
      o.start(); o.stop(audioCtx.currentTime + (dur || 0.25));
    }catch(e){}
  }

  function openCake(){
    var ov = $('#cake-overlay');
    var stars = '';
    for(var i = 0; i < 70; i++){
      stars += '<span class="star" style="left:' + (Math.random()*100).toFixed(1) + '%;top:' + (Math.random()*70).toFixed(1) + '%;animation-delay:' + (Math.random()*3).toFixed(2) + 's;width:' + (Math.random()<0.25?3:2) + 'px;height:' + (Math.random()<0.25?3:2) + 'px"></span>';
    }
    var candles = '';
    var xs = [-56, -28, 0, 28, 56];
    for(var c = 0; c < xs.length; c++){
      candles += '<div class="candle" data-candle="' + c + '" style="left:calc(50% + ' + xs[c] + 'px)"><span class="flame"></span></div>';
    }
    ov.innerHTML =
      '<div class="stars">' + stars + '</div>' +
      '<button class="cake-close" id="cake-close" aria-label="关闭">✕</button>' +
      '<div class="cake-scene">' +
        '<div class="cake-title">生日快乐</div>' +
        '<div class="cake-sub">11 · 08 · 一个特别的日子</div>' +
        '<div class="cake-wrap" id="cake-wrap">' +
          '<div class="cake">' +
            '<div class="candles">' + candles + '</div>' +
            '<div class="tier top"><i class="drip d1"></i><i class="drip d2"></i><i class="drip d3"></i><i class="drip d4"></i></div>' +
            '<div class="tier mid"><i class="drip d1"></i><i class="drip d2"></i><i class="drip d3"></i><i class="drip d4"></i><i class="drip d5"></i></div>' +
            '<div class="tier bot"><i class="drip d1"></i><i class="drip d2"></i><i class="drip d3"></i><i class="drip d4"></i><i class="drip d5"></i><i class="drip d6"></i></div>' +
            '<div class="cherry c1"></div><div class="cherry c2"></div><div class="cherry c3"></div>' +
            '<div class="plate"></div>' +
          '</div>' +
        '</div>' +
        '<div class="cake-msg" id="cake-msg">点蜡烛可以吹灭，再点一下点亮；点蛋糕试试 ✨</div>' +
        '<div class="cake-btns"><button class="cake-btn" id="cake-relight">点亮全部蜡烛</button><button class="cake-btn" id="cake-blow">全部吹灭</button></div>' +
      '</div>';
    ov.removeAttribute('hidden');
    playTone(523.25, 0.25); setTimeout(function(){ playTone(659.25, 0.25); }, 140); setTimeout(function(){ playTone(783.99, 0.35); }, 280);

    var msg = $('#cake-msg');
    function updateMsg(){
      var left = $$('.candle:not(.out)', ov).length;
      if(left === 0) msg.textContent = '蜡烛都吹灭啦，许个愿吧 ✨';
      else if(left === 5) msg.textContent = '蜡烛全部点亮 🎂 生日快乐！';
      else msg.textContent = '还剩 ' + left + ' 根蜡烛亮着';
    }
    $$('.candle', ov).forEach(function(el){
      el.addEventListener('click', function(e){
        e.stopPropagation();
        el.classList.toggle('out');
        playTone(el.classList.contains('out') ? 392 : 660, 0.16, 0.05);
        updateMsg();
      });
    });
    var wrap = $('#cake-wrap');
    wrap.addEventListener('click', function(){
      wrap.classList.remove('bounce');
      void wrap.offsetWidth;
      wrap.classList.add('bounce');
      playTone(784, 0.2, 0.05);
      var rect = ov.getBoundingClientRect();
      for(var i = 0; i < 14; i++){
        var h = document.createElement('span');
        h.className = 'heart-float';
        h.textContent = ['❤','✨','🌸','🎉','⭐'][Math.floor(Math.random()*5)];
        h.style.left = (rect.left + rect.width/2 + (Math.random()*160-80)) + 'px';
        h.style.top = (rect.top + rect.height/2 + (Math.random()*60-30)) + 'px';
        h.style.animationDelay = (Math.random()*0.25) + 's';
        document.body.appendChild(h);
        setTimeout(function(el){ return function(){ el.remove(); }; }(h), 1600);
      }
    });
    $('#cake-relight').addEventListener('click', function(){
      $$('.candle', ov).forEach(function(el){ el.classList.remove('out'); });
      playTone(523, 0.15); setTimeout(function(){ playTone(784, 0.25); }, 120);
      updateMsg();
    });
    $('#cake-blow').addEventListener('click', function(){
      $$('.candle', ov).forEach(function(el){ el.classList.add('out'); });
      playTone(330, 0.2);
      updateMsg();
    });
    $('#cake-close').addEventListener('click', closeCake);
  }
  function closeCake(){ $('#cake-overlay').setAttribute('hidden',''); $('#cake-overlay').innerHTML = ''; }

  /* ---------- misc ---------- */
  var toastTimer = null;
  function toast(msg){
    var el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ el.classList.remove('show'); }, 2000);
  }
  function closeOverlay(){ $('#overlay').setAttribute('hidden',''); }

  /* ---------- pet (聪明猪) ---------- */
  var petEl = null, petBubbleTimer = null, petRaf = null;
  var pigState = { blinkAt:0, blinking:0, jumpV:0, jumpY:0, happyUntil:0, lastPet:0 };
  var PIG_LINES = ['呼噜～好舒服～','再摸摸嘛！','嘿嘿，痒痒的～','哼哼～今天也要加油！','呼噜呼噜…再摸一下','化学复习，聪明猪陪你！','别忘了点右上角 ☆ 收藏好题'];
  var PIG_HAPPY = ['答对啦，哼哼～','真棒真棒！','聪明猪为你骄傲！','就是这种感觉！'];
  var PIG_SAD = ['没关系，看看解析～','错一次就少一个坑 💪','别急，再来一次！','这题有点绕，记下来～'];

  function placePet(x, y){
    if(!petEl) return;
    var w = window.innerWidth, h = window.innerHeight;
    x = Math.max(4, Math.min(w - 92, x));
    y = Math.max(4, Math.min(h - 110, y));
    petEl.style.left = x + 'px';
    petEl.style.top = y + 'px';
    petEl.style.right = 'auto';
    petEl.style.bottom = 'auto';
  }

  function initPet(){
    if(petEl) return;
    petEl = document.createElement('div');
    petEl.id = 'pet';
    var eyes = (typeof PIG_EYES !== 'undefined') ? PIG_EYES : [];
    var lids = eyes.map(function(e, i){
      return '<span class="pig-lid" data-i="' + i + '" style="left:' + (e[0]*100) + '%;top:' + (e[1]*100) + '%;width:' + (e[2]*3.0*100) + '%;height:' + (e[3]*3.2*100) + '%"></span>';
    }).join('');
    petEl.innerHTML =
      '<div class="pet-bubble" id="pet-bubble"></div>' +
      '<div class="pig-wrap"><div class="pig-root" id="pig-root">' +
        '<img class="pig-img" alt="聪明猪" draggable="false" src="' + PIG_SPRITE + '">' +
        lids +
        '<b class="pig-spark s1">✦</b><b class="pig-spark s2">✦</b>' +
      '</div></div>';
    document.body.appendChild(petEl);
    var pos = state.settings.petPos;
    if(pos && typeof pos.x === 'number' && typeof pos.y === 'number'){ placePet(pos.x, pos.y); }
    else { petEl.style.right = '16px'; petEl.style.bottom = '96px'; }

    /* drag / click */
    var dragging = false, moved = false, startX = 0, startY = 0, origX = 0, origY = 0;
    petEl.addEventListener('pointerdown', function(e){
      dragging = true; moved = false;
      var r = petEl.getBoundingClientRect();
      startX = e.clientX; startY = e.clientY; origX = r.left; origY = r.top;
      petEl.classList.add('dragging');
      try{ petEl.setPointerCapture(e.pointerId); }catch(err){}
      e.preventDefault();
    });
    petEl.addEventListener('pointermove', function(e){
      if(!dragging) return;
      var dx = e.clientX - startX, dy = e.clientY - startY;
      if(Math.abs(dx) + Math.abs(dy) > 4) moved = true;
      placePet(origX + dx, origY + dy);
    });
    function endDrag(){
      if(!dragging) return;
      dragging = false;
      petEl.classList.remove('dragging');
      if(!moved){ pigPet(); }
      else {
        var r = petEl.getBoundingClientRect();
        state.settings.petPos = { x: r.left, y: r.top };
        save();
      }
    }
    petEl.addEventListener('pointerup', endDrag);
    petEl.addEventListener('pointercancel', endDrag);
    window.addEventListener('resize', function(){
      if(petEl && petEl.style.left){
        var r = petEl.getBoundingClientRect();
        placePet(r.left, r.top);
      }
    });
    startPigLoop();
  }

  function startPigLoop(){
    if(petRaf) return;
    var last = performance.now();
    function frame(now){
      petRaf = requestAnimationFrame(frame);
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      if(!petEl || !petEl.classList.contains('show')) return;
      var root = document.getElementById('pig-root');
      if(!root) return;
      /* 眨眼 */
      if(!pigState.blinkAt) pigState.blinkAt = now + 1500 + Math.random()*3200;
      if(pigState.blinking > 0){
        pigState.blinking -= dt;
        if(pigState.blinking <= 0){ pigState.blinking = 0; root.classList.remove('blink'); }
      } else if(now > pigState.blinkAt){
        pigState.blinking = 0.12; root.classList.add('blink');
        pigState.blinkAt = now + 1800 + Math.random()*3600;
      }
      /* 跳跃物理（与喂养聪明猪相同思路：初速度 + 重力） */
      if(pigState.jumpV !== 0 || pigState.jumpY !== 0){
        pigState.jumpY += pigState.jumpV * dt;
        pigState.jumpV -= 700 * dt;
        if(pigState.jumpY <= 0){ pigState.jumpY = 0; pigState.jumpV = 0; }
      }
      var happy = now < pigState.happyUntil;
      root.classList.toggle('happy', happy);
      var t = now / 1000;
      var speed = happy ? 4.4 : 2.2;
      var amp = 0.022;
      var br = 1 + Math.sin(t * speed) * amp;
      var bob = Math.sin(t * speed) * (happy ? 4.0 : 2.4);
      var tilt = happy ? Math.sin(t * 8) * 2.2 : Math.sin(t * 1.6) * 0.8;
      var held = petEl.classList.contains('dragging');
      root.style.transform =
        'translate(0px,' + (bob - pigState.jumpY).toFixed(2) + 'px) ' +
        'rotate(' + (held ? 0 : tilt).toFixed(2) + 'deg) ' +
        'scale(' + ((held ? 0.96 : br)).toFixed(4) + ',' + ((held ? 1.04 : (2 - br))).toFixed(4) + ')';
    }
    petRaf = requestAnimationFrame(frame);
  }

  function updatePetVisibility(){
    if(!petEl) return;
    var appVisible = !$('#app').hasAttribute('hidden');
    petEl.classList.toggle('show', appVisible && state.settings.showPet !== false);
  }
  function petSay(text, ms){
    if(!petEl) return;
    var b = $('#pet-bubble', petEl);
    b.textContent = text;
    b.style.marginLeft = '0px';
    b.classList.add('show');
    var br = b.getBoundingClientRect();
    var shift = 0;
    if(br.right > window.innerWidth - 8) shift = -(br.right - (window.innerWidth - 8));
    else if(br.left < 8) shift = 8 - br.left;
    b.style.marginLeft = shift + 'px';
    clearTimeout(petBubbleTimer);
    petBubbleTimer = setTimeout(function(){ b.classList.remove('show'); }, ms || 2400);
  }
  function pigHearts(n){
    if(!petEl) return;
    var r = petEl.getBoundingClientRect();
    for(var i = 0; i < n; i++){
      (function(i){
        var h = document.createElement('span');
        h.className = 'heart-float';
        h.textContent = ['💗','💖','💕','💞'][i % 4];
        h.style.position = 'fixed';
        h.style.left = (r.left + r.width/2 + (Math.random()*50 - 25)) + 'px';
        h.style.top = (r.top + 6 + Math.random()*10) + 'px';
        h.style.animationDelay = (i * 0.09) + 's';
        document.body.appendChild(h);
        setTimeout(function(){ h.remove(); }, 1600);
      })(i);
    }
  }
  function pigPet(){
    var now = Date.now();
    if(now < pigState.lastPet + 900) return;
    pigState.lastPet = now;
    pigState.happyUntil = performance.now() + 2200;
    pigState.jumpV = 150;
    pigHearts(3 + (Math.random() < 0.4 ? 1 : 0));
    playTone(523, 0.12, 0.06);
    setTimeout(function(){ playTone(784, 0.16, 0.05); }, 100);
    if(Math.random() < 0.6) petSay(PIG_LINES[Math.floor(Math.random() * PIG_LINES.length)]);
  }
  function petReaction(ok){
    if(!petEl || !petEl.classList.contains('show')) return;
    var now = performance.now();
    pigState.happyUntil = ok ? now + 1600 : 0;
    if(ok){ pigState.jumpV = 130; pigHearts(2); }
    var lines = ok ? PIG_HAPPY : PIG_SAD;
    petSay(lines[Math.floor(Math.random() * lines.length)], 1800);
  }

  /* ---------- first-use tutorial ---------- */
  var tutStep = 0;
  var TUT_STEPS = [
    { emoji:'📚', title:'欢迎来到你的化学复习小站', text:'这里把你的两本教材做成了 18 章知识笔记，还有 144 道题和详细解析。先花 30 秒看看怎么用吧。', tip:'《普通化学》（第4版）+《定量分析简明教程》（第3版）' },
    { emoji:'🗂️', title:'笔记 · 像 Obsidian 一样翻', text:'底部「笔记」里是知识库：可以搜索、按章节筛选；点进每一章有目录、知识块、相关笔记和反向链接；「知识图谱」能看章节之间的关系。', tip:'正文里带虚线的词可以点，会跳到相关章节。' },
    { emoji:'✍️', title:'刷题：选择题直接判，计算题看解析', text:'选择题、判断题点选项立刻知道对错并看到详细解析；填空、简答、计算题点「查看答案与详细解析」，看完选「会了 ✓」或「不会 ✗」。不会的题自动进错题本。', tip:'每道题右上角 ☆ 可以收藏。' },
    { emoji:'✎', title:'错题本 · 收藏 · 统计', text:'底部「错题」里可以切换「错题本 / 收藏」，支持单题重做和全部重做；「统计」里看已做题数、正确率、连续天数和各章掌握情况。', tip:'首页「今日任务」每天随机 10 题。' },
    { emoji:'⚙️', title:'设置 · 小吉祥物', text:'右上角 ⚙ 可以换主题（默认粉色小猪）、字号、字体，开关聪明猪。聪明猪可以拖拽，点它会跳起来冒爱心。', tip:'所有记录都保存在这台设备的浏览器里。' }
  ];
  function openTutorial(){
    tutStep = 0;
    renderTutorial();
    var ov = document.getElementById('tutorial-overlay');
    if(ov) ov.removeAttribute('hidden');
  }
  function closeTutorial(){
    var ov = document.getElementById('tutorial-overlay');
    if(ov) ov.setAttribute('hidden','');
    if(!state.settings.tutorialSeen){ state.settings.tutorialSeen = true; save(); }
  }
  function renderTutorial(){
    var modal = document.getElementById('tutorial-modal');
    if(!modal) return;
    var s = TUT_STEPS[tutStep];
    var dots = TUT_STEPS.map(function(_, i){ return '<i class="' + (i === tutStep ? 'on' : '') + '"></i>'; }).join('');
    var last = tutStep === TUT_STEPS.length - 1;
    modal.innerHTML =
      '<div class="tut-art">' + s.emoji + '</div>' +
      '<div class="tut-step">' + (tutStep + 1) + ' / ' + TUT_STEPS.length + '</div>' +
      '<h3 class="tut-title">' + s.title + '</h3>' +
      '<p class="tut-text">' + s.text + '</p>' +
      '<div class="tut-tip">' + s.tip + '</div>' +
      '<div class="tut-dots">' + dots + '</div>' +
      '<div class="tut-actions">' +
        (tutStep > 0 ? '<button type="button" class="btn-ghost" id="tut-prev">上一步</button>' : '<button type="button" class="btn-ghost" id="tut-skip">跳过</button>') +
        '<button type="button" class="btn-primary grow" id="tut-next">' + (last ? '开始使用 ✓' : '下一步') + '</button>' +
      '</div>';
    var prev = document.getElementById('tut-prev');
    if(prev) prev.addEventListener('click', function(){ tutStep--; renderTutorial(); });
    var skip = document.getElementById('tut-skip');
    if(skip) skip.addEventListener('click', closeTutorial);
    document.getElementById('tut-next').addEventListener('click', function(){
      if(tutStep < TUT_STEPS.length - 1){ tutStep++; renderTutorial(); }
      else { closeTutorial(); toast('开始复习吧，加油！'); }
    });
  }

  /* ============ boot ============ */
  function boot(){
    applySettings();
    initPet();
    updatePetVisibility();
    var g = greeting();
    $('#cover-greet').textContent = g;
    var d = daysLeft();
    $('#cover-days').textContent = d > 0 ? d : 0;
    if(d <= 0) $('#cover-exam').textContent = '考试已结束，辛苦啦';
    $('#cover-foot').textContent = '共 ' + CHAPTERS.length + ' 章 · ' + ALL.length + ' 道题 · 详细解析 · 知识笔记';

    $('#start-btn').addEventListener('click', function(){
      $('#cover').setAttribute('hidden','');
      $('#app').removeAttribute('hidden');
      updatePetVisibility();
      showView('home');
      if(!state.settings.tutorialSeen) setTimeout(openTutorial, 300);
    });
    $('#back-btn').addEventListener('click', function(){
      if(currentView === 'practice'){
        var chId = session && session.chapterId;
        saveLastPractice();
        session = null;
        if(chId) showView('note', { id: chId });
        else showView(previousView || 'home');
      }else if(currentView === 'note'){
        var pv = (previousView === 'home' || previousView === 'notes' || previousView === 'graph' || previousView === 'wrong' || previousView === 'stats') ? previousView : 'notes';
        showView(pv);
      }else if(currentView === 'graph'){
        showView('notes');
      }else{
        showView('home');
      }
    });
    $$('.navbtn').forEach(function(btn){
      btn.addEventListener('click', function(){ session = null; showView(btn.dataset.tab); });
    });
    $('#gear-btn').addEventListener('click', openSettings);
    $('#overlay').addEventListener('click', function(e){ if(e.target === $('#overlay')) closeOverlay(); });
    var secretBuffer = '';
    function openSecret(){
      closeOverlay();
      openCake();
    }
    function checkSecretHash(){
      if(location.hash === '#' + SECRET_CODE){
        try{ history.replaceState(null, '', location.pathname + location.search); }catch(e){}
        openSecret();
      }
    }
    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape'){
        if(!$('#overlay').hasAttribute('hidden')) closeOverlay();
        if(!$('#cake-overlay').hasAttribute('hidden')) closeCake();
      }
      if(e.ctrlKey || e.metaKey || e.altKey) return;
      var t = e.target || {};
      var tag = (t.tagName || '').toLowerCase();
      if(tag === 'input' || tag === 'textarea' || tag === 'select' || t.isContentEditable) return;
      if(!/^[0-9]$/.test(e.key)){ secretBuffer = ''; return; }
      secretBuffer = (secretBuffer + e.key).slice(-SECRET_CODE.length);
      if(secretBuffer === SECRET_CODE){
        secretBuffer = '';
        openSecret();
      }
    });
    window.addEventListener('hashchange', checkSecretHash);
    checkSecretHash();
  }

  boot();
})();
