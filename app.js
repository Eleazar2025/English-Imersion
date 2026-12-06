(function () {
  "use strict";
  var WEEKS = window.WEEKS.slice().sort(function (a, b) { return a.n - b.n; });
  var DAYS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];
  var DAY_SHORT = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
  var KEY = "roteiro-ingles-v1";
  var TOTAL = WEEKS.length * 7;

  // Estrutura fixa de cada dia da semana: blocos de tempo (somam 20 min)
  var BLOCKS = [
    { title: "Sentence mining + Anki", blocks: [
      [5, "Revisão no Anki", ["Faça os cartões vencidos.", "Fale a resposta em voz alta antes de virar."]],
      [15, "Sentence mining", ["Assista/ouça o recurso do dia.", "Pause nas frases que você entende ~90%.", "Escolha 3-5 frases inteiras e crie cartões (frase + áudio).", "Fale cada frase em voz alta 3 vezes."]]
    ]},
    { title: "Shadowing + chorusing", blocks: [
      [3, "Aquecimento", ["Escute o trecho (30-60 s) 2 vezes lendo a transcrição.", "Marque palavras difíceis."]],
      [14, "Shadowing / chorusing", ["Fale junto com o áudio (atraso de ~1 s) 5 vezes.", "Depois, repita em coro (chorusing) a frase mais difícil 5-10 vezes.", "Grave a si mesmo e compare."]],
      [3, "Revisão", ["Anote 2 sons ou palavras para melhorar.", "Crie 1 cartão do trecho."]]
    ]},
    { title: "Leitura técnica ativa", blocks: [
      [5, "Revisão no Anki", ["Faça os cartões vencidos."]],
      [15, "Leitura ativa", ["Leia o texto do dia sem traduzir tudo.", "Sublinhe 3-5 frases úteis.", "Resuma em voz alta em 3 frases.", "Crie cartões das melhores frases."]]
    ]},
    { title: "Speaking com IA (roleplay)", blocks: [
      [2, "Preparação", ["Defina o cenário e seu papel.", "Peça: 'corrija só ao final'."]],
      [16, "Conversa por voz", ["Converse sem parar para consultar. Se travar, descreva com outras palavras.", "Anote no caderno de lacunas o que você quis dizer e não conseguiu."]],
      [2, "Feedback", ["Peça à IA os 3 erros mais frequentes.", "Crie 1 cartão com a correção."]]
    ]},
    { title: "Interação com conteúdo", blocks: [
      [5, "Revisão no Anki", ["Faça os cartões vencidos."]],
      [15, "Interação ativa", ["Reassista um trecho que você já viu.", "Pause e responda às personagens ou ao apresentador em voz alta.", "Dê sua opinião, faça perguntas e anote as lacunas.", "Pesquise como dizer o que faltou."]]
    ]},
    { title: "Escrita ativa + correção por IA", blocks: [
      [15, "Escrita", ["Escreva o texto do dia sem consultar tradutor.", "Use a gramática e o vocabulário da semana.", "Envie para a IA corrigir."]],
      [5, "Revisão das correções", ["Peça os 3 erros mais frequentes.", "Reescreva as frases erradas e crie cartões."]]
    ]},
    { title: "Revisão + fala livre", blocks: [
      [5, "Revisão no Anki", ["Faça os cartões vencidos."]],
      [5, "Gravação", ["Grave a fala livre do dia (2 min) sem pausas longas."]],
      [5, "Comparação", ["Ouça e compare com a gravação anterior.", "Anote 1 melhoria e 1 ponto fraco."]],
      [5, "Barril", ["Reabasteça o barril com 5-10 itens da semana seguinte.", "Marque o que já usou."]]
    ]}
  ];

  var state = load();

  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.done) return s; } catch (e) {}
    return { done: {}, theme: null, open: null };
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function id(w, d) { return "w" + w + "d" + d; }
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return {"&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;"}[c]; }); }

  function link(q, kind) {
    if (!q || kind === "tool") return "";
    if (kind === "yt") return "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
    return "https://www.google.com/search?q=" + encodeURIComponent(q);
  }
  function parseVocab(str) {
    return str.split("|").map(function (p) { var i = p.indexOf("="); return [p.slice(0, i).trim(), p.slice(i + 1).trim()]; });
  }
  function vocabCount(w) {
    return Object.keys(w.vocab).reduce(function (n, k) { return n + parseVocab(w.vocab[k]).length; }, 0);
  }
  function doneCount() { return Object.keys(state.done).filter(function (k) { return state.done[k]; }).length; }

  function streak() {
    var dates = {};
    Object.keys(state.done).forEach(function (k) { if (state.done[k]) dates[state.done[k]] = true; });
    var d = new Date(), n = 0;
    function fmt(x) { return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); }
    if (!dates[fmt(d)]) d.setDate(d.getDate() - 1);
    while (dates[fmt(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function today() { var x = new Date(); return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); }

  // ---------- Render ----------
  var PHASES = [
    { p: 1, from: 1, to: 12, name: "Fase 1 · Fundação", sub: "Semanas 1 a 12 · B1 → B1+" },
    { p: 2, from: 13, to: 24, name: "Fase 2 · Fluxo", sub: "Semanas 13 a 24 · B2 → B2+" }
  ];
  function phaseOf(n) { return n <= 12 ? 1 : 2; }

  function render() {
    var root = $("#weeks");
    root.innerHTML = PHASES.map(function (ph) {
      var ws = WEEKS.filter(function (w) { return w.n >= ph.from && w.n <= ph.to; });
      if (!ws.length) return "";
      return '<div class="phase-head"><div><h2>' + ph.name + '</h2><small>' + ph.sub + '</small></div>' +
        '<span class="phase-prog" data-p="' + ph.p + '"></span></div>' + ws.map(weekHTML).join("");
    }).join("");
    updateProgress();
  }

  function weekHTML(w) {
    var n = 0;
    for (var i = 0; i < 7; i++) if (state.done[id(w.n, i)]) n++;
    var open = state.open === w.n;
    var vc = vocabCount(w);
    return '<section class="week' + (open ? " open" : "") + (n === 7 ? " complete" : "") + '" data-w="' + w.n + '">' +
      '<button class="week-head" data-act="toggle"><span class="w-emoji">' + w.emoji + '</span>' +
      '<span class="w-title"><small>Semana ' + w.n + '</small><b>' + esc(w.theme) + '</b></span>' +
      '<span class="w-mini">' + n + '/7<div class="mini-bar"><i style="width:' + (n / 7 * 100) + '%"></i></div></span>' +
      '<span class="chev">▶</span></button>' +
      '<div class="week-body">' + (open ? weekBody(w, vc) : "") + '</div></section>';
  }

  function weekBody(w, vc) {
    var vocab = Object.keys(w.vocab).map(function (cat) {
      return '<div class="vcat" data-cat>' + esc(cat) + '</div><div class="vgrid">' +
        parseVocab(w.vocab[cat]).map(function (p) {
          return '<div class="vitem"><span class="en">' + esc(p[0]) + '</span><span class="pt">' + esc(p[1]) + '</span></div>';
        }).join("") + '</div>';
    }).join("");
    var res = w.resources.map(function (r) {
      var href = link(r.q, r.kind);
      var inner = '<b>' + esc(r.name) + '</b><span class="tag">' + esc(r.type) + '</span><small>' + esc(r.note) + '</small>';
      return href ? '<a href="' + href + '" target="_blank" rel="noopener">' + inner + '</a>' : '<div class="r">' + inner + '</div>';
    }).join("");
    var days = w.days.map(function (d, i) {
      var done = !!state.done[id(w.n, i)];
      return '<div class="day' + (done ? " done" : "") + '" data-d="' + i + '" data-act="day">' +
        '<input type="checkbox" data-act="check" aria-label="Concluir ' + DAYS[i] + '"' + (done ? " checked" : "") + '>' +
        '<span class="d-name">' + DAY_SHORT[i] + '</span>' +
        '<span class="d-info"><b>' + esc(BLOCKS[i].title) + '</b><small>' + esc(d[1]) + '</small></span>' +
        '<span class="d-min">⏱ 20 min</span></div>';
    }).join("");
    return '<div class="goal"><b>Objetivo da semana:</b> ' + esc(w.goal) + '</div>' +
      '<h3>📘 Gramática: ' + esc(w.grammar.title) + '</h3><div class="grammar"><p>' + esc(w.grammar.explain) + '</p><ul>' +
      w.grammar.examples.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join("") + '</ul></div>' +
      '<h3>🗂️ Vocabulário <span class="vcount">(' + vc + ' itens)</span></h3>' +
      '<div class="vocab-tools"><input type="search" placeholder="Buscar palavra ou tradução…" data-act="search">' +
      '<label><input type="checkbox" data-act="hidept"> Ocultar tradução (autoteste)</label></div>' +
      '<div class="vocab">' + vocab + '</div>' +
      '<h3>🎧 Recursos e conteúdos</h3><div class="res">' + res + '</div>' +
      '<h3>📅 Dias da semana</h3><div class="days">' + days + '</div>';
  }

  function updateProgress() {
    var n = doneCount(), pct = Math.round(n / TOTAL * 100);
    $("#pctText").textContent = pct + "%";
    $("#countText").textContent = n + " de " + TOTAL + " dias";
    var s = streak();
    $("#streakText").textContent = "🔥 " + s + (s === 1 ? " dia seguido" : " dias seguidos");
    $("#barFill").style.width = pct + "%";
    $("#bar").setAttribute("aria-valuenow", pct);
    PHASES.forEach(function (ph) {
      var el = $('.phase-prog[data-p="' + ph.p + '"]'); if (!el) return;
      var ws = WEEKS.filter(function (w) { return w.n >= ph.from && w.n <= ph.to; });
      var c = 0; ws.forEach(function (w) { for (var i = 0; i < 7; i++) if (state.done[id(w.n, i)]) c++; });
      el.textContent = c + "/" + ws.length * 7 + " dias · " + Math.round(c / (ws.length * 7) * 100) + "%";
    });
  }

  // ---------- Interação ----------
  function setDone(w, d, val) {
    var k = id(w, d);
    if (val) state.done[k] = today(); else delete state.done[k];
    save();
    var open = state.open;
    var sec = $('.week[data-w="' + w + '"]');
    var scroll = window.scrollY;
    var vs = sec && $("input[data-act=search]", sec), hp = sec && $("input[data-act=hidept]", sec);
    var vsv = vs ? vs.value : "", hpv = hp ? hp.checked : false;
    sec.outerHTML = weekHTML(WEEKS.filter(function (x) { return x.n === w; })[0]);
    var ns = $('.week[data-w="' + w + '"]');
    var nvs = $("input[data-act=search]", ns), nhp = $("input[data-act=hidept]", ns);
    if (nvs) { nvs.value = vsv; filterVocab(ns, vsv); }
    if (nhp) { nhp.checked = hpv; ns.classList.toggle("hide-pt", hpv); }
    window.scrollTo(0, scroll);
    updateProgress();
    if (val) {
      var n = 0; for (var i = 0; i < 7; i++) if (state.done[id(w, i)]) n++;
      toast(n === 7 ? "🎉 Semana " + w + " concluída!" : "✔ Dia concluído");
    }
  }

  function filterVocab(sec, q) {
    q = q.trim().toLowerCase();
    var items = sec.querySelectorAll(".vitem");
    Array.prototype.forEach.call(items, function (it) {
      it.classList.toggle("hidden", q && it.textContent.toLowerCase().indexOf(q) === -1);
    });
    Array.prototype.forEach.call(sec.querySelectorAll(".vgrid"), function (g) {
      var any = g.querySelector(".vitem:not(.hidden)");
      g.classList.toggle("hidden", !any);
      if (g.previousElementSibling) g.previousElementSibling.classList.toggle("hidden", !any);
    });
  }

  function openDay(w, d) {
    var W = WEEKS.filter(function (x) { return x.n === w; })[0];
    var day = W.days[d], B = BLOCKS[d];
    var done = !!state.done[id(w, d)];
    var href = link(day[2], day[3]);
    var total = B.blocks.reduce(function (s, b) { return s + b[0]; }, 0);
    var html = '<div class="p-top"><div><small>Semana ' + w + ' · ' + esc(W.theme) + '</small><h2>' + DAYS[d] + ': ' + esc(B.title) + '</h2></div>' +
      '<button class="p-close" data-act="close" aria-label="Fechar">✕</button></div>' +
      '<div class="p-today"><b>O que estudar hoje</b><br>' + esc(day[0]) + '</div>' +
      '<div class="p-res"><span><b>Recurso:</b> ' + esc(day[1]) + '</span>' +
      (href ? '<a class="btn alt" href="' + href + '" target="_blank" rel="noopener">Abrir busca ↗</a>' : '') + '</div>' +
      '<h3>⏱ Cronograma (' + total + ' min)</h3><ul class="blocks">' +
      B.blocks.map(function (b) {
        return '<li><div class="bt"><span>' + esc(b[1]) + '</span><span>' + b[0] + ' min</span></div><ol>' +
          b[2].map(function (s) { return '<li>' + esc(s) + '</li>'; }).join("") + '</ol></li>';
      }).join("") + '</ul>' +
      '<div class="p-total">Total: ' + total + ' min</div>' +
      '<div class="tip">💡 Tempos mortos: hoje, ouça/assista conteúdo fácil do barril (tema: ' + esc(W.theme) + ') no deslocamento ou cozinhando, sem estudar, só consumir.</div>' +
      '<div class="p-actions"><button class="btn ' + (done ? "alt" : "ok") + '" data-act="finish" data-w="' + w + '" data-d="' + d + '">' + (done ? "Desmarcar como concluído" : "✔ Marcar como concluído") + '</button>' +
      '<button class="btn alt" data-act="close">Fechar</button></div>';
    var p = $("#panel");
    p.innerHTML = html; p.hidden = false; $("#overlay").hidden = false;
    p.scrollTop = 0;
    document.body.style.overflow = "hidden";
  }
  function closePanel() { $("#panel").hidden = true; $("#overlay").hidden = true; document.body.style.overflow = ""; }

  var toastTimer;
  function toast(msg) {
    var t = $("#toast"); t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; }, 2000);
  }

  // Eventos (delegação)
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-act]");
    var sec = e.target.closest(".week");
    if (e.target.classList && e.target.classList.contains("pt") && sec && sec.classList.contains("hide-pt")) {
      e.target.classList.toggle("show"); return;
    }
    if (!el) return;
    var act = el.getAttribute("data-act");
    if (act === "toggle") {
      var w = +sec.getAttribute("data-w");
      state.open = state.open === w ? null : w; save();
      var wasOpen = state.open === w;
      render();
      if (wasOpen) { var s = $('.week[data-w="' + w + '"]'); if (s) s.scrollIntoView({ block: "start", behavior: "smooth" }); }
    } else if (act === "check") {
      var dayEl = el.closest(".day");
      setDone(+sec.getAttribute("data-w"), +dayEl.getAttribute("data-d"), el.checked);
    } else if (act === "day") {
      openDay(+sec.getAttribute("data-w"), +el.getAttribute("data-d"));
    } else if (act === "close") {
      closePanel();
    } else if (act === "finish") {
      var w2 = +el.getAttribute("data-w"), d2 = +el.getAttribute("data-d");
      var was = !!state.done[id(w2, d2)];
      closePanel();
      setDone(w2, d2, !was);
    }
  });
  $("#overlay").addEventListener("click", closePanel);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closePanel(); });
  document.addEventListener("input", function (e) {
    var el = e.target;
    if (el.getAttribute && el.getAttribute("data-act") === "search") filterVocab(el.closest(".week"), el.value);
  });
  document.addEventListener("change", function (e) {
    var el = e.target;
    if (el.getAttribute && el.getAttribute("data-act") === "hidept") el.closest(".week").classList.toggle("hide-pt", el.checked);
  });

  // Tema
  function applyTheme(t) {
    if (!t) t = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t);
  }
  applyTheme(state.theme);
  $("#btnTheme").addEventListener("click", function () {
    var cur = document.documentElement.getAttribute("data-theme");
    state.theme = cur === "light" ? "dark" : "light"; applyTheme(state.theme); save();
  });

  // Menu / backup
  $("#btnMenu").addEventListener("click", function () { var m = $("#menu"); m.hidden = !m.hidden; });
  $("#btnExport").addEventListener("click", function () {
    var blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = "progresso-ingles-" + today() + ".json"; a.click(); URL.revokeObjectURL(a.href);
  });
  $("#fileImport").addEventListener("change", function (e) {
    var f = e.target.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var s = JSON.parse(r.result);
        if (!s || typeof s.done !== "object") throw new Error("formato");
        state = { done: s.done, theme: s.theme || state.theme, open: null }; save(); render(); toast("Progresso importado");
      } catch (err) { alert("Arquivo inválido."); }
    };
    r.readAsText(f); e.target.value = "";
  });
  $("#btnReset").addEventListener("click", function () {
    if (confirm("Apagar todo o progresso? Isso não pode ser desfeito.")) {
      state.done = {}; state.open = null; save(); render(); toast("Progresso apagado");
    }
  });

  render();
})();
