/* ==========================================================
   LIT · Learn Invest Token — lógica da SPA
   Trilha completa: cadastro → entrada + notificação → sondagem com a Lina
     → Etapa 1 Token → Etapa 2 Cotas e Registros → Etapa 3 Carteira e Riscos.
   Cada etapa: vídeo do Jason → 3 perguntas → M = média → libera / stories / rever.
   Todo o texto vem de data/conteudo.js (window.CONTEUDO).
   Vídeos e stories reais (opcionais): videosJason/<n>.mp4 e storiesLina/<n>.mp4|jpg|png.
   ========================================================== */
(function () {
  'use strict';

  const C = window.CONTEUDO;
  const KEY = 'mpii-glina-2026-v8';
  const app = document.getElementById('app');
  const camada = document.getElementById('camada');
  const toastEl = document.getElementById('toast');

  /* ---------------- utilitários ---------------- */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));
  const conceito = (id) => C.conceitos.find((c) => c.id === id);
  const perfilInv = (id) => C.perfisInvestidor.find((p) => p.id === id) || C.perfisInvestidor[0];
  const ETAPAS = C.etapas;
  const TODAS = ETAPAS.reduce((a, e) => a.concat(e.perguntas), []);
  const pergunta = (qid) => TODAS.find((q) => q.id === qid);
  const etapaDe = (qid) => ETAPAS.findIndex((e) => e.perguntas.some((q) => q.id === qid));
  const videoDe = (e) => ETAPAS[e].video;
  const opcao = (q, id) => q.opcoes.find((o) => o.id === id);
  const B = C.botoes;
  const F = C.fimEtapa;
  const A = C.avaliacao;
  const PASTA_V = (C.midia && C.midia.pastaVideos) || 'videosJason';
  const PASTA_S = (C.midia && C.midia.pastaStories) || 'storiesLina';

  function primeiroNome() { return ((S.user && S.user.nome) || '').trim().split(/\s+/)[0] || ''; }
  /* Gênero do usuário: as falas usam {masc|fem} (ex.: "Seja {bem-vindo|bem-vinda}!").
     Sem gênero salvo (contas antigas), vale o masculino. */
  const feminino = () => !!(S.user && S.user.genero === 'f');
  function fmt(t) {
    return String(t)
      .replace(/\{nome\}/g, primeiroNome())
      .replace(/\{perfil\}/g, () => { if (!S.user || !S.user.perfil) return ''; const p = perfilInv(S.user.perfil); return (feminino() && p.nomeFeminino) || p.nome; })
      .replace(/\{([^{}|]*)\|([^{}|]*)\}/g, (_, m, f) => (feminino() ? f : m));
  }
  /* aceita uma fala ou uma lista de falas (cada item vira um balão) */
  const falas = (x) => [].concat(x || []).filter(Boolean).map(txt);
  const nomePerfil = (p) => (feminino() && p.nomeFeminino) || p.nome;

  const ICON = {
    home: '<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 3.2 2.6 15.1a1.3 1.3 0 0 0 1.7 1.9L16 6.6 27.7 17a1.3 1.3 0 0 0 1.7-1.9L16 3.2z"/><path d="M6.5 16.4 16 8l9.5 8.4V28a1 1 0 0 1-1 1h-5.3v-7.6h-6.4V29H7.5a1 1 0 0 1-1-1V16.4z"/><rect x="6.6" y="5" width="2.6" height="6" rx="1.1"/></svg>',
    direct: '<svg viewBox="0 0 32 32" fill="currentColor"><path d="M13.5 4C7.7 4 3 7.9 3 12.7c0 2.7 1.5 5.2 3.9 6.8l-1.3 4.1 4.9-2.6c1 .2 2 .4 3 .4 5.8 0 10.5-3.9 10.5-8.7S19.3 4 13.5 4z"/><path d="M26.3 11.5c.1.4.1.8.1 1.2 0 5.6-5.4 10-11.9 10.2 1.8 2.3 5 3.8 8.5 3.8.8 0 1.6-.1 2.4-.3l4.2 2.3-1.1-3.6c2-1.4 3.2-3.4 3.2-5.6 0-3.2-2.2-6-5.4-7.6z" opacity=".85"/><circle cx="9" cy="12.7" r="1.6" fill="#000"/><circle cx="13.5" cy="12.7" r="1.6" fill="#000"/><circle cx="18" cy="12.7" r="1.6" fill="#000"/></svg>',
    perfil: '<svg viewBox="0 0 32 32" fill="none"><defs><linearGradient id="lit-grad" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#0398B0"/><stop offset="1" stop-color="#7AD75A"/></linearGradient></defs><circle cx="16" cy="16" r="13.5" stroke="url(#lit-grad)" stroke-width="3"/><circle cx="16" cy="12.5" r="4.2" stroke="currentColor" stroke-width="1.8"/><path d="M8.6 25c.8-4 3.8-6.4 7.4-6.4s6.6 2.4 7.4 6.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
    prev: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 5h2v14H6zM20 5v14L9 12z"/></svg>',
    next: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M16 5h2v14h-2zM4 5v14l11-7z"/></svg>',
    cc: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10.5 10.2a2.2 2.2 0 1 0 0 3.6M17 10.2a2.2 2.2 0 1 0 0 3.6" stroke-linecap="round"/></svg>',
    som: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
    mudo: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>'
  };

  /* ==========================================================
     MÍDIAS REAIS (opcionais) — procuradas nas pastas ao abrir o app
       videosJason/<n>.mp4  (capa opcional: <n>.jpg ou <n>.png)
       storiesLina/<n>.mp4  ou  <n>.jpg / <n>.png / <n>.jpeg
     Se um arquivo não existir, o app usa o placeholder do conteudo.js.
     ========================================================== */
  const MIDIA = { videos: {}, capas: {}, stories: {} };

  function sondarVideo(src) {
    return new Promise((res) => {
      const v = document.createElement('video');
      let feito = false;
      const fim = (r) => { if (feito) return; feito = true; v.removeAttribute('src'); try { v.load(); } catch (e) { /* ignora */ } res(r); };
      v.preload = 'metadata';
      v.muted = true;
      v.addEventListener('loadedmetadata', () => fim({ tipo: 'video', src, dur: v.duration }));
      v.addEventListener('error', () => fim(null));
      setTimeout(() => fim(null), 8000);
      v.src = src;
    });
  }
  function sondarImagem(src) {
    return new Promise((res) => {
      const i = new Image();
      i.onload = () => res({ tipo: 'imagem', src });
      i.onerror = () => res(null);
      i.src = src;
    });
  }
  async function primeiroQueExiste(tentativas) {
    for (const t of tentativas) { const r = await t(); if (r) return r; }
    return null;
  }
  function sondarMidias() {
    const jobs = [];
    ETAPAS.forEach((et) => {
      const n = et.video.numero;
      jobs.push(sondarVideo(`${PASTA_V}/${n}.mp4`).then((r) => { if (r) MIDIA.videos[n] = r; }));
      // capa: "capa" do vídeo no conteudo.js, ou videosJason/<n>.jpg | .jpeg | .png | .webp
      const capas = [];
      if (et.video.capa) capas.push(() => sondarImagem(et.video.capa));
      ['jpg', 'jpeg', 'png', 'webp'].forEach((x) => capas.push(() => sondarImagem(`${PASTA_V}/${n}.${x}`)));
      jobs.push(primeiroQueExiste(capas).then((r) => { if (r) MIDIA.capas[n] = r.src; }));
    });
    TODAS.forEach((q) => {
      const n = q.numero;
      jobs.push(primeiroQueExiste([
        () => sondarVideo(`${PASTA_S}/${n}.mp4`),
        () => sondarImagem(`${PASTA_S}/${n}.jpg`),
        () => sondarImagem(`${PASTA_S}/${n}.png`),
        () => sondarImagem(`${PASTA_S}/${n}.jpeg`)
      ]).then((r) => { if (r) MIDIA.stories[String(n)] = r; }));
    });
    jobs.push(carregarPosts());
    jobs.push(carregarMemes());
    return Promise.all(jobs);
  }
  const temVideoReal = (e) => !!MIDIA.videos[videoDe(e).numero];
  function fmtDur(s) { s = Math.round(s || 0); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }
  function duracaoVideo(e) { const m = MIDIA.videos[videoDe(e).numero]; return m && isFinite(m.dur) ? fmtDur(m.dur) : videoDe(e).duracaoPrevista; }
  function estiloCapa(e) { const c = MIDIA.capas[videoDe(e).numero]; return c ? ` style="background:#000 center / cover no-repeat url('${esc(c)}')"` : ''; }
  /* sem imagem de capa, mas com vídeo real: a capa é o quadro do vídeo no segundo "capaSegundo" */
  function quadroCapa(e) {
    const v = videoDe(e);
    const m = MIDIA.videos[v.numero];
    if (MIDIA.capas[v.numero] || !m) return '';
    const seg = Number(v.capaSegundo) >= 0 ? Number(v.capaSegundo) : 1;
    return `<video class="thumb-frame" muted playsinline preload="metadata" src="${esc(m.src)}#t=${seg}" aria-hidden="true" tabindex="-1"></video>`;
  }
  const capaComTexto = (e) => videoDe(e).capaComTexto !== false;

  /* ==========================================================
     POSTS ADICIONAIS — postsAdicionais/<subpasta>/ com a mídia (imagens/vídeos) e um info.txt
     (nome, usuario, foto, tags, curtidas, quando + legenda). No site publicado a lista de
     subpastas vem de postsAdicionais/indice.js (gerado por publicacao/atualizar-posts.ps1);
     num servidor local com listagem de pastas (python -m http.server) é lida direto.
     ========================================================== */
  const PA = C.postsAdicionais || {};
  const PASTA_P = PA.pasta || 'postsAdicionais';
  const EXT_IMG = /\.(jpe?g|png|webp|gif|svg)$/i;
  const EXT_VID = /\.(mp4|webm|mov|m4v)$/i;
  let POSTS = [];
  const semAcento = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const normTag = (t) => semAcento(t).toLowerCase().replace(/^#/, '').replace(/[^a-z0-9_]/g, '');
  const caminhoPost = (pasta, rel) => `${PASTA_P}/${encodeURIComponent(pasta)}/${String(rel).split('/').map((p) => (p === '..' || p === '.' ? p : encodeURIComponent(p))).join('/')}`;

  function lerInfo(txt) {
    const o = {};
    const linhas = String(txt || '').replace(/^\uFEFF/, '').split(/\r?\n/);
    let i = 0;
    for (; i < linhas.length; i++) {
      const l = linhas[i];
      if (!l.trim()) { i++; break; }
      const m = l.match(/^\s*([A-Za-zÀ-ÿ ]{2,20}?)\s*:\s*(.*)$/);
      if (!m) break;                           // não é "chave: valor" → a legenda começa aqui
      o[normTag(m[1])] = m[2].trim();
    }
    const resto = linhas.slice(i).join('\n').trim();
    o.legenda = [o.legenda || '', resto].filter(Boolean).join('\n');
    return o;
  }
  function montarPost(item) {
    const pasta = item.pasta;
    const info = lerInfo(item.info);
    const arqs = (item.arquivos || []).slice().sort((a, b) => a.localeCompare(b, 'pt-BR', { numeric: true }));
    const base = (f) => f.replace(/\.[^.]+$/, '').toLowerCase();
    const fotoArq = info.foto || arqs.find((f) => base(f) === 'perfil' && EXT_IMG.test(f));
    const capaArq = arqs.find((f) => base(f) === 'capa' && EXT_IMG.test(f));
    const midias = arqs
      .filter((f) => f !== fotoArq && f !== capaArq && (EXT_IMG.test(f) || EXT_VID.test(f)))
      .map((f) => ({ tipo: EXT_VID.test(f) ? 'video' : 'imagem', src: caminhoPost(pasta, f) }));
    if (!midias.length && !info.legenda) return null;
    const tags = new Set();
    String(info.tags || '').split(/[\s,;]+/).map(normTag).filter(Boolean).forEach((t) => tags.add(t));
    (info.legenda.match(/#[\wÀ-ÿ]+/g) || []).map(normTag).filter(Boolean).forEach((t) => tags.add(t));
    const nome = info.nome || info.perfil || pasta;
    return {
      id: pasta,
      nome,
      usuario: info.usuario ? (info.usuario.startsWith('@') ? info.usuario : '@' + info.usuario) : '',
      verificado: /^(sim|s|true|1)$/i.test(info.verificado || ''),
      foto: fotoArq ? caminhoPost(pasta, fotoArq) : '',
      capa: capaArq ? caminhoPost(pasta, capaArq) : '',
      capaSegundo: parseFloat(String(info.capasegundo || '').replace(',', '.')) >= 0 ? parseFloat(String(info.capasegundo).replace(',', '.')) : 0.5,
      curtidas: parseInt(String(info.curtidas || '').replace(/\D/g, ''), 10) || 0,
      quando: info.quando || '',
      legenda: info.legenda,
      tags: Array.from(tags),
      midias
    };
  }
  /* servidor local com listagem de pastas: lê as subpastas na hora (sem precisar gerar o índice) */
  async function listarPasta(url) {
    const r = await fetch(url, { cache: 'no-store' });
    if (!r.ok || !/text\/html/.test(r.headers.get('content-type') || '')) return null;
    const html = await r.text();
    if (!/Directory listing|Index of/i.test(html)) return null;
    return Array.from(html.matchAll(/href="([^"?#]+)"/g)).map((m) => decodeURIComponent(m[1])).filter((h) => !/^(\/|\.\.|https?:)/.test(h));
  }
  async function postsDaListagem() {
    try {
      const raiz = await listarPasta(`${PASTA_P}/`);
      if (!raiz) return null;
      const pastas = raiz.filter((h) => h.endsWith('/') && !/^[_.]/.test(h)).map((h) => h.slice(0, -1));
      return await Promise.all(pastas.map(async (pasta) => {
        const arquivos = ((await listarPasta(`${PASTA_P}/${encodeURIComponent(pasta)}/`)) || []).filter((f) => !f.endsWith('/'));
        let info = '';
        if (arquivos.includes('info.txt')) { try { info = await (await fetch(caminhoPost(pasta, 'info.txt'), { cache: 'no-store' })).text(); } catch (e) { /* sem info */ } }
        return { pasta, arquivos, info };
      }));
    } catch (e) { return null; }
  }
  async function carregarPosts() {
    let lista = Array.isArray(window.POSTS_ADICIONAIS) ? window.POSTS_ADICIONAIS : [];
    if (/^https?:$/.test(location.protocol)) { const dev = await postsDaListagem(); if (dev) lista = dev; }
    POSTS = lista.filter((x) => x && x.pasta && !/^[_.]/.test(x.pasta)).map(montarPost).filter(Boolean);
  }

  /* ---------------- MEMES: arquivos soltos em memes/ (índice em memes/indice.js) ---------------- */
  const PM = C.memes || {};
  const PASTA_M = PM.pasta || 'memes';
  let MEMES = [];
  const caminhoMeme = (rel) => `${PASTA_M}/${String(rel).split('/').map((p) => (p === '..' || p === '.' ? p : encodeURIComponent(p))).join('/')}`;
  async function memesDaListagem() {
    try {
      const arqs = await listarPasta(`${PASTA_M}/`);
      if (!arqs) return null;
      const files = arqs.filter((f) => !f.endsWith('/'));
      return await Promise.all(files.filter((f) => EXT_IMG.test(f) || EXT_VID.test(f)).map(async (arquivo) => {
        const txt = arquivo.replace(/\.[^.]+$/, '') + '.txt';
        let info = '';
        if (files.includes(txt)) { try { info = await (await fetch(caminhoMeme(txt), { cache: 'no-store' })).text(); } catch (e) { /* sem legenda */ } }
        return { arquivo, info };
      }));
    } catch (e) { return null; }
  }
  function montarMeme(item) {
    const pf = PM.perfil || {};
    const info = lerInfo(item.info);
    const h = hashTxt(item.arquivo);
    const quandos = PM.quando && PM.quando.length ? PM.quando : ['1 h'];
    const usuario = info.usuario || pf.usuario || '';
    return {
      id: 'meme-' + item.arquivo,
      meme: true,
      nome: info.nome || pf.nome || 'Memes',
      usuario: usuario ? (usuario.startsWith('@') ? usuario : '@' + usuario) : '',
      verificado: /^(sim|s|true|1)$/i.test(info.verificado || ''),
      foto: info.foto ? caminhoMeme(info.foto) : (pf.foto || ''),
      capa: '',
      capaSegundo: 0.5,
      curtidas: parseInt(String(info.curtidas || '').replace(/\D/g, ''), 10) || (900 + (h % 8800)),
      quando: info.quando || quandos[h % quandos.length],
      legenda: info.legenda || '',
      tags: [],
      midias: [{ tipo: EXT_VID.test(item.arquivo) ? 'video' : 'imagem', src: caminhoMeme(item.arquivo) }]
    };
  }
  async function carregarMemes() {
    let lista = Array.isArray(window.MEMES_ADICIONAIS) ? window.MEMES_ADICIONAIS : [];
    if (/^https?:$/.test(location.protocol)) { const dev = await memesDaListagem(); if (dev) lista = dev; }
    MEMES = lista.filter((x) => x && x.arquivo && !/^[_.]/.test(x.arquivo)).map(montarMeme);
  }
  /* ordem embaralhada, fixa para cada participante */
  const memesDoFeed = () => MEMES.slice().sort((a, b) => hashTxt((S.participante || '') + a.id) - hashTxt((S.participante || '') + b.id));
  const postPorId = (id) => POSTS.find((x) => x.id === id) || MEMES.find((x) => x.id === id);
  /* vídeos do Jason também podem ser curtidos: id "jason-N" em S.curtidas */
  const likeJason = (e) => ({ id: `jason-${e}`, curtidas: 1800 + (hashTxt(`jason-${e}`) % 6400) });
  const likePorId = (id) => { const m = /^jason-(\d+)$/.exec(id || ''); return m ? likeJason(Number(m[1])) : postPorId(id); };
  function htmlAcoesJason(e) {
    const l = likeJason(e);
    const curtido = !!(S.curtidas && S.curtidas[l.id]);
    const total = l.curtidas + (curtido ? 1 : 0);
    return `<div class="pa-acoes"><button class="pa-like ${curtido ? 'on' : ''}" data-acao="curtir" data-post="${l.id}" aria-pressed="${curtido}" aria-label="Curtir">${curtido ? '♥' : '♡'}</button><span class="pa-n">${fmtNum(total)} curtidas</span></div>`;
  }

  /* nível atual (0–100) do usuário numa competência: desafio final > última tentativa da etapa > diagnóstico */
  function nivelCompetencia(cid) {
    const c = C.competencias.find((x) => x.id === cid);
    if (!c) return null;
    if (S.resultadoFinal) { const r = S.resultadoFinal.competencias.find((x) => x.id === cid); if (r && r.final !== null && r.final !== undefined) return r.final; }
    const res = S.etapas[c.etapa].resultados;
    if (res.length) return res[res.length - 1].M;
    const dq = DIAG.find((x) => x.competencia === cid);
    const dr = dq && S.diagnostico.respostas[dq.id];
    const o = dr && opcao(dq, dr);
    return o ? o.pontos * 50 : null;
  }
  function competenciaDaTag(t) {
    const mapa = PA.tags || {};
    if (mapa[t]) return mapa[t];
    const c = C.competencias.find((x) => x.id === t || normTag(x.nome) === t);
    return c ? c.id : null;
  }
  function hashTxt(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0); }
  function pontuarPost(p) {
    const comps = Array.from(new Set(p.tags.map(competenciaDaTag).filter(Boolean)));
    const geral = PA.pesoGeral !== undefined ? PA.pesoGeral : 35;
    const precisa = comps.length
      ? Math.max(...comps.map((cid) => { const n = nivelCompetencia(cid); return n === null ? 50 : 100 - n; }))
      : geral;
    const sorte = hashTxt((S.participante || '') + '|' + p.id) % 15;   // varia a ordem entre pessoas, estável para cada uma
    return precisa + sorte;
  }
  function postsRecomendados() {
    const max = PA.maximoNoFeed || 15;
    return POSTS.map((p) => ({ p, s: pontuarPost(p) })).sort((a, b) => b.s - a.s).slice(0, max).map((x) => x.p);
  }

  /* ordem do feed (Home e Reels): cada vídeo do Jason seguido de 2 posts recomendados, o resto depois;
     memes entram um a cada "aCada" itens, sem critério de recomendação.
     Itens: { e } = vídeo do Jason da etapa e · { p } = post adicional ou meme */
  function itensDoFeed() {
    const jason = [];
    for (let e = ETAPAS.length - 1; e >= 0; e--) if (S.etapas[e].videoLiberado) jason.push({ e });
    const extras = postsRecomendados().map((p) => ({ p }));
    const conteudo = [];
    jason.forEach((j) => { conteudo.push(j); conteudo.push(...extras.splice(0, 2)); });
    conteudo.push(...extras);
    const memes = memesDoFeed().map((p) => ({ p }));
    const aCada = Math.max(1, PM.aCada || 3);
    const lista = [];
    conteudo.forEach((it, i) => { lista.push(it); if ((i + 1) % aCada === 0 && memes.length) lista.push(memes.shift()); });
    if (!conteudo.length) lista.push(...memes);
    return lista;
  }

  const fmtNum = (n) => (n >= 1e6 ? (n / 1e6).toFixed(1).replace('.0', '') + ' mi' : n >= 1e4 ? Math.round(n / 1000) + ' mil' : n.toLocaleString('pt-BR'));
  function legendaRica(t) { return esc(t).replace(/(^|\s)(#[\wÀ-ÿ]+)/g, '$1<span class="hashtag">$2</span>').replace(/\n/g, '<br>'); }
  function htmlPostExtra(p) {
    const curtido = !!(S.curtidas && S.curtidas[p.id]);
    const total = p.curtidas + (curtido ? 1 : 0);
    const inicial = esc((p.nome.trim()[0] || '?').toUpperCase());
    const cor = hashTxt(p.id) % 360;
    const av = p.foto
      ? `<img class="av foto" src="${esc(p.foto)}" alt="" loading="lazy">`
      : `<span class="av" style="background:linear-gradient(135deg,hsl(${cor} 70% 58%),hsl(${(cor + 40) % 360} 70% 46%))">${inicial}</span>`;
    const midia = p.midias.map((m) => (m.tipo === 'video'
      ? `<div class="pa-item"><video class="pa-video" data-acao="pa-som" muted loop playsinline preload="metadata" ${p.capa ? `poster="${esc(p.capa)}"` : ''} src="${esc(m.src)}${p.capa ? '' : '#t=' + p.capaSegundo}"></video><span class="pa-som" aria-hidden="true">${ICON.mudo}</span></div>`
      : `<div class="pa-item"><img src="${esc(m.src)}" alt="" loading="lazy"></div>`)).join('');
    const varias = p.midias.length > 1;
    return `
      <article class="post extra ${p.meme ? 'meme' : ''}" data-post="${esc(p.id)}">
        <div class="post-head">
          ${av}
          <div class="who"><b>${esc(p.nome)}${p.verificado ? ' <span class="verif" aria-label="verificado">✓</span>' : ''}</b><span>${esc([p.usuario, p.quando].filter(Boolean).join(' · '))}</span></div>
        </div>
        ${p.midias.length ? `<div class="pa-midia ${varias ? 'carrossel' : ''}">${midia}</div>` : ''}
        <div class="pa-acoes">
          <button class="pa-like ${curtido ? 'on' : ''}" data-acao="curtir" data-post="${esc(p.id)}" aria-pressed="${curtido}" aria-label="Curtir">${curtido ? '♥' : '♡'}</button>
          ${total ? `<span class="pa-n">${fmtNum(total)} curtida${total > 1 ? 's' : ''}</span>` : ''}
          ${varias ? `<span class="pa-dots" aria-hidden="true">${p.midias.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</span>` : ''}
        </div>
        ${p.legenda ? `<p class="pa-legenda"><b>${esc((p.usuario || p.nome).replace(/^@/, ''))}</b> ${legendaRica(p.legenda)}</p>` : ''}
      </article>`;
  }
  /* ==========================================================
     DESTAQUE DO DIRECT — mensagem da Lina sem abrir + "aposPosts" posts vistos no feed:
     a tela escurece e só um círculo ao redor do ícone de mensagens fica aceso.
     Tocar no círculo abre o Direct; tocar fora fecha (volta depois de mais posts vistos).
     ========================================================== */
  const AD = C.alertaDirect || {};
  const vistosFeed = new Set();
  let obsVistos = null;
  let alertaBase = 0;
  function vigiarVistos() {
    if (obsVistos) obsVistos.disconnect();
    if (!('IntersectionObserver' in window)) return;
    obsVistos = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (!en.isIntersecting) return;
      vistosFeed.add(en.target.dataset.post);
      checarAlerta();
    }), { threshold: 0.5 });
    app.querySelectorAll('.feed > .post[data-post]').forEach((a) => obsVistos.observe(a));
  }
  function checarAlerta() {
    const n = AD.aposPosts || 5;
    if (ui.alerta || S.tab !== 'home' || !(S.naoLidas > 0) || ui.video || ui.story || ui.painel) return;
    if (vistosFeed.size - alertaBase < n) return;
    mostrarAlerta();
  }
  function mostrarAlerta() {
    const tab = app.querySelector('.tab[data-tab="direct"]');
    if (!tab) return;
    const ic = (tab.querySelector('svg') || tab).getBoundingClientRect();
    const cx = ic.left + ic.width / 2;
    const cy = ic.top + ic.height / 2;
    const caixa = (app.querySelector('.shell') || app).getBoundingClientRect();
    const larg = Math.min(290, caixa.width - 32);
    const esq = Math.max(caixa.left + 16, Math.min(cx - larg / 2, caixa.right - 16 - larg));
    const el = document.createElement('div');
    el.className = 'alerta-direct';
    el.setAttribute('role', 'alertdialog');
    el.setAttribute('aria-label', AD.texto || 'Você tem nova notificação');
    el.innerHTML = `
      <div class="ad-furo" style="left:${cx}px;top:${cy}px"></div>
      <div class="ad-anel" style="left:${cx}px;top:${cy}px"></div>
      <div class="ad-balao" style="left:${esq}px;width:${larg}px;bottom:${window.innerHeight - cy + 64}px">
        <span class="ad-sino" aria-hidden="true">🔔</span><span>${esc(AD.texto || 'Você tem nova notificação, é melhor conferir o que é')}</span>
        <i class="ad-seta" style="left:${cx - esq}px"></i>
      </div>`;
    el.addEventListener('click', (e) => {
      const dentro = Math.hypot(e.clientX - cx, e.clientY - cy) <= 56;
      fecharAlerta();
      if (dentro) trocarTab('direct');
    });
    document.body.appendChild(el);
    ui.alerta = el;
    // escurece a tela fechando um círculo até o ícone do Direct
    const r0 = Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy)) + 40;
    const r1 = 46;
    const dur = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 800;
    const t0 = performance.now();
    const passo = (t) => {
      if (ui.alerta !== el) return;
      const k = dur ? Math.min(1, (t - t0) / dur) : 1;
      const e = 1 - Math.pow(1 - k, 3);
      const r = r0 + (r1 - r0) * e;
      el.style.background = `radial-gradient(circle at ${cx}px ${cy}px, transparent ${r}px, rgba(6, 5, 18, ${(0.9 * e).toFixed(3)}) ${r + 1.5}px)`;
      if (k < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  }
  function fecharAlerta() {
    const el = ui.alerta;
    if (!el) return;
    ui.alerta = null;
    alertaBase = vistosFeed.size;          // só volta depois de mais posts vistos
    el.classList.add('saindo');
    setTimeout(() => el.remove(), 260);
  }
  window.addEventListener('resize', () => { if (ui.alerta) { fecharAlerta(); alertaBase -= (AD.aposPosts || 5); } });

  /* vídeos do feed: tocam sem som quando aparecem na tela (como numa rede social) */
  let obsFeed = null;
  function ativarFeed() {
    vigiarVistos();
    if (obsFeed) obsFeed.disconnect();
    const vids = app.querySelectorAll('.pa-video');
    if ('IntersectionObserver' in window && vids.length) {
      obsFeed = new IntersectionObserver((ents) => ents.forEach((en) => {
        const v = en.target;
        if (en.isIntersecting && en.intersectionRatio > 0.6) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause();
      }), { threshold: [0, 0.6, 1] });
      vids.forEach((v) => obsFeed.observe(v));
    }
    app.querySelectorAll('.pa-midia.carrossel').forEach((c) => {
      c.addEventListener('scroll', () => {
        const i = Math.round(c.scrollLeft / c.clientWidth);
        c.parentElement.querySelectorAll('.pa-dots i').forEach((d, j) => d.classList.toggle('on', j === i));
      }, { passive: true });
    });
  }

  /* ---------------- estado persistente ---------------- */
  function novaEtapaEstado() {
    return { videoLiberado: false, videoAssistido: false, atalho: false, rodada: 1, rodadas: [{}], resultados: [], concluida: false };
  }
  function novoEstado() {
    return {
      v: 8,
      user: null,                 // { nome, idade, perfil }
      etapa: 'cadastro',          // cadastro | perfilPronto | boasVindas | diagnostico | sondagemToken | sondagemRisco
                                  // | video | quiz | rever | tentar | proxima | preDesafio | desafioAberta | desafioDecisoes | fim
      e: 0,                       // índice da etapa atual (0 Token, 1 Cotas e Registros, 2 Carteira e Riscos)
      etapas: ETAPAS.map(novaEtapaEstado),
      tab: 'home',
      quizIdx: 0,
      quizFase: 'pergunta',       // pergunta | feedback
      sondagem: { token: null, risco: null },
      diagnostico: { idx: 0, respostas: {} },          // respostas: { D1: idOpcao, ... }
      desafio: { rascunho: '', aberta: null, respostas: {}, idx: 0, concluido: false },
      resultadoFinal: null,       // retrato salvo ao concluir o desafio (competências, critérios, data)
      evidencias: [],             // { conceito, nota, peso, fonte, ref }
      inicial: null,
      storiesLiberados: [],       // números das perguntas ("1".."9")
      storiesVistos: [],
      mensagens: [],
      naoLidas: 0,
      perfilNovidades: 0,         // bolinha de notificação no ícone do Perfil
      tempos: {},
      curtidas: {},               // posts adicionais curtidos { idDoPost: quando }
      participante: null,         // id aleatório deste participante (vai na planilha)
      envio: null                 // { ok, em, tentativas } — envio do resultado para a planilha
    };
  }
  function carregar() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) { const o = JSON.parse(raw); if (o && o.v === 8 && Array.isArray(o.etapas) && o.etapas.length === ETAPAS.length) return o; }
    } catch (e) { /* sem armazenamento: segue sem persistência */ }
    return novoEstado();
  }
  function salvar() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignora */ } }
  let S = carregar();

  const ES = (e) => S.etapas[e === undefined ? S.e : e];
  const respostasRodada = (e, r) => ES(e).rodadas[r - 1] || {};

  const ui = {
    mostradas: S.mensagens.length,
    animando: false,
    digitando: false,
    chips: [],
    cad: { nome: '', idade: '', genero: null, erro: {} },
    selecao: {},
    video: null,
    story: null,
    painel: null                // 'resultados'
  };

  /* ==========================================================
     INDICADORES (média ponderada de todas as evidências do conceito)
     ========================================================== */
  function indicador(cid) {
    const ev = S.evidencias.filter((e) => e.conceito === cid);
    if (!ev.length) return { valor: null, n: 0, temVideo: false };
    let soma = 0, pesos = 0;
    ev.forEach((e) => { soma += e.nota * e.peso; pesos += e.peso; });
    return { valor: Math.round(soma / pesos), n: ev.length, temVideo: ev.some((e) => e.fonte !== 'sondagem') };
  }
  function status(ind) {
    if (ind.valor === null) return { id: 'na', rotulo: 'Ainda não avaliado' };
    if (ind.valor < 50) return { id: 'revisar', rotulo: 'Vale revisar' };
    if (ind.valor < 75) return { id: 'construcao', rotulo: 'Em construção' };
    if (ind.n >= 2 && ind.temVideo) return { id: 'forte', rotulo: 'Ponto forte' };
    return { id: 'bom', rotulo: 'Bom começo' };
  }
  function retrato() {
    const r = {};
    C.conceitos.forEach((c) => { r[c.id] = indicador(c.id).valor; });
    return r;
  }
  function addEvidencia(cid, nota, peso, fonte, ref) { S.evidencias.push({ conceito: cid, nota, peso, fonte, ref }); }

  /* ==========================================================
     RENDER PRINCIPAL
     ========================================================== */
  function render() {
    if (!S.user) { app.innerHTML = viewCadastro(); return; }
    if (S.etapa === 'perfilPronto') { app.innerHTML = viewPerfilPronto(); return; }
    let corpo;
    if (S.tab === 'home') corpo = viewHome();
    else if (S.tab === 'perfil') corpo = viewPerfil();
    else corpo = viewDirect();
    app.innerHTML = `<div class="shell">${corpo}${viewTabbar()}</div>`;
    if (S.tab === 'direct') rolarFim(false);
    if (S.tab === 'perfil') animarBarras();
    if (S.tab === 'home') ativarFeed(); else { if (obsFeed) { obsFeed.disconnect(); obsFeed = null; } if (obsVistos) { obsVistos.disconnect(); obsVistos = null; } }
    if (ui.alerta && (S.tab !== 'home' || !(S.naoLidas > 0))) fecharAlerta();
  }

  function viewTabbar() {
    const t = (id, label) => {
      const alerta = id === 'direct' && S.naoLidas > 0 && S.tab !== 'direct';
      const novPerfil = id === 'perfil' && S.perfilNovidades > 0 && S.tab !== 'perfil';
      const n = alerta ? S.naoLidas : novPerfil ? S.perfilNovidades : 0;
      return `
      <button class="tab ${S.tab === id ? 'on' : ''} ${alerta ? 'pulse' : ''}" data-acao="tab" data-tab="${id}" aria-label="${label}${n ? ` (${n} ${alerta ? 'nova' + (n > 1 ? 's' : '') : (n > 1 ? 'atualizações' : 'atualização')})` : ''}" ${S.tab === id ? 'aria-current="page"' : ''}>
        ${ICON[id]}<span>${label}</span>
        ${n ? `<span class="badge">${n}</span>` : ''}
      </button>`;
    };
    return `<nav class="tabbar" aria-label="Navegação principal">${t('home', 'Home')}${t('direct', 'Direct')}${t('perfil', 'Perfil')}</nav>`;
  }

  function trocarTab(tab) {
    S.tab = tab;
    if (tab === 'direct') S.naoLidas = 0;
    if (tab === 'perfil') S.perfilNovidades = 0;
    salvar();
    render();
  }

  /* ==========================================================
     CADASTRO
     ========================================================== */
  const nomeValido = (n) => String(n).trim().length >= 2;
  const GENEROS = [
    { id: 'm', texto: 'Masculino' },
    { id: 'f', texto: 'Feminino' }
  ];
  const idadeValida = (i) => { const n = Number(i); return Number.isInteger(n) && n >= 10 && n <= 120; };

  function viewCadastro() {
    const c = ui.cad;
    {
      const ok = nomeValido(c.nome) && idadeValida(c.idade) && !!c.genero;
      return `
      <section class="onb view">
        <div class="scroll">
          <div class="onb-hero">
            <img class="logo-hero" src="img/logo.png" alt="${esc(C.app.slogan || 'Learn Invest Token')}" width="382" height="560">
            <p>Aprenda o básico sobre investimentos internacionais conversando com a Lina e assistindo aos vídeos do Jason.</p>
            <span class="pill">📚 Educativo · não é corretora · ~15 min</span>
          </div>
          <form class="onb-body" id="form-cad" novalidate>
            <h2>Crie sua conta</h2>
            <p class="hint">Leva menos de um minuto.</p>
            <div class="field">
              <label for="f-nome">Como você quer ser chamado(a)?</label>
              <input id="f-nome" autocomplete="given-name" maxlength="40" placeholder="Seu nome" value="${esc(c.nome)}">
              <div class="err" id="err-nome">${esc(c.erro.nome || '')}</div>
            </div>
            <div class="field">
              <label for="f-idade">Qual a sua idade?</label>
              <input id="f-idade" type="number" inputmode="numeric" min="10" max="120" placeholder="Ex.: 32" value="${esc(c.idade)}">
              <div class="err" id="err-idade">${esc(c.erro.idade || '')}</div>
            </div>
            <div class="field">
              <span class="label" id="lb-genero">Gênero</span>
              <div class="gen-opts" role="radiogroup" aria-labelledby="lb-genero">
                ${GENEROS.map((g) => `<button type="button" class="gen-opt" role="radio" aria-checked="${c.genero === g.id}" data-acao="cad-genero" data-id="${g.id}">${esc(g.texto)}</button>`).join('')}
              </div>
              <div class="err" id="err-genero">${esc(c.erro.genero || '')}</div>
            </div>
          </form>
          ${C.coleta && C.coleta.url ? `<p class="consent">🔒 ${esc(C.coleta.aviso)}</p>` : ''}
        </div>
        <div class="onb-foot">
          <button class="btn primary block" data-acao="cad-proximo" id="btn-cad1" ${ok ? '' : 'disabled'}>Criar conta</button>
          <button class="btn ghost block btn-sem-perfil" data-acao="cad-sem-perfil">Entrar sem Perfil</button>
          <p class="sem-perfil-nota">Sem cadastro: entra como visitante, sem nome, idade ou gênero. Só o tempo e o desempenho na trilha vão para a equipe, sem identificar você.</p>
        </div>
      </section>`;
    }
  }

  document.addEventListener('input', (e) => {
    if (e.target.id !== 'f-nome' && e.target.id !== 'f-idade') return;
    if (e.target.id === 'f-nome') ui.cad.nome = e.target.value; else ui.cad.idade = e.target.value;
    const btn = document.getElementById('btn-cad1');
    if (btn) btn.disabled = !(nomeValido(ui.cad.nome) && idadeValida(ui.cad.idade) && !!ui.cad.genero);
    ui.cad.erro = {};
    ['err-nome', 'err-idade'].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = ''; });
  });
  document.addEventListener('blur', (e) => {
    if (e.target.id === 'f-idade' && ui.cad.idade && !idadeValida(ui.cad.idade)) {
      const el = document.getElementById('err-idade');
      if (el) el.textContent = 'Digite uma idade entre 10 e 120 anos.';
    }
  }, true);
  document.addEventListener('submit', (e) => { if (e.target.id === 'form-cad') { e.preventDefault(); acoes['cad-proximo'](); } });

  /* "Entrar sem Perfil" (demo para quem avalia, item 9.2-A d do edital): perfil fictício de visitante,
     sem nome, idade ou gênero informados. O resultado também vai para a planilha, marcado como "Visitante (sem cadastro)". */
  const semPerfil = () => !!(S.user && S.user.semPerfil);
  function entrarSemPerfil() {
    S.user = { nome: 'Visitante', idade: null, genero: null, perfil: null, semPerfil: true };
    S.participante = S.participante || novoId();
    S.etapa = 'perfilPronto';
    S.tempos.inicio = S.tempos.inicio || Date.now();
    S.tempos.contaCriada = Date.now();
    salvar();
    render();
  }

  function concluirCadastro() {
    S.user = { nome: ui.cad.nome.trim(), idade: Number(ui.cad.idade), genero: ui.cad.genero, perfil: null };
    S.participante = S.participante || novoId();   // perfil: a Lina pergunta no Direct
    S.etapa = 'perfilPronto';
    S.tempos.inicio = S.tempos.inicio || Date.now();
    S.tempos.contaCriada = Date.now();
    salvar();
    render();
  }

  function viewPerfilPronto() {
    return `
      <section class="view">
        <div class="ready">
          <div class="check" aria-hidden="true">✅</div>
          <h2>${semPerfil() ? 'Tudo pronto!' : 'Conta criada!'}</h2>
          <p>${semPerfil() ? 'Você entrou como visitante, sem cadastro. O perfil vai sendo atualizado conforme você aprende.' : 'Seu perfil vai sendo atualizado conforme você aprende.'}</p>
          ${cardIdentidade()}
          <div class="card">
            <h3>Mapa de aprendizagem</h3>
            <p class="muted" style="margin:0">Ainda vazio — os indicadores aparecem conforme você responde.</p>
            ${listaIndicadores(false)}
          </div>
        </div>
        <div class="onb-foot"><button class="btn primary block" data-acao="entrar">Entrar no app</button></div>
      </section>`;
  }

  /* entrada no app: Lina manda a primeira mensagem e a Home mostra a notificação */
  function entrarNoApp() {
    S.etapa = 'boasVindas';
    S.tab = 'home';
    S.mensagens.push({ de: 'lina', tipo: 'texto', texto: C.entrada.mensagem });
    ui.mostradas = S.mensagens.length;
    S.naoLidas = 1;
    salvar();
    render();
  }

  /* ==========================================================
     PERFIL
     ========================================================== */
  function cardIdentidade() {
    const p = S.user.perfil ? perfilInv(S.user.perfil) : null;
    return `
      <div class="card">
        <div class="profile-head">
          <span class="av user lg">${esc(primeiroNome().charAt(0).toUpperCase())}</span>
          <div>
            <h2>${esc(S.user.nome)}</h2>
            <div class="age">${semPerfil() || !S.user.idade ? 'Visitante · sem cadastro' : `${S.user.idade} anos`}</div>
            <span class="chip">${p ? `${p.icone} ${esc(nomePerfil(p))}` : 'Perfil de investidor: a definir'}</span>
          </div>
        </div>
        ${p ? `<div class="perfil-desc">${esc(p.resumo)}<em>⚠️ ${esc(p.ressalva)}</em></div>` : ''}
      </div>`;
  }

  function listaIndicadores(comInicio) {
    const linhas = C.conceitos.map((c) => {
      const ind = indicador(c.id);
      const st = status(ind);
      const ini = S.inicial ? S.inicial[c.id] : null;
      const mostraInicio = comInicio && ini !== null && ind.temVideo && ini !== ind.valor;
      return `
        <div class="metric">
          <div class="metric-top">
            <span class="ico" aria-hidden="true">${c.icone}</span>
            <span class="name">${esc(c.nome)}</span>
            <span class="val ${ind.valor === null ? 'na' : ''}">${ind.valor === null ? '—' : ind.valor + '%'}</span>
          </div>
          <div class="bar ${ind.valor === null ? 'na' : ''}" role="img" aria-label="${esc(c.nome)}: ${ind.valor === null ? 'ainda não avaliado' : ind.valor + '%'}">
            ${ind.valor === null ? '' : `<i class="fill-${st.id}" data-w="${ind.valor}"></i>`}
            ${mostraInicio ? `<span class="mark" style="left:${ini}%" title="Ponto de partida: ${ini}%"></span>` : ''}
          </div>
          <div class="metric-meta"><span class="status st-${st.id}">${st.rotulo}</span><span>${ind.n ? `${ind.n} ${ind.n === 1 ? 'resposta' : 'respostas'}${mostraInicio ? ` · início ${ini}%` : ''}` : ''}</span></div>
        </div>`;
    }).join('');
    return `<div class="metrics">${linhas}</div>`;
  }

  function animarBarras() {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      app.querySelectorAll('.bar > i[data-w]').forEach((i) => { i.style.width = i.dataset.w + '%'; });
    }));
  }

  /* estado de cada etapa para o card "Sua trilha" */
  function estadoEtapa(i) {
    const es = S.etapas[i];
    const ok = es.resultados.find((r) => r.liberado);
    const ultimo = es.resultados[es.resultados.length - 1];
    if (ok) return { estado: 'ok', info: `Concluída · média ${Math.round(ok.M)}%` };
    if (i === S.e) return { estado: 'andamento', info: ultimo ? `Média ${Math.round(ultimo.M)}% · precisa de ${A.liberaSe}% para liberar a próxima` : 'Em andamento' };
    if (i === S.e + 1 && S.etapa === 'proxima') return { estado: 'liberada', info: 'Liberada · a Lina te chamou no Direct' };
    return { estado: 'bloqueada', info: `Libera com média ≥ ${A.liberaSe}% na Etapa ${i}` };
  }

  function htmlEtapas() {
    const ic = { ok: '✅', andamento: '⏳', liberada: '🔓', bloqueada: '🔒' };
    const d = S.desafio;
    const desafio = d.concluido ? { estado: 'ok', info: `Concluído · ${d.total}/10` }
      : ['desafioAberta', 'desafioDecisoes'].includes(S.etapa) ? { estado: 'andamento', info: 'Em andamento' }
      : S.etapa === 'preDesafio' ? { estado: 'liberada', info: 'Liberado · a Lina te chamou no Direct' }
      : { estado: 'bloqueada', info: 'Libera depois da Etapa 3' };
    return `<div class="stage-list">${ETAPAS.map((et, i) => {
      const e = estadoEtapa(i);
      return `
      <div class="stage-item st-${e.estado}"><span class="stage-ic" aria-hidden="true">${ic[e.estado]}</span>
        <span><b>Etapa ${i + 1} · ${esc(et.nome)}</b><span>${esc(e.info)}</span></span></div>`;
    }).join('')}
      <div class="stage-item st-${desafio.estado}"><span class="stage-ic" aria-hidden="true">${desafio.estado === 'ok' ? '🏁' : ic[desafio.estado]}</span>
        <span><b>Desafio final</b><span>${esc(desafio.info)}</span></span></div>
      ${linhaTempo()}
      ${S.resultadoFinal ? '<button class="btn primary small block" data-acao="abrir-resultados" style="margin-top:4px">Ver meus resultados 📊</button>' : ''}</div>`;
  }

  /* linha de tempo no Perfil: total final, ou tempo decorrido até agora */
  function linhaTempo() {
    if (!S.tempos.inicio) return '';
    const fim = S.desafio.concluidoEm;
    const ms = (fim || Date.now()) - S.tempos.inicio;
    const meta = META_MIN * 60000;
    const ok = ms <= meta;
    return `<p class="tempo-linha ${ok ? 'ok' : 'acima'}">⏱ ${fim ? 'Tempo total' : 'Tempo até agora'}: <b>${fmtTempo(ms)}</b> · meta ${META_MIN} min${fim ? (ok ? ' ✓' : ' ⚠') : ''}</p>`;
  }

  function viewPerfil() {
    const revisar = itensRevisao();
    return `
      <section class="view">
        <header class="topbar"><h1>Perfil</h1></header>
        <div class="scroll pad">
          ${cardIdentidade()}
          <div class="card">
            <h3>Sua trilha</h3>
            ${htmlEtapas()}
          </div>
          <div class="card">
            <h3>Mapa de aprendizagem</h3>
            <p class="muted" style="margin:0">Mostra o que você demonstrou <b>nas atividades desta experiência</b>. Não é certificação nem medida definitiva do seu conhecimento.</p>
            ${listaIndicadores(true)}
            <details class="info">
              <summary>Como esses números são calculados?</summary>
              <ul>
                <li>Cada resposta vira uma <b>evidência</b> para o conceito relacionado.</li>
                <li>A conversa inicial com a Lina vale <b>peso 0,5</b>; as perguntas depois dos vídeos valem <b>peso 1</b>.</li>
                <li>O indicador é a <b>média ponderada</b> de todas as evidências — uma única resposta não define o resultado.</li>
                <li>Conceitos sem nenhuma resposta ficam como <b>“ainda não avaliado”</b>.</li>
                <li>Para liberar a próxima etapa, a média das 3 perguntas da etapa (M) precisa ser de pelo menos <b>${A.liberaSe}%</b>.</li>
              </ul>
            </details>
          </div>
          <div class="card">
            <h3>Pra revisar</h3>
            ${revisar.length ? `<div class="review-list">${revisar.join('')}</div>` : '<p class="muted" style="margin:6px 0 0">Nada por enquanto. Quando algum ponto ficar confuso, a Lina deixa um reforço aqui.</p>'}
          </div>
          <div class="card">
            <h3>Seus dados</h3>
            <p class="muted" style="margin:4px 0 0">Nome, idade, perfil e respostas ficam salvos <b>apenas neste navegador</b> (LocalStorage), para personalizar a conversa e guardar seu progresso. Ao terminar o desafio final, só o resultado da trilha (nome, idade, gênero, tempo e desempenho) vai para a planilha da equipe do Hacklab, para avaliar o protótipo. Esse armazenamento não é um cofre: em aparelhos compartilhados, use “Recomeçar” ao terminar.</p>
            <div style="margin-top:12px"><button class="btn ghost small" data-acao="reset">Recomeçar experiência</button></div>
          </div>
          <p class="disclaimer">${esc(C.app.aviso)}</p>
        </div>
      </section>`;
  }

  function itensRevisao() {
    const itens = S.storiesLiberados.map((sid) => {
      const st = C.stories[sid];
      const visto = S.storiesVistos.includes(sid);
      return `
        <button class="review-item" data-acao="abrir-story" data-sid="${sid}">
          <span class="ring ${visto ? 'seen' : ''}"><span class="av lina sm">L</span></span>
          <span><b>${esc(st.titulo)}</b><span>Story da Lina · ${esc(conceito(st.conceito).nome)}${visto ? ' · visto' : ' · novo'}</span></span>
        </button>`;
    });
    C.conceitos.forEach((c) => {
      const ind = indicador(c.id);
      if (status(ind).id === 'revisar' && !S.storiesLiberados.some((sid) => C.stories[sid].conceito === c.id)) {
        itens.push(`
          <div class="review-item" role="note">
            <span class="ring seen"><span class="av sm" style="background:var(--surface-3);color:var(--ink)">${c.icone}</span></span>
            <span><b>${esc(c.nome)}</b><span>${ind.temVideo ? 'Vale rever o vídeo do Jason' : 'Esse tema aparece mais pra frente na trilha'}</span></span>
          </div>`);
      }
    });
    return itens;
  }

  /* ==========================================================
     HOME
     ========================================================== */
  function viewHome() {
    const stories = S.storiesLiberados.length
      ? S.storiesLiberados.map((sid) => {
          const st = C.stories[sid];
          const visto = S.storiesVistos.includes(sid);
          return `<button class="story-item" data-acao="abrir-story" data-sid="${sid}" aria-label="Story da Lina: ${esc(st.titulo)}${visto ? ' (visto)' : ''}">
            <span class="ring ${visto ? 'seen' : ''}"><span class="av lina">L</span></span><span>${esc(st.titulo)}</span></button>`;
        }).join('')
      : `<div class="stories-empty"><span class="ring seen"><span class="av lina">L</span></span><span>Os Stories da Lina aparecem aqui quando ela fizer um reforço pra você.</span></div>`;

    const banner = S.naoLidas > 0 && ['boasVindas', 'sondagemToken', 'sondagemRisco'].includes(S.etapa)
      ? `<button class="notif" data-acao="tab" data-tab="direct">
          <span class="ring"><span class="av lina sm">L</span></span>
          <span class="notif-txt"><b>${esc(C.entrada.notificacao)}</b><span>${esc(ultimaFalaLina())}</span></span>
          <span class="notif-go" aria-hidden="true">Abrir →</span>
        </button>
        <p class="notif-hint">Toque no ícone de mensagem <span aria-hidden="true">↓</span> ou aqui em cima para responder</p>`
      : '';

    const posts = [];
    if (S.etapa === 'fim') {
      posts.push(`
        <article class="post nudge">
          <span class="stage-ic big" aria-hidden="true">🎉</span>
          <p><b>Trilha concluída!</b><br><span class="muted">Veja sua evolução do começo ao fim.</span></p>
          <button class="btn primary small" data-acao="abrir-resultados">Resultados</button>
        </article>`);
    } else if (S.etapa === 'proxima') {
      posts.push(`
        <article class="post nudge">
          <span class="stage-ic big" aria-hidden="true">🔓</span>
          <p><b>Etapa ${S.e + 2} liberada: ${esc(ETAPAS[S.e + 1].nome)}</b><br><span class="muted">A Lina te chamou no Direct.</span></p>
          <button class="btn primary small" data-acao="tab" data-tab="direct">Abrir</button>
        </article>`);
    } else if (['video', 'quiz', 'rever', 'tentar', 'preDesafio', 'desafioAberta', 'desafioDecisoes'].includes(S.etapa) && S.naoLidas > 0) {
      posts.push(`
        <article class="post nudge">
          <span class="ring"><span class="av lina">L</span></span>
          <p>A Lina te mandou mensagem no Direct.</p>
          <button class="btn primary small" data-acao="tab" data-tab="direct">Abrir</button>
        </article>`);
    }
    itensDoFeed().forEach((it) => posts.push(it.e !== undefined ? htmlPostVideo(it.e) : htmlPostExtra(it.p)));

    return `
      <section class="view">
        <header class="topbar">
          <div class="brand"><span class="brand-name"><span class="wordmark">${esc(C.app.sigla || 'LIT')}</span><small>${esc(C.app.slogan || 'Learn Invest Token')} · Hacklab Glina</small></span></div>
        </header>
        <div class="scroll">
          ${banner}
          <div class="stories-row" aria-label="Stories da Lina">${stories}</div>
          <div class="feed">${posts.join('') || '<p class="muted" style="text-align:center;margin:24px 0">Os vídeos que a Lina recomendar vão aparecer aqui.</p>'}</div>
          <p class="disclaimer">${esc(C.app.aviso)}</p>
        </div>
      </section>`;
  }

  function htmlPostVideo(e) {
    const v = videoDe(e);
    const real = temVideoReal(e);
    return `
      <article class="post" data-post="jason-${e}">
        <div class="post-head">
          <span class="av jason">J</span>
          <div class="who"><b>${esc(C.personagens.jason.nome)}</b><span>${esc(C.personagens.jason.handle)} · criador de conteúdo</span></div>
        </div>
        ${v.recomendacaoLina ? `<div class="reco"><span class="av lina">L</span><span><b>Lina recomendou:</b> “${esc(v.recomendacaoLina)}”</span></div>` : ''}
        <button class="thumb v45" data-acao="abrir-video" data-e="${e}" aria-label="Assistir: ${esc(v.titulo)}"${estiloCapa(e)}>
          ${quadroCapa(e)}
          ${real ? '' : '<span class="ph-badge">Placeholder do vídeo</span>'}
          <span class="reel-tag">▶ Reels</span>
          <span class="play">${ICON.play}</span>
          ${capaComTexto(e) ? `<span class="t-title">${esc(v.titulo)}</span>` : ''}
          <span class="t-dur">${esc(duracaoVideo(e))}</span>
        </button>
        ${htmlAcoesJason(e)}
        <div class="post-body">
          <h3>${esc(v.titulo)}</h3>
          <p>${esc(v.descricao)}</p>
          <div class="meta"><span>🎬 Etapa ${e + 1} · ${esc(ETAPAS[e].nome)}</span><span>⏱ ${esc(duracaoVideo(e))}${real ? '' : ' (prevista)'}</span>${S.etapas[e].videoAssistido ? '<span class="tag-ok">✓ Assistido</span>' : ''}</div>
        </div>
      </article>`;
  }

  function ultimaFalaLina() {
    for (let i = S.mensagens.length - 1; i >= 0; i--) {
      const m = S.mensagens[i];
      if (m.de === 'lina' && m.tipo === 'texto') return fmt(m.texto).replace(/\*\*/g, '');
    }
    return '';
  }

  /* ==========================================================
     DIRECT
     ========================================================== */
  function viewDirect() {
    const msgs = S.mensagens.slice(0, ui.mostradas).map((m, i) => htmlMsg(m, i)).join('');
    return `
      <section class="view">
        <header class="topbar">
          <span class="ring"><span class="av lina">L</span></span>
          <div class="who"><b>${esc(C.personagens.lina.nome)}</b><span class="sub">${esc(C.personagens.lina.status)}</span></div>
        </header>
        <div class="thread" id="thread" aria-live="polite">
          <div class="day">Hoje</div>
          ${msgs}
          <div class="typing" id="typing" ${ui.digitando ? '' : 'hidden'}><span class="av lina">L</span><span class="dots" aria-label="Lina está digitando"><i></i><i></i><i></i></span></div>
        </div>
        <div class="composer" id="composer">${htmlComposer()}</div>
      </section>`;
  }

  function htmlMsg(m, i) {
    if (m.tipo === 'divisor') return `<div class="divider">${esc(m.texto)}</div>`;
    if (m.de === 'user') return `<div class="msg user"><div class="bubble">${rich(m.texto)}</div></div>`;
    const ant = S.mensagens[i - 1];
    const primeira = !ant || ant.de !== 'lina';
    const av = `<span class="av lina ${primeira ? '' : 'ghost'}" aria-hidden="true">L</span>`;
    if (m.tipo === 'texto') return `<div class="msg lina">${av}<div class="bubble">${rich(fmt(m.texto))}</div></div>`;
    let slot = '';
    if (m.tipo === 'video') slot = htmlCardVideo(m.e || 0);
    else if (m.tipo === 'story') slot = htmlCardStory(m.sid);
    else if (m.tipo === 'resultados') slot = htmlCardResultados();
    return `<div class="msg lina wide">${av}<div class="slot">${slot}</div></div>`;
  }

  function htmlCardVideo(e) {
    const v = videoDe(e);
    const real = temVideoReal(e);
    return `
      <div class="chatcard reelcard">
        <button class="thumb v916" data-acao="abrir-video" data-e="${e}" aria-label="Assistir: ${esc(v.titulo)}"${estiloCapa(e)}>
          ${quadroCapa(e)}
          ${real ? '' : '<span class="ph-badge">Placeholder</span>'}
          <span class="reel-tag">▶ Reels</span>
          <span class="play">${ICON.play}</span>
          <span class="t-dur">${esc(duracaoVideo(e))}</span>
        </button>
        <div class="cc-body">
          <h4>${esc(v.titulo)}</h4>
          <div class="muted">${esc(C.personagens.jason.nome)} · ${esc(C.personagens.jason.handle)}${S.etapas[e].videoAssistido ? ' · <span class="tag-ok">✓ assistido</span>' : ''}</div>
        </div>
      </div>`;
  }

  function htmlCardStory(sid) {
    const st = C.stories[sid];
    const m = MIDIA.stories[sid];
    const ico = m ? (m.tipo === 'video' ? '🎬' : '📷') : st.slides[0].emoji;
    return `
      <button class="storycard" data-acao="abrir-story" data-sid="${sid}" style="background:linear-gradient(135deg, ${st.cor[0]}, ${st.cor[1]})">
        <span class="s-ico" aria-hidden="true">${ico}</span>
        <span><b>${esc(st.titulo)}</b><span>Story da Lina · toque para ver</span></span>
      </button>`;
  }

  /* ---------------- composer ---------------- */
  function htmlComposer() {
    ui.chips = [];
    if (ui.animando) return '<div class="hint">Lina está escrevendo…</div>';
    const chip = (texto, fn, solid) => {
      ui.chips.push(fn);
      return `<button class="chip-btn ${solid ? 'solid' : ''}" data-acao="chip" data-i="${ui.chips.length - 1}" style="animation-delay:${(ui.chips.length - 1) * 60}ms">${esc(fmt(texto))}</button>`;
    };
    const sd = C.sondagem;
    switch (S.etapa) {
      case 'boasVindas':
        return `<div class="chips">${chip(C.entrada.resposta, responderBoasVindas, true)}</div>`;
      case 'perfilInvestidor':
        return `<div class="chips row">${C.perfisInvestidor.map((p) => chip(nomePerfil(p), () => responderPerfil(p))).join('')}</div>`;
      case 'diagnostico': {
        const d = DIAG[S.diagnostico.idx];
        return d ? `<div class="chips">${d.opcoes.map((o) => chip(o.texto, () => responderDiagnostico(d, o))).join('')}</div>` : '';
      }
      case 'sondagemToken':
        return `<div class="chips row">${chip(sd.token.sim, () => responderToken(true))}${chip(sd.token.nao, () => responderToken(false))}</div>`;
      case 'sondagemRisco':
        return `<div class="chips row">${sd.risco.opcoes.map((o) => chip(o.texto, () => responderRisco(o))).join('')}</div>`;
      case 'video':
        return `<div class="chips">${chip(B.assistir, () => abrirVideo(S.e), true)}</div>`;
      case 'quiz': {
        const q = ETAPAS[S.e].perguntas[S.quizIdx];
        if (S.quizFase === 'pergunta') return `<div class="chips">${q.opcoes.map((o) => chip(o.texto, () => responderPergunta(q, o))).join('')}</div>`;
        return `<div class="chips">${quebraGelos(q).map((t) => chip(t, () => seguirQuiz(t))).join('')}</div>`;
      }
      case 'rever':
        return `<div class="chips">${chip(B.rever, () => abrirVideo(S.e), true)}</div>`;
      case 'tentar':
        return `<div class="chips">${chip(B.tentar, tentarDeNovo, true)}${chip(B.reverAntes, () => { S.etapa = 'rever'; salvar(); abrirVideo(S.e); })}</div>`;
      case 'proxima':
        return `<div class="chips">${chip(B.proximaEtapa, iniciarProximaEtapa, true)}</div>`;
      case 'preDesafio':
        return `<div class="chips">${chip(B.desafio, iniciarDesafio, true)}</div>`;
      case 'desafioAberta': {
        const min = C.desafioFinal.minimoCaracteres || 1;
        const ok = (S.desafio.rascunho || '').trim().length >= min;
        return `
          <div class="aberta">
            <label class="composer-label" for="f-aberta">Sua resposta pro seu amigo</label>
            <textarea id="f-aberta" rows="4" maxlength="1500" placeholder="${esc(C.desafioFinal.placeholder)}">${esc(S.desafio.rascunho || '')}</textarea>
            <div class="aberta-foot">
              <span class="aberta-hint" id="aberta-hint">${ok ? 'Escreva do seu jeito — não tem resposta-modelo.' : 'Escreva pelo menos uma frase 🙂'}</span>
              <button class="btn primary small" data-acao="enviar-aberta" id="btn-aberta" ${ok ? '' : 'disabled'}>Enviar</button>
            </div>
          </div>`;
      }
      case 'desafioDecisoes': {
        const q = DEC[S.desafio.idx || 0];
        return q && !S.desafio.concluido ? `<div class="chips">${Object.keys(q.opcoes).map((L) => chip(q.opcoes[L], () => responderDecisao(q, L))).join('')}</div>` : '';
      }
      case 'fim':
        return `<div class="ended">🎉 Você concluiu a trilha!</div><div class="chips">${chip(B.verResultados, abrirResultados, true)}${chip(B.verPerfil, () => trocarTab('perfil'))}</div>`;
      default:
        return '';
    }
  }
  function atualizarComposer() { const el = document.getElementById('composer'); if (el) el.innerHTML = htmlComposer(); }
  function rolarFim(suave) {
    const t = document.getElementById('thread');
    if (t) requestAnimationFrame(() => t.scrollTo({ top: t.scrollHeight, behavior: suave ? 'smooth' : 'auto' }));
  }

  /* ---------------- mensagens ---------------- */
  const txt = (texto) => ({ de: 'lina', tipo: 'texto', texto });
  const card = (tipo, extra) => Object.assign({ de: 'lina', tipo }, extra || {});
  const divisor = (texto) => ({ de: 'sistema', tipo: 'divisor', texto });
  // pergunta da etapa: cada parágrafo do texto vira um balão da Lina
  const msgsPergunta = (i) => falas(ETAPAS[S.e].perguntas[i].texto.split('\n'));

  function msgUsuario(texto) {
    S.mensagens.push({ de: 'user', tipo: 'texto', texto: fmt(texto) });
    salvar();
    ui.mostradas = S.mensagens.length;
    anexar(S.mensagens.length - 1);
  }
  function anexar(i) {
    const t = document.getElementById('thread');
    if (!t || S.tab !== 'direct') return;
    const typing = document.getElementById('typing');
    const tmp = document.createElement('div');
    tmp.innerHTML = htmlMsg(S.mensagens[i], i);
    while (tmp.firstChild) t.insertBefore(tmp.firstChild, typing);
    rolarFim(true);
  }
  function setDigitando(v) {
    ui.digitando = v;
    const el = document.getElementById('typing');
    if (el) { el.hidden = !v; if (v) rolarFim(true); }
  }
  function atraso(m) {
    if (m.tipo !== 'texto') return 700;
    return Math.min(1800, Math.max(650, 300 + m.texto.length * 11));
  }

  /* As mensagens vão para o estado de uma vez (resistem a recarregar) e aparecem uma a uma. */
  async function falar(msgs) {
    const inicio = S.mensagens.length;
    S.mensagens.push(...msgs);
    salvar();
    ui.animando = true;
    atualizarComposer();
    for (let k = 0; k < msgs.length; k++) {
      if (msgs[k].tipo !== 'divisor') {
        setDigitando(true);
        await espera(atraso(msgs[k]));
        setDigitando(false);
      } else {
        await espera(250);
      }
      ui.mostradas = inicio + k + 1;
      anexar(inicio + k);
      if (S.tab !== 'direct' && msgs[k].de === 'lina') { S.naoLidas++; salvar(); atualizarBadge(); }
    }
    ui.animando = false;
    atualizarComposer();
    rolarFim(true);
  }
  function atualizarBadge() {
    const nav = app.querySelector('.tabbar');
    if (nav) nav.outerHTML = viewTabbar();
  }

  /* ==========================================================
     SONDAGEM INICIAL (conversa de entrada, antes da Etapa 1)
     ========================================================== */
  function responderBoasVindas() {
    msgUsuario(C.entrada.resposta);
    S.etapa = 'perfilInvestidor';
    salvar();
    falar(falas(C.entrada.perguntaPerfil));
  }

  /* perfil de investidor: a Lina explica os 3 perfis e a pessoa escolhe com uma resposta rápida */
  function responderPerfil(p) {
    if (ui.animando || S.etapa !== 'perfilInvestidor') return;
    S.user.perfil = p.id;
    msgUsuario(nomePerfil(p));
    S.etapa = 'diagnostico';
    S.diagnostico.idx = 0;
    S.tempos.inicioDiagnostico = Date.now();
    salvar();
    falar(falas(C.entrada.perfilEscolhido).concat([txt(DIAG[0].texto)]));
  }

  /* Diagnóstico inicial: 3 perguntas da Lina no Direct, respondidas com as respostas rápidas.
     Nenhuma nota aparece; serve de "antes" na métrica de evolução. */
  const DIAG = C.diagnostico.perguntas;
  function responderDiagnostico(d, o) {
    if (ui.animando || S.etapa !== 'diagnostico' || S.diagnostico.respostas[d.id]) return;
    msgUsuario(o.texto);
    S.diagnostico.respostas[d.id] = o.id;
    S.diagnostico.idx++;
    const prox = DIAG[S.diagnostico.idx];
    if (prox) { salvar(); falar([txt(prox.texto)]); return; }
    S.tempos.fimDiagnostico = Date.now();
    S.etapa = 'sondagemToken';
    salvar();
    falar(falas(C.sondagem.token.mensagem));
  }

  function responderToken(sabe) {
    const sd = C.sondagem;
    msgUsuario(sabe ? sd.token.sim : sd.token.nao);
    S.sondagem.token = sabe ? 'sim' : 'nao';   // autodeclaração: não vira evidência
    if (sabe) {
      S.etapa = 'sondagemRisco';
      salvar();
      falar(falas(sd.risco.mensagem));
      return;
    }
    liberarVideo(0);
    S.etapa = 'video';
    salvar();
    falar(falas(sd.naoSabe).concat([card('video', { e: 0 })]));
  }

  function responderRisco(o) {
    const sd = C.sondagem.risco;
    msgUsuario(o.texto);
    S.sondagem.risco = o.id;
    addEvidencia(sd.conceito, o.nota, C.pesos.sondagem, 'sondagem', 'risco');
    liberarVideo(0);
    if (o.destino === 'video') {
      S.etapa = 'video';
      salvar();
      falar(falas(o.reacao).concat([card('video', { e: 0 })])).then(perfilAtualizado);
    } else {
      ES(0).atalho = true;   // já sabe: pula só o vídeo de Token e vai direto às perguntas
      iniciarRodada('atalho', falas(o.reacao));
      setTimeout(perfilAtualizado, 400);
    }
  }

  function liberarVideo(e) {
    ES(e).videoLiberado = true;
    if (!S.inicial) S.inicial = retrato();
    if (e === 0) S.tempos.fimSondagem = Date.now();
  }

  /* ==========================================================
     PERGUNTAS DA ETAPA
     ========================================================== */
  function iniciarRodada(abertura, antes) {
    S.etapa = 'quiz';
    S.quizIdx = 0;
    S.quizFase = 'pergunta';
    salvar();
    falar((antes || []).concat(msgsPergunta(0)));
  }
  function novaRodada(abertura, antes) {
    const es = ES();
    es.rodada++;
    es.rodadas.push({});
    iniciarRodada(abertura, antes);
  }
  function tentarDeNovo() {
    msgUsuario(B.tentar);
    novaRodada('retry', []);
  }

  /* a pessoa toca numa alternativa: ela vira a mensagem do usuário e a Lina responde com o feedback */
  function responderPergunta(q, o) {
    const r = ES().rodada;
    const resp = respostasRodada(S.e, r);
    if (ui.animando || S.etapa !== 'quiz' || S.quizFase !== 'pergunta' || resp[q.id]) return;
    ES().rodadas[r - 1][q.id] = o.id;
    Object.keys(q.conceitos).forEach((cid) => addEvidencia(cid, o.nivel, C.pesos.video * q.conceitos[cid], 'video', q.id + '@' + r));
    S.quizFase = 'feedback';
    msgUsuario(o.texto);
    setTimeout(perfilAtualizado, 500);
    falar([txt(o.feedback)]);
  }

  /* depois do feedback: 2 respostas "quebra-gelo", variando por pergunta e tentativa */
  function quebraGelos(q) {
    const o = opcao(q, respostasRodada(S.e, ES().rodada)[q.id]);
    const lista = (o && o.nivel === 100) ? C.quebraGelo.acertou : C.quebraGelo.revisar;
    const base = q.numero * 7 + ES().rodada * 3;
    return [lista[base % lista.length], lista[(base + 4) % lista.length]];
  }
  function seguirQuiz(t) {
    if (ui.animando || S.etapa !== 'quiz' || S.quizFase !== 'feedback') return;
    msgUsuario(t);
    if (S.quizIdx < ETAPAS[S.e].perguntas.length - 1) {
      S.quizIdx++;
      S.quizFase = 'pergunta';
      salvar();
      falar(msgsPergunta(S.quizIdx));
      return;
    }
    finalizarEtapa();
  }

  /* ==========================================================
     FIM DA ETAPA — M = média das 3 perguntas da etapa
     ========================================================== */
  function finalizarEtapa() {
    const e = S.e;
    const et = ETAPAS[e];
    const es = ES();
    const resp = respostasRodada(e, es.rodada);
    const notas = {};
    et.perguntas.forEach((q) => { notas[q.id] = opcao(q, resp[q.id]).nivel; });
    const valores = Object.values(notas);
    const M = valores.reduce((a, b) => a + b, 0) / valores.length;
    const liberado = M >= A.liberaSe;
    const ultima = e === ETAPAS.length - 1;
    es.resultados.push({ rodada: es.rodada, notas, M, liberado, em: Date.now() });
    S.tempos['fimEtapa' + (e + 1) + '_r' + es.rodada] = Date.now();

    /* Regras do roteiro (M = média de R, C e A — as 3 perguntas da etapa):
         M >= 50            -> segue para a próxima parte
         R, C ou A <= 75%   -> Stories da Lina, SÓ das perguntas com nota <= 75
         M <= 25            -> Lina pede, de forma amigável, pra rever o vídeo
       Se as 3 notas forem 100, não aparece Story nenhum (nem a fala sobre eles). */
    const stories = et.perguntas.filter((q) => notas[q.id] <= A.storySe).map((q) => String(q.numero)).filter((sid) => C.stories[sid]);
    stories.forEach((sid) => { if (!S.storiesLiberados.includes(sid)) S.storiesLiberados.push(sid); });
    const blocoStories = () => (stories.length ? falas(et.fim.stories).concat(stories.map((sid) => card('story', { sid }))) : []);

    // sem card de resultado no chat: o resultado vai para o Perfil (aviso + bolinha no ícone)
    let msgs;
    if (liberado) {
      es.concluida = true;
      S.etapa = ultima ? 'preDesafio' : 'proxima';   // depois da Etapa 3 vem o desafio final
      msgs = falas(et.fim.abertura).concat(blocoStories(), falas(et.fim.liberado));
      // o roteiro não tem fala de fim da Etapa 1: a Lina emenda direto na transição para Cotas
      if (!ultima && !et.fim.liberado) msgs = msgs.concat(msgsProximaEtapa());
    } else if (M <= A.reverSe) {
      S.etapa = 'rever';
      msgs = falas(F.rever).concat(blocoStories());
    } else {
      S.etapa = 'tentar';
      msgs = falas(F.tentar).concat(blocoStories());
    }
    salvar();
    setTimeout(perfilAtualizado, 400);
    // os stories recomendados NÃO abrem sozinhos: ficam nos cards do chat e nos Stories da Home
    falar(msgs);
  }

  /* começa a etapa seguinte: divisor com o nome da etapa → fala da Lina → vídeo do Jason */
  function msgsProximaEtapa() {
    S.e++;
    S.quizIdx = 0;
    S.quizFase = 'pergunta';
    liberarVideo(S.e);
    S.etapa = 'video';
    const et = ETAPAS[S.e];
    return [divisor(`Etapa ${S.e + 1} · ${et.nome}`)].concat(falas(et.intro), [card('video', { e: S.e })]);
  }
  function iniciarProximaEtapa() {
    if (S.e >= ETAPAS.length - 1) return;
    msgUsuario(B.proximaEtapa);
    const msgs = msgsProximaEtapa();
    salvar();
    falar(msgs);
  }

  /* ==========================================================
     VÍDEO DO JASON — vertical (9:16), em tela cheia, estilo Reels/TikTok.
     Real (videosJason/<n>.mp4) ou placeholder (cenas com legendas).
     ========================================================== */
  function abrirVideo(e) {
    fecharPaineis();
    fecharStory(true);
    pararVideo();
    const idx = Number.isInteger(e) ? e : S.e;
    ui.video = { e: idx, cena: -1, tocando: false, decorrido: 0, cc: true, timer: null, real: temVideoReal(idx), chegouFim: false };
    camada.innerHTML = `<div class="reel-feed" id="reel-feed"><div class="reel-pg" id="reel-principal" data-pg="0">${viewVideo()}</div>${htmlPaginasReel(idx)}</div>`;
    if (ui.video.real) montarVideoReal();
    vigiarReelFeed();
  }
  const pintarReel = () => { const p = document.getElementById('reel-principal'); if (p) p.innerHTML = viewVideo(); else camada.innerHTML = viewVideo(); };

  /* páginas seguintes do Reels: os itens do feed depois do vídeo aberto, e depois os de antes */
  function htmlPaginasReel(idx) {
    const itens = itensDoFeed();
    const pos = itens.findIndex((it) => it.e === idx);
    const ordem = pos >= 0 ? itens.slice(pos + 1).concat(itens.slice(0, pos)) : itens;
    return ordem.map((it, i) => (it.e !== undefined ? htmlPaginaJason(it.e, i + 1) : htmlPaginaPost(it.p, i + 1))).join('')
      + (ordem.length ? '<div class="reel-pg rp-fim"><p>Você viu tudo por aqui ✨</p><button class="btn primary" data-acao="video-fechar">Voltar pra Home</button></div>' : '');
  }
  const topoReel = () => `<div class="reel-top"><button class="icon-btn" data-acao="video-fechar" aria-label="Voltar">${ICON.back}</button><b>Reels</b></div>`;
  function htmlPaginaJason(e, n) {
    const v = videoDe(e);
    return `
      <section class="reel-pg rp-jason" data-pg="${n}" aria-label="Vídeo do Jason: ${esc(v.titulo)}">
        <button class="rp-capa" data-acao="abrir-video" data-e="${e}" aria-label="Assistir: ${esc(v.titulo)}"${estiloCapa(e)}>
          ${quadroCapa(e)}<span class="play">${ICON.play}</span>
        </button>
        ${topoReel()}
        <div class="reel-rail">${htmlLikeReel(likeJason(e))}</div>
        <div class="rp-info">
          <div class="reel-author"><span class="av jason sm">J</span><b>${esc(C.personagens.jason.nome)}</b><span>${esc(C.personagens.jason.handle)}</span></div>
          <p class="reel-title">${esc(v.titulo)}</p>
          <p class="reel-meta">🎬 Etapa ${e + 1} · ${esc(ETAPAS[e].nome)} · ⏱ ${esc(duracaoVideo(e))}</p>
        </div>
      </section>`;
  }
  function htmlLikeReel(p) {
    const curtido = !!(S.curtidas && S.curtidas[p.id]);
    const total = p.curtidas + (curtido ? 1 : 0);
    return `<button class="rail-btn rp-like ${curtido ? 'on' : ''}" data-acao="curtir" data-post="${esc(p.id)}" aria-pressed="${curtido}" aria-label="Curtir"><span>${curtido ? '♥' : '♡'}</span><small>${total ? fmtNum(total) : 'Curtir'}</small></button>`;
  }
  function htmlPaginaPost(p, n) {
    const varias = p.midias.length > 1;
    const midia = p.midias.map((m) => (m.tipo === 'video'
      ? `<div class="rp-item"><video class="rp-video" data-acao="rp-som" muted loop playsinline preload="none" ${p.capa ? `poster="${esc(p.capa)}"` : ''} src="${esc(m.src)}"></video></div>`
      : `<div class="rp-item"><img src="${esc(m.src)}" alt="" loading="lazy"></div>`)).join('');
    const av = p.foto ? `<img class="av foto sm" src="${esc(p.foto)}" alt="" loading="lazy">` : `<span class="av sm" style="background:var(--grad)">${esc((p.nome.trim()[0] || '?').toUpperCase())}</span>`;
    return `
      <section class="reel-pg rp-post ${p.meme ? 'meme' : ''}" data-pg="${n}" data-post="${esc(p.id)}" aria-label="Post de ${esc(p.nome)}">
        <div class="rp-midia ${varias ? 'carrossel' : ''}">${midia}</div>
        ${varias ? `<span class="rp-dots" aria-hidden="true">${p.midias.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</span>` : ''}
        ${topoReel()}
        <div class="reel-rail">${htmlLikeReel(p)}</div>
        <div class="rp-info">
          <div class="reel-author">${av}<b>${esc(p.nome)}${p.verificado ? ' <span class="verif" aria-label="verificado">✓</span>' : ''}</b><span>${esc(p.quando || '')}</span></div>
          ${p.legenda ? `<p class="rp-legenda">${legendaRica(p.legenda)}</p>` : ''}
        </div>
      </section>`;
  }
  /* toca só o que está na tela; o vídeo do Jason pausa quando a pessoa arrasta pra outro post */
  let obsReel = null;
  function vigiarReelFeed() {
    if (obsReel) { obsReel.disconnect(); obsReel = null; }
    const feed = document.getElementById('reel-feed');
    if (!feed) return;
    feed.querySelectorAll('.rp-midia.carrossel').forEach((c) => c.addEventListener('scroll', () => {
      const i = Math.round(c.scrollLeft / c.clientWidth);
      c.parentElement.querySelectorAll('.rp-dots i').forEach((d, j) => d.classList.toggle('on', j === i));
    }, { passive: true }));
    if (!('IntersectionObserver' in window)) return;
    obsReel = new IntersectionObserver((ents) => ents.forEach((en) => {
      const pg = en.target;
      const ativo = en.isIntersecting && en.intersectionRatio > 0.6;
      if (pg.id === 'reel-principal') {
        if (!ativo && ui.video) {
          if (ui.video.real) { const v = videoEl(); if (v && !v.paused) { v.pause(); atualizarPlayer(); } } else if (ui.video.tocando) tocarPausar();
        }
        return;
      }
      pg.querySelectorAll('.rp-video').forEach((v) => {
        if (ativo) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause();
      });
    }), { root: feed, threshold: [0, 0.6, 1] });
    feed.querySelectorAll('.reel-pg').forEach((pg) => obsReel.observe(pg));
  }

  /* Camadas: palco (cena ou <video>) → barra de progresso no topo → botões na lateral direita
     → legenda, autor, título e botão de voltar na parte de baixo. */
  function viewVideo() {
    const vv = ui.video;
    const v = videoDe(vv.e);
    return `
      <section class="reel" role="dialog" aria-modal="true" aria-label="Vídeo: ${esc(v.titulo)}">
        <div class="reel-stage" id="reel-stage">${vv.real ? '' : htmlStage()}</div>
        <div class="reel-segs" id="reel-segs" aria-hidden="true">${vv.real ? '<span><i id="seg-real"></i></span>' : htmlSegs()}</div>
        <div class="reel-top">
          <button class="icon-btn" data-acao="video-fechar" aria-label="Voltar">${ICON.back}</button>
          <b>Reels</b>
          ${vv.real ? '' : '<span class="ph-badge">Placeholder</span>'}
        </div>
        <div class="reel-rail" id="reel-rail">${htmlControles()}</div>
        <div class="reel-bottom">
          ${vv.real ? (legendasDin(v.numero) ? `<div class="cc-din ${vv.cc ? '' : 'off'}" id="cc-din" aria-hidden="true"></div>` : '') : `<div class="reel-cc ${vv.cc ? '' : 'off'}" id="reel-cc">${htmlLegenda()}</div>`}
          <div class="reel-author">
            <span class="av jason sm">J</span>
            <b>${esc(C.personagens.jason.nome)}</b><span>${esc(C.personagens.jason.handle)}</span>
          </div>
          <p class="reel-title">${esc(v.titulo)}</p>
          <p class="reel-meta">🎬 Etapa ${vv.e + 1} · ${esc(ETAPAS[vv.e].nome)} · ⏱ ${esc(duracaoVideo(vv.e))}${vv.real ? '' : ' (prevista)'}</p>
        </div>
        <div id="vcta">${htmlVideoCta()}</div>
      </section>`;
  }

  function htmlStage() {
    const vv = ui.video;
    const v = videoDe(vv.e);
    if (vv.cena < 0) {
      return `
        <button class="reel-start" data-acao="video-play" aria-label="Reproduzir">
          <span class="play">${ICON.play}</span>
          <span class="reel-start-txt"><b>Vídeo vertical do Jason</b>O vídeo definitivo entra aqui (${esc(PASTA_V)}/${v.numero}.mp4). Por enquanto, as cenas previstas do roteiro passam com legendas.</span>
        </button>`;
    }
    const cena = v.cenas[vv.cena];
    return `
      <div class="stage" data-acao="video-play" aria-hidden="true">
        <span class="scene-title">${vv.cena + 1}/${v.cenas.length} · ${esc(cena.titulo)}</span>
        ${visualCena(cena.visual)}
        ${vv.tocando ? '' : `<div class="paused-veil"><span class="play">${ICON.play}</span></div>`}
      </div>`;
  }

  function htmlSegs() {
    const vv = ui.video;
    return videoDe(vv.e).cenas.map((_, i) => `<span><i id="seg-${i}" style="width:${i < vv.cena ? 100 : i === vv.cena ? progressoCena() : 0}%"></i></span>`).join('');
  }

  function visualCena(tipo) {
    switch (tipo) {
      /* ---- Etapa 1 · Token ---- */
      case 'tokenizar':
        return `<div class="vz">
          <div class="vz-step">Participação<small>no Fundo Horizonte Global</small></div>
          <div class="vz-arrow" data-v="↓">→</div>
          <div class="vz-coin">T</div>
          <div class="vz-legend">token<small>representação digital</small></div>
        </div>`;
      case 'blockchain':
        return `<div class="vz vz-chain">
          <div class="vz-block">Ana → Lina<small>2 tokens</small></div><div class="vz-link"></div>
          <div class="vz-block">Lina → Bruno<small>1 token</small></div><div class="vz-link"></div>
          <div class="vz-block">…<small>novo bloco</small></div>
        </div>`;
      case 'significados':
        return `<div class="vz">
          <div class="vz-box a"><span class="vz-coin sm">T</span><b>Token A</b>participação num fundo</div>
          <div class="vz-legend" style="text-align:center;max-width:70px">mesma blockchain</div>
          <div class="vz-box a"><span class="vz-coin sm alt">T</span><b>Token B</b>acesso a um serviço</div>
        </div>`;
      case 'direitos':
        return `<div class="vz">
          <div class="vz-coin">T</div>
          <div class="vz-arrow" data-v="↑">←</div>
          <div class="vz-col">
            <span class="vz-co">📄 Documentos de emissão</span>
            <span class="vz-co">✍️ Contratos</span>
            <span class="vz-co">⚖️ Regras jurídicas</span>
          </div>
        </div>`;
      case 'riscos':
        return `<div class="vz">
          <div class="vz-box a"><span class="vz-emoji">🔗</span><b>Token</b>registra e transfere</div>
          <div class="vz-neq">≠</div>
          <div class="vz-box b"><span class="vz-emoji">🛡️</span><b>Garantia</b>de valor ou lucro</div>
        </div>`;
      /* ---- Etapa 2 · Cotas e Registros ---- */
      case 'cota':
        return `<div class="vz">
          <div class="vz-step">Fundo Horizonte Global<small>patrimônio (fictício)</small></div>
          <div class="vz-arrow" data-v="↓">→</div>
          <div class="vz-grid">${'<i class="on"></i>'.repeat(2)}${'<i></i>'.repeat(8)}</div>
          <div class="vz-legend">cada quadradinho = 1 cota<small>sua fatia proporcional</small></div>
        </div>`;
      case 'cotaValor':
        return `<div class="vz">
          <div class="vz-box a"><span class="vz-emoji">🧩</span><b>Valor da cota</b>não é fixo</div>
          <div class="vz-arrow" data-v="↑">←</div>
          <div class="vz-col">
            <span class="vz-co">📈📉 Ativos do fundo</span>
            <span class="vz-co">💸 Custos</span>
            <span class="vz-co">📜 Regras da estrutura</span>
          </div>
        </div>`;
      case 'registro':
        return `<div class="vz vz-chain">
          <div class="vz-block">Ana<small>10 cotas</small></div><div class="vz-link"></div>
          <div class="vz-block">Ana → Bruno<small>2 cotas</small></div><div class="vz-link"></div>
          <div class="vz-block">Histórico<small>pra consultar e conferir</small></div>
        </div>`;
      case 'registroNao':
        return `<div class="vz">
          <div class="vz-box a"><span class="vz-emoji">📒</span><b>Registro</b>documenta quem tem o quê</div>
          <div class="vz-neq">≠</div>
          <div class="vz-box b"><span class="vz-emoji">🔐</span><b>Cofre</b>nem garantia de valor</div>
        </div>`;
      case 'documentos':
        return `<div class="vz">
          <div class="vz-box a"><span class="vz-emoji">📒</span><b>Registro</b>ajuda a conferir</div>
          <div class="vz-arrow" data-v="+">+</div>
          <div class="vz-col">
            <span class="vz-co">📄 Documentos</span>
            <span class="vz-co">💸 Taxas e prazos</span>
            <span class="vz-co">⚖️ Regras e restrições</span>
          </div>
        </div>`;
      /* ---- Etapa 3 · Carteira e Riscos ---- */
      case 'carteira':
        return `<div class="vz">
          <div class="vz-box a"><span class="vz-emoji">🔑</span><b>Carteira</b>gerencia as chaves</div>
          <div class="vz-arrow" data-v="↓">→</div>
          <div class="vz-col">
            <span class="vz-co">👀 Consultar</span>
            <span class="vz-co">✍️ Autorizar operações</span>
          </div>
          <div class="vz-legend">os registros ficam na rede<small>não dentro do app</small></div>
        </div>`;
      case 'autorizar':
        return `<div class="vz">
          <div class="vz-step">✍️ Autorizar operação?<small>a carteira não decide por você</small></div>
          <div class="vz-col">
            <span class="vz-co">✔ O que estou assinando?</span>
            <span class="vz-co">✔ Pra quem vai?</span>
            <span class="vz-co">✔ Quanto?</span>
          </div>
        </div>`;
      case 'semGarantia':
        return `<div class="vz">
          <div class="vz-box a"><span class="vz-emoji">⚙️</span><b>Tecnologia ok</b>representa e controla</div>
          <div class="vz-neq">≠</div>
          <div class="vz-box b"><span class="vz-emoji">📈</span><b>Lucro garantido</b>mercado, câmbio, liquidez</div>
        </div>`;
      case 'cambio':
        return `<div class="vz">
          <div class="vz-col">
            <span class="vz-co">📉 Ativo (em dólar)</span>
            <span class="vz-co">💵 Dólar frente ao real</span>
          </div>
          <div class="vz-arrow" data-v="↓">→</div>
          <div class="vz-step">Resultado em reais<small>os dois juntos</small></div>
        </div>`;
      case 'diversificar':
        return `<div class="vz">
          <div class="vz-box a"><span class="vz-emoji">🧺</span><b>Ativos e riscos diferentes</b>menos concentração</div>
          <div class="vz-neq">≠</div>
          <div class="vz-box b"><span class="vz-emoji">🛡️</span><b>Risco zero</b>perdas ainda podem acontecer</div>
        </div>`;
      default:
        return '';
    }
  }

  /* botões da lateral direita (todos funcionais) */
  function htmlControles() {
    const vv = ui.video;
    const v = videoDe(vv.e);
    const b = (acao, icone, rotulo, extra) => `
      <button class="rail-btn" data-acao="${acao}" aria-label="${rotulo}" ${extra || ''}><span>${icone}</span><small>${rotulo}</small></button>`;
    const like = htmlLikeReel(likeJason(vv.e));
    if (vv.real) {
      const el = videoEl();
      const tocando = el && !el.paused && !el.ended;
      const mudo = el && el.muted;
      return like + b('video-play', tocando ? ICON.pause : ICON.play, tocando ? 'Pausar' : 'Play')
        + b('video-prev', ICON.prev, '−10s')
        + b('video-next', ICON.next, '+10s')
        + (v.legendas || legendasDin(v.numero) ? b('video-cc', ICON.cc, 'Legenda', `aria-pressed="${vv.cc}"`) : '')
        + b('video-som', mudo ? ICON.mudo : ICON.som, mudo ? 'Sem som' : 'Som');
    }
    return like + b('video-play', vv.tocando ? ICON.pause : ICON.play, vv.tocando ? 'Pausar' : 'Play')
      + b('video-prev', ICON.prev, 'Voltar', vv.cena <= 0 ? 'disabled' : '')
      + b('video-next', ICON.next, 'Avançar', vv.cena >= v.cenas.length - 1 ? 'disabled' : '')
      + b('video-cc', ICON.cc, 'Legenda', `aria-pressed="${vv.cc}"`)
      + `<span class="rail-count">${Math.max(vv.cena + 1, 0)}/${v.cenas.length}</span>`;
  }

  function htmlLegenda() {
    const vv = ui.video;
    if (vv.cena < 0) return 'Toque no ▶ para começar.';
    return esc(videoDe(vv.e).cenas[vv.cena].legenda);
  }

  /* Quando o vídeo termina, chega uma notificação da Lina (prévia da próxima fala dela).
     Tocar na notificação volta pro Direct. Só aparece quando a conversa está esperando esse vídeo. */
  function htmlVideoCta() {
    const vv = ui.video;
    if (!vv || !vv.chegouFim) return '';
    if (vv.e !== S.e || !['video', 'rever'].includes(S.etapa)) return '';
    const previa = fmt(ETAPAS[vv.e].perguntas[0].texto.split('\n')[0]).replace(/\*\*/g, '');
    return `
      <button class="reel-notif" data-acao="video-voltar-chat" aria-label="Notificação da Lina: ${esc(previa)}. Toque para responder.">
        <span class="av lina sm" aria-hidden="true">L</span>
        <span class="rn-txt"><b>${esc(C.personagens.lina.nome)} <i>agora</i></b><span>${esc(previa)}</span></span>
      </button>`;
  }

  const duracaoCena = (i) => Math.max(6000, videoDe(ui.video.e).cenas[i].legenda.length * 55);
  const progressoCena = () => (ui.video && ui.video.cena >= 0 ? Math.min(100, (ui.video.decorrido / duracaoCena(ui.video.cena)) * 100) : 0);
  const videoEl = () => document.querySelector('#reel-stage video');

  function atualizarPlayer() {
    if (!ui.video) return;
    const c = document.getElementById('reel-rail');
    if (c) c.innerHTML = htmlControles();
    if (ui.video.real) {
      const el = videoEl();
      const veu = document.getElementById('reel-veil');
      if (veu && el) veu.hidden = !el.paused;
      const cd = document.getElementById('cc-din');
      if (cd) cd.classList.toggle('off', !ui.video.cc);
      return;
    }
    const p = document.getElementById('reel-stage');
    const s = document.getElementById('reel-segs');
    const l = document.getElementById('reel-cc');
    if (p) p.innerHTML = htmlStage();
    if (s) s.innerHTML = htmlSegs();
    if (l) { l.innerHTML = htmlLegenda(); l.classList.toggle('off', !ui.video.cc); }
  }

  function tocarPausar() {
    const vv = ui.video;
    if (!vv) return;
    if (vv.real) {
      const el = videoEl();
      if (!el) return;
      if (el.paused || el.ended) el.play().catch(() => { el.muted = true; el.play().catch(() => {}); atualizarPlayer(); });
      else el.pause();
      return;
    }
    if (vv.cena < 0) { vv.cena = 0; vv.decorrido = 0; }
    vv.tocando = !vv.tocando;
    if (vv.tocando && vv.cena === videoDe(vv.e).cenas.length - 1 && vv.decorrido >= duracaoCena(vv.cena)) vv.decorrido = 0;
    clearInterval(vv.timer);
    if (vv.tocando) vv.timer = setInterval(tickVideo, 100);
    atualizarPlayer();
  }
  function tickVideo() {
    const vv = ui.video;
    if (!vv || !vv.tocando) return;
    vv.decorrido += 100;
    const seg = document.getElementById('seg-' + vv.cena);
    if (seg) seg.style.width = progressoCena() + '%';
    if (vv.decorrido >= duracaoCena(vv.cena)) {
      if (vv.cena < videoDe(vv.e).cenas.length - 1) irCena(vv.cena + 1);
      else { vv.tocando = false; clearInterval(vv.timer); marcarAssistido(); atualizarPlayer(); }
    }
  }
  function irCena(i) {
    const vv = ui.video;
    const total = videoDe(vv.e).cenas.length;
    vv.cena = Math.max(0, Math.min(total - 1, i));
    vv.decorrido = 0;
    if (vv.cena === total - 1) marcarAssistido();
    atualizarPlayer();
  }
  function pularReal(seg) {
    const el = videoEl();
    if (!el || !isFinite(el.duration)) return;
    el.currentTime = Math.max(0, Math.min(el.duration, el.currentTime + seg));
  }
  function marcarAssistido() {
    const vv = ui.video;
    if (!vv || vv.chegouFim) return;
    vv.chegouFim = true;
    const es = S.etapas[vv.e];
    if (!es.videoAssistido) { es.videoAssistido = true; S.tempos['fimVideo' + (vv.e + 1)] = Date.now(); salvar(); }
    const cta = document.getElementById('vcta');
    if (cta) cta.innerHTML = htmlVideoCta();
  }

  /* vídeo real: videosJason/<n>.mp4 (capa <n>.jpg/.png e legenda <n>.vtt opcionais) */
  /* Legendas dinâmicas (videosJason/legendas.js), no estilo do YouTube: até 2 linhas,
     as palavras surgem conforme o Jason fala */
  const cacheLeg = {};
  function legendasDin(n) {
    const L = window.LEGENDAS_JASON && window.LEGENDAS_JASON[n];
    if (!L || !L.length) return null;
    if (cacheLeg[n]) return cacheLeg[n];
    const blocos = [];
    let cur = null;
    L.forEach(([t, i, f]) => {
      if (cur && (cur.n + t.length + 1 > 62 || i - cur.f > 1)) { blocos.push(cur); cur = null; }
      if (!cur) cur = { i, f, p: [], n: 0 };
      cur.p.push({ t, i, f }); cur.f = f; cur.n += t.length + 1;
      if (/[.!?]$/.test(t) && cur.n > 24) { blocos.push(cur); cur = null; }
    });
    if (cur) blocos.push(cur);
    return (cacheLeg[n] = blocos);
  }
  function vigiarLegendaDin(el, leg) {
    let bloco = -2, palavra = -2, raf = 0;
    const pintar = () => {
      const box = document.getElementById('cc-din');
      if (!box) return;
      const t = el.currentTime;
      let k = -1;
      for (let j = 0; j < leg.length; j++) {
        const b = leg[j];
        if (b.i - 0.05 > t) break;
        const ate = j + 1 < leg.length ? Math.min(b.f + 1.5, leg[j + 1].i - 0.05) : b.f + 1.5;
        if (t < ate) { k = j; break; }
      }
      let w = -1;
      if (k >= 0) leg[k].p.forEach((x, j) => { if (x.i - 0.03 <= t) w = j; });
      if (k === bloco && w === palavra) return;
      bloco = k; palavra = w;
      box.innerHTML = k < 0 || w < 0 ? '' : `<span class="cc-bloco">${leg[k].p.slice(0, w + 1).map((x) => esc(x.t)).join(' ')}</span>`;
    };
    const loop = () => { if (!el.isConnected) return; pintar(); raf = requestAnimationFrame(loop); };
    const parar = () => { cancelAnimationFrame(raf); pintar(); };
    el.addEventListener('play', () => { cancelAnimationFrame(raf); loop(); });
    el.addEventListener('pause', parar);
    el.addEventListener('ended', parar);
    el.addEventListener('seeked', pintar);
  }

  function montarVideoReal() {
    const vv = ui.video;
    const v = videoDe(vv.e);
    const n = v.numero;
    const p = document.getElementById('reel-stage');
    p.innerHTML = `
      <video class="reel-video" playsinline preload="auto" src="${esc(MIDIA.videos[n].src)}" ${MIDIA.capas[n] ? `poster="${esc(MIDIA.capas[n])}"` : ''}>
        ${v.legendas ? `<track kind="subtitles" srclang="pt-BR" label="Português" src="${esc(`${PASTA_V}/${n}.vtt`)}" default>` : ''}
      </video>
      <button class="stage-tap" data-acao="video-play" aria-label="Reproduzir ou pausar">
        <span class="paused-veil" id="reel-veil"><span class="play">${ICON.play}</span></span>
      </button>`;
    const el = p.querySelector('video');
    const leg = legendasDin(n);
    if (leg) vigiarLegendaDin(el, leg);
    el.addEventListener('timeupdate', () => {
      const seg = document.getElementById('seg-real');
      if (seg && el.duration) seg.style.width = (el.currentTime / el.duration) * 100 + '%';
      if (el.duration && el.currentTime / el.duration > 0.9) marcarAssistido();
    });
    el.addEventListener('ended', () => { marcarAssistido(); atualizarPlayer(); });
    el.addEventListener('play', atualizarPlayer);
    el.addEventListener('pause', atualizarPlayer);
    el.addEventListener('volumechange', atualizarPlayer);
    el.addEventListener('error', () => {
      if (!ui.video) return;
      delete MIDIA.videos[n];
      ui.video.real = false;
      pintarReel();
      toast('Não foi possível carregar o vídeo. Mostrando o roteiro com legendas.');
    });
    el.play().catch(() => atualizarPlayer());   // sem autoplay: fica no ▶
  }

  function pararVideo() {
    if (!ui.video) return;
    clearInterval(ui.video.timer);
    const el = videoEl();
    if (el) el.pause();
  }

  function fecharVideo(irChat) {
    const vv = ui.video;
    const viuTudo = !!(vv && vv.chegouFim);
    const e = vv ? vv.e : S.e;
    pararVideo();
    ui.video = null;
    if (obsReel) { obsReel.disconnect(); obsReel = null; }
    camada.innerHTML = '';
    if (irChat) { S.tab = 'direct'; S.naoLidas = 0; }

    if (e === S.e && S.etapa === 'video' && ES().videoAssistido) {   // 1ª vez: depois do vídeo, perguntas
      salvar(); render();
      iniciarRodada('video', []);
      return;
    }
    if (e === S.e && S.etapa === 'rever' && viuTudo) {               // reviu o vídeo: nova tentativa
      salvar(); render();
      novaRodada('video', []);
      return;
    }
    salvar();
    render();
  }

  /* ==========================================================
     STORIES DA LINA (abrem em sequência quando há mais de um)
     Com storiesLina/<n>.mp4|jpg|png o arquivo substitui os slides de texto.
     ========================================================== */
  const DUR_SLIDE = 7000;
  const slidesStory = (sid) => (MIDIA.stories[sid] ? [{ midia: MIDIA.stories[sid] }] : C.stories[sid].slides);
  const storyVideo = () => camada.querySelector('.story video');
  const slideAtual = () => slidesStory(ui.story.sid)[ui.story.i];
  const ehVideoStory = () => { const s = ui.story && slideAtual(); return !!(s && s.midia && s.midia.tipo === 'video'); };

  function abrirStory(sid, fila) {
    if (!C.stories[sid] || ui.video) return;
    fecharPaineis();
    fecharStory(true);
    ui.story = { sid, i: 0, decorrido: 0, pausado: false, timer: null, fila: fila || [], acabou: false };
    renderStory();
    ui.story.timer = setInterval(tickStory, 50);
  }

  function renderStory() {
    const st = ui.story;
    const s = C.stories[st.sid];
    const slides = slidesStory(st.sid);
    const slide = slides[st.i];
    const m = slide.midia;
    const segs = slides.map((_, i) => `<span><i id="sseg-${i}" style="width:${i < st.i ? 100 : 0}%"></i></span>`).join('');
    let fundo = '';
    if (m && m.tipo === 'video') fundo = `<div class="smedia"><video playsinline preload="auto" src="${esc(m.src)}"></video></div>`;
    else if (m) fundo = `<div class="smedia"><img src="${esc(m.src)}" alt="${esc(s.titulo)}"></div>`;
    const corpo = m ? '<div class="sfill"></div>' : `
        <div class="sbody">
          <span class="stitle">${esc(conceito(s.conceito).nome)} · ${st.i + 1}/${slides.length}</span>
          <div class="semoji" aria-hidden="true">${slide.emoji}</div>
          <p>${rich(slide.texto)}</p>
        </div>`;
    camada.innerHTML = `
      <section class="story ${m ? 'media' : ''}" style="--c1:${s.cor[0]};--c2:${s.cor[1]}" role="dialog" aria-modal="true" aria-label="Story da Lina: ${esc(s.titulo)}">
        ${fundo}
        <div class="sbar" aria-hidden="true">${segs}</div>
        <header>
          <span class="av lina sm">L</span>
          <div class="who"><b>${esc(C.personagens.lina.nome)}</b><span>${esc(s.titulo)}${st.fila.length ? ` · mais ${st.fila.length}` : ''}</span></div>
          <button class="icon-btn" data-acao="story-fechar" aria-label="Fechar story">${ICON.close}</button>
        </header>
        ${corpo}
        <button class="stap l" data-acao="story-prev" aria-label="Anterior"></button>
        <button class="stap r" data-acao="story-next" aria-label="Próximo"></button>
        ${m && m.tipo === 'video' ? '<button class="ssom" id="ssom" data-acao="story-som" hidden>🔇 Toque pra ativar o som</button>' : ''}
        <footer id="sfoot">${htmlStoryFoot()}</footer>
      </section>`;
    if (m && m.tipo === 'video') {
      const el = storyVideo();
      el.addEventListener('ended', () => { if (!ui.story) return; ui.story.acabou = true; atualizarStoryFoot(); });
      el.addEventListener('error', () => {
        if (!ui.story) return;
        delete MIDIA.stories[ui.story.sid];
        ui.story.i = 0; ui.story.decorrido = 0;
        renderStory();
      });
      el.play().catch(() => {
        el.muted = true;
        const bt = document.getElementById('ssom');
        if (bt) bt.hidden = false;
        el.play().catch(() => {});
      });
    }
  }

  function htmlStoryFoot() {
    const st = ui.story;
    const slides = slidesStory(st.sid);
    const ultimo = st.i === slides.length - 1;
    const esperandoVideo = ehVideoStory() && !st.acabou;
    if (ultimo && !esperandoVideo) return `<button class="btn block" data-acao="story-fim">${st.fila.length ? 'Próximo story →' : 'Entendi! 💛'}</button>`;
    return `<span class="tip">${esperandoVideo ? 'Toque à direita pra pular · segure pra pausar' : 'Toque para avançar · segure para pausar'}</span>`;
  }
  function atualizarStoryFoot() { const f = document.getElementById('sfoot'); if (f && ui.story) f.innerHTML = htmlStoryFoot(); }

  function tickStory() {
    const st = ui.story;
    if (!st) return;
    const seg = document.getElementById('sseg-' + st.i);
    if (ehVideoStory()) {
      const el = storyVideo();
      if (el && el.duration && seg) seg.style.width = Math.min(100, (el.currentTime / el.duration) * 100) + '%';
      return;
    }
    if (st.pausado) return;
    const total = slidesStory(st.sid).length;
    st.decorrido += 50;
    if (seg) seg.style.width = Math.min(100, (st.decorrido / DUR_SLIDE) * 100) + '%';
    if (st.decorrido >= DUR_SLIDE && st.i < total - 1) { st.i++; st.decorrido = 0; renderStory(); }
  }

  function storyPasso(d) {
    const st = ui.story;
    if (!st) return;
    if (ehVideoStory()) {
      const el = storyVideo();
      if (d < 0 && el) { el.currentTime = 0; st.acabou = false; el.play().catch(() => {}); atualizarStoryFoot(); return; }
      if (d > 0) { concluirStory(); return; }
    }
    const total = slidesStory(st.sid).length;
    const n = st.i + d;
    if (n < 0) { st.decorrido = 0; return; }
    if (n >= total) { concluirStory(); return; }
    st.i = n; st.decorrido = 0;
    renderStory();
  }

  /* terminou o story: abre o próximo da fila, se houver */
  function concluirStory() {
    const fila = ui.story ? ui.story.fila : [];
    fecharStory(fila.length > 0);
    if (fila.length) abrirStory(fila[0], fila.slice(1));
  }

  function fecharStory(silencioso) {
    if (!ui.story) return;
    clearInterval(ui.story.timer);
    const el = storyVideo();
    if (el) el.pause();
    const sid = ui.story.sid;
    ui.story = null;
    camada.innerHTML = '';
    if (!S.storiesVistos.includes(sid)) { S.storiesVistos.push(sid); salvar(); }
    if (!silencioso && S.tab !== 'direct') render();
  }

  let pressaoInicio = 0;
  camada.addEventListener('pointerdown', (e) => {
    if (ui.story && e.target.closest('.stap')) {
      ui.story.pausado = true; pressaoInicio = Date.now();
      const el = ehVideoStory() && storyVideo();
      if (el) el.pause();
    }
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) =>
    camada.addEventListener(ev, () => {
      if (!ui.story || !ui.story.pausado) return;
      ui.story.pausado = false;
      const el = ehVideoStory() && storyVideo();
      if (el && !ui.story.acabou) el.play().catch(() => {});
    }));
  const toqueCurto = () => { const ok = !pressaoInicio || Date.now() - pressaoInicio < 350; pressaoInicio = 0; return ok; };

  /* ==========================================================
     PAINEL EM TELA CHEIA (resultados) — dividem a #camada
     ========================================================== */
  const camadaOcupada = () => !!(ui.video || ui.story || ui.painel);
  function fecharPaineis() {
    if (!ui.painel) return;
    ui.painel = null;
    camada.innerHTML = '';
  }

  /* ==========================================================
     DESAFIO FINAL — resposta aberta (sem nota) + 5 decisões (2 ou 0 pontos)
     ========================================================== */
  const DF = C.desafioFinal;
  const DEC = DF.decisoes;

  function iniciarDesafio() {
    msgUsuario(B.desafio);
    S.etapa = 'desafioAberta';
    S.tempos.inicioDesafio = Date.now();
    salvar();
    falar([divisor('Desafio final')].concat(falas(DF.situacao))).then(() => {
      const t = document.getElementById('f-aberta');
      if (t) t.focus();
    });
  }

  document.addEventListener('input', (e) => {
    if (e.target.id !== 'f-aberta') return;
    S.desafio.rascunho = e.target.value;
    salvar();
    const ok = e.target.value.trim().length >= (DF.minimoCaracteres || 1);
    const b = document.getElementById('btn-aberta');
    const h = document.getElementById('aberta-hint');
    if (b) b.disabled = !ok;
    if (h) h.textContent = ok ? 'Escreva do seu jeito — não tem resposta-modelo.' : 'Escreva pelo menos uma frase 🙂';
  });

  function enviarAberta() {
    const t = (S.desafio.rascunho || '').trim();
    if (t.length < (DF.minimoCaracteres || 1) || ui.animando) return;
    S.desafio.aberta = t;
    S.desafio.abertaEm = Date.now();
    msgUsuario(t);
    S.etapa = 'desafioDecisoes';
    S.desafio.idx = 0;
    salvar();
    falar(falas(DF.ponte).concat([txt(DEC[0].texto)]));
  }

  /* 5 decisões: a Lina pergunta uma por vez e o usuário responde tocando numa resposta */
  function responderDecisao(q, L) {
    const d = S.desafio;
    if (ui.animando || S.etapa !== 'desafioDecisoes' || d.concluido || d.respostas[q.id]) return;
    msgUsuario(q.opcoes[L]);
    d.respostas[q.id] = L;
    d.idx = (d.idx || 0) + 1;
    const prox = DEC[d.idx];
    if (prox) { salvar(); falar([txt(prox.texto)]); return; }
    finalizarDesafio();
  }

  function finalizarDesafio() {
    const d = S.desafio;
    if (DEC.some((x) => !d.respostas[x.id]) || d.concluido) return;
    contarInativo();
    d.pontos = {};
    DEC.forEach((x) => { d.pontos[x.id] = d.respostas[x.id] === x.correta ? 2 : 0; });
    d.total = Object.values(d.pontos).reduce((a, b) => a + b, 0);
    d.concluido = true;
    d.concluidoEm = Date.now();
    S.tempos.fim = d.concluidoEm;
    S.resultadoFinal = calcularResultados();
    enviarResultados();
    S.etapa = 'fim';
    salvar();
    setTimeout(perfilAtualizado, 400);
    // encerramento da Lina → resultado, pontuação e gráfico de evolução
    const fimMsgs = falas(DF.encerramento).concat([card('resultados'), divisor(DF.divisor)]);
    const total = S.mensagens.length + fimMsgs.length;
    falar(fimMsgs).then(() => {
      setTimeout(() => { if (S.tab === 'direct' && !camadaOcupada() && S.mensagens.length === total) abrirResultados(); }, 450);
    });
  }

  /* ==========================================================
     MÉTRICA DE EVOLUÇÃO — diagnóstico (antes) × jornada × desafio (depois)
     Escalas: diagnóstico e desafio 0/1/2 pontos → 0/50/100%. Jornada = média M da etapa.
     Nada é inventado: sem dado → null → "não foi possível calcular".
     ========================================================== */
  function calcularResultados() {
    const d = S.desafio;
    const competencias = C.competencias.map((c) => {
      const dq = DIAG.find((x) => x.competencia === c.id);
      const dResp = dq && S.diagnostico.respostas[dq.id];
      const inicial = dResp ? opcao(dq, dResp).pontos * 50 : null;

      const es = S.etapas[c.etapa];
      const aprovado = es.resultados.find((r) => r.liberado) || es.resultados[es.resultados.length - 1] || null;
      const jornada = aprovado ? Math.round(aprovado.M) : null;

      const decs = DEC.filter((x) => x.eixo === c.id);
      const temTodas = d.concluido && decs.length && decs.every((x) => d.pontos && d.pontos[x.id] !== undefined);
      const final = temTodas ? Math.round((decs.reduce((a, x) => a + d.pontos[x.id], 0) / decs.length) * 50) : null;

      return {
        id: c.id, nome: c.nome, inicial, final,
        diferenca: inicial !== null && final !== null ? final - inicial : null,
        jornada, tentativas: es.resultados.length,
        notasJornada: aprovado ? aprovado.notas : null
      };
    });
    return {
      competencias,
      desafio: {
        aberta: d.aberta,
        respostas: Object.assign({}, d.respostas),
        pontos: Object.assign({}, d.pontos),
        total: d.total,
        aproveitamento: d.total !== undefined ? Math.round((d.total / (DEC.length * 2)) * 100) : null
      },
      diagnostico: Object.assign({}, S.diagnostico.respostas),
      tempo: calcularTempo(),
      concluidoEm: d.concluidoEm ? new Date(d.concluidoEm).toISOString() : null
    };
  }

  /* ==========================================================
     ENVIO PARA A PLANILHA — uma linha por conclusão do desafio final (sem limite de linhas).
     POST "simples" (text/plain) para o App da Web do Google Apps Script. Primeiro tenta lendo a
     resposta (CORS): só marca como enviado quando a planilha confirma {ok:true}. Se a planilha
     estiver ocupada (muita gente terminando junto) ou sem internet, tenta de novo sozinho
     (5 s, 15 s, 45 s, 2 min…), ao reabrir o app e quando a conexão voltar.
     O ID é único por conclusão; a planilha ignora um ID repetido, então reenviar não duplica.
     ========================================================== */
  function novoId() {
    try { if (crypto.randomUUID) return crypto.randomUUID(); } catch (e) { /* segue */ }
    return 'p-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }
  function registroPlanilha() {
    const rf = S.resultadoFinal;
    const tp = rf.tempo || {};
    const seg = (ms) => (ms === null || ms === undefined ? '' : Math.round(ms / 1000));
    const mmss = (ms) => { if (ms === null || ms === undefined) return ''; const s = Math.round(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
    const pct = (v) => (v === null || v === undefined ? '' : v);
    const p = S.user.perfil ? perfilInv(S.user.perfil) : null;
    const r = {
      'ID': idEnvio(),
      'ID do participante': S.participante || '',
      'Tipo de entrada': semPerfil() ? 'Visitante (sem cadastro)' : 'Com cadastro',
      'Concluído em': new Date(S.desafio.concluidoEm).toLocaleString('pt-BR'),
      'Nome': S.user.nome,
      'Idade': S.user.idade,
      'Tempo inativo (min:seg)': mmss(tp.inativoMs || 0),
      'Perfil de investidor': p ? p.nome : '',
      'Tempo total (min:seg)': mmss(tp.totalMs),
      'Tempo total (segundos)': seg(tp.totalMs),
      [`Dentro da meta de ${META_MIN} min`]: tp.dentroDaMeta === null || tp.dentroDaMeta === undefined ? '' : (tp.dentroDaMeta ? 'Sim' : 'Não'),
      'Desafio final (0 a 10)': rf.desafio.total,
      'Desafio final (%)': pct(rf.desafio.aproveitamento)
    };
    rf.competencias.forEach((c) => {
      r[`${c.nome} · diagnóstico (%)`] = pct(c.inicial);
      r[`${c.nome} · etapa (%)`] = pct(c.jornada);
      r[`${c.nome} · desafio final (%)`] = pct(c.final);
      r[`${c.nome} · evolução (p.p.)`] = pct(c.diferenca);
      r[`${c.nome} · tentativas na etapa`] = c.tentativas;
    });
    (tp.trechos || []).forEach((t) => { r[`Tempo · ${t.nome} (segundos)`] = seg(t.ms); });
    r['Resposta aberta do desafio'] = rf.desafio.aberta || '';
    r['Tempo inativo (segundos)'] = seg(tp.inativoMs || 0);
    r['Gênero'] = S.user.genero === 'f' ? 'Feminino' : (S.user.genero === 'm' ? 'Masculino' : '');
    return r;
  }
  /* um ID por conclusão: o mesmo aparelho pode gerar várias linhas (após "Recomeçar") */
  const idEnvio = () => (S.envio && S.envio.legado && S.participante)
    ? S.participante   // envio da versão antiga: mesmo ID de antes, a planilha ignora se já chegou
    : `${S.participante || novoId()}-${Number(S.desafio.concluidoEm || 0).toString(36)}`;
  let enviando = false;
  let reenvio = null;
  const ESPERAS = [5000, 15000, 45000, 120000, 300000];
  function marcarEnviado() { S.envio.ok = true; S.envio.conf = true; S.envio.em = Date.now(); S.envio.erro = null; salvar(); }
  function tentarDeNovo(motivo) {
    S.envio.erro = String(motivo || 'falhou').slice(0, 200); salvar();
    clearTimeout(reenvio);
    reenvio = setTimeout(enviarResultados, ESPERAS[Math.min(S.envio.tentativas - 1, ESPERAS.length - 1)]);
  }
  function enviarResultados() {
    const url = C.coleta && C.coleta.url;
    if (!url || enviando || !S.resultadoFinal || !S.user || (S.envio && S.envio.ok)) return;
    enviando = true;
    clearTimeout(reenvio);
    S.envio = Object.assign({ ok: false, tentativas: 0 }, S.envio);
    S.envio.tentativas++;
    salvar();
    const corpo = JSON.stringify(registroPlanilha());
    const opcoes = { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: corpo };
    fetch(url, opcoes)
      .then((r) => r.json())
      .then((j) => { if (j && j.ok) marcarEnviado(); else tentarDeNovo(j && j.erro); })
      .catch(() => {
        // sem resposta legível (CORS bloqueado ou rede): manda "às cegas" (no-cors) e confere de novo depois.
        // Se já tinha chegado, a planilha ignora o ID repetido.
        return fetch(url, Object.assign({ mode: 'no-cors', keepalive: true }, opcoes))
          .then(() => { if (S.envio.tentativas >= 3) marcarEnviado(); else tentarDeNovo('sem confirmação'); })
          .catch(() => {
            try { if (navigator.sendBeacon) navigator.sendBeacon(url, new Blob([corpo], { type: 'text/plain;charset=utf-8' })); } catch (e) { /* segue */ }
            tentarDeNovo('sem internet');
          });
      })
      .finally(() => { enviando = false; });
  }
  window.addEventListener('online', enviarResultados);

  /* ==========================================================
     MÉTRICA DE TEMPO — do 1º "Continuar" da criação de conta até finalizar o desafio.
     Tempo de relógio (inclui pausas). Cada trecho vem de um horário salvo em S.tempos
     ou no resultado que liberou a etapa, então dá pra rastrear onde o tempo foi gasto.
     ========================================================== */
  const META_MIN = (C.app && C.app.metaMinutos) || 15;
  function calcularTempo() {
    const t = S.tempos;
    if (!t.inicio) return null;
    const liberouEm = (e) => { const r = S.etapas[e].resultados.find((x) => x.liberado); return r && r.em ? r.em : null; };
    const fim = S.desafio.concluidoEm || null;
    const marcos = [
      { id: 'cadastro', nome: 'Criar conta e boas-vindas', ate: t.inicioDiagnostico },
      { id: 'diagnostico', nome: 'Diagnóstico inicial', ate: t.fimDiagnostico },
      { id: 'etapa1', nome: 'Etapa 1 · Token', ate: liberouEm(0) },
      { id: 'etapa2', nome: 'Etapa 2 · Cotas e Registros', ate: liberouEm(1) },
      { id: 'etapa3', nome: 'Etapa 3 · Carteira e Riscos', ate: liberouEm(2) },
      { id: 'desafio', nome: 'Desafio final', ate: fim }
    ];
    let anterior = t.inicio;
    const trechos = marcos.map((m) => {
      const ms = m.ate && anterior ? Math.max(0, m.ate - anterior) : null;
      if (m.ate) anterior = m.ate;
      return { id: m.id, nome: m.nome, ms, ate: m.ate ? new Date(m.ate).toISOString() : null };
    });
    const totalMs = fim ? fim - t.inicio : null;
    return {
      inicio: new Date(t.inicio).toISOString(),
      fim: fim ? new Date(fim).toISOString() : null,
      totalMs,
      metaMinutos: META_MIN,
      dentroDaMeta: totalMs === null ? null : totalMs <= META_MIN * 60000,
      inativoMs: S.inativoMs || 0,
      trechos
    };
  }
  function fmtTempo(ms) {
    if (ms === null || ms === undefined) return '—';
    const s = Math.round(ms / 1000);
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
    if (h) return `${h}h ${String(m).padStart(2, '0')}min`;
    return m ? `${m}min ${String(r).padStart(2, '0')}s` : `${r}s`;
  }
  /* ==========================================================
     TEMPO INATIVO — dentro do tempo total (do início até finalizar o desafio), soma:
     • o tempo com o app em segundo plano ou fechado (aba escondida, celular bloqueado);
     • o tempo parado na tela além de 1 minuto sem tocar, clicar, rolar ou digitar.
     Assistir a um vídeo do Jason ou a um Story da Lina conta como ativo.
     ========================================================== */
  const LIMIAR_INATIVO = 60000;
  let ultimaAcao = Date.now();
  let ultimoTick = Date.now();
  const trilhaEmAndamento = () => !!(S.tempos && S.tempos.inicio && !(S.desafio && S.desafio.concluido));
  function assistindo() {
    try {
      if (ui.video) { if (ui.video.real) { const v = videoEl(); return !!(v && !v.paused && !v.ended); } return !!ui.video.tocando; }
      if (ui.story) { const v = storyVideo(); return !!(v && !v.paused && !v.ended); }
    } catch (e) { /* segue */ }
    return false;
  }
  function contarInativo() {
    const agora = Date.now();
    const dt = Math.max(0, agora - ultimoTick);
    ultimoTick = agora;
    if (!trilhaEmAndamento()) return;
    S.inativoMs = S.inativoMs || 0;
    if (document.hidden) S.inativoMs += dt;
    else if (!assistindo()) {
      const parado = agora - ultimaAcao;
      if (parado > LIMIAR_INATIVO) S.inativoMs += Math.min(dt, parado - LIMIAR_INATIVO);
    }
    S.inativoVisto = agora;
  }
  function registrarAcao() { contarInativo(); ultimaAcao = Date.now(); }
  ['pointerdown', 'keydown', 'wheel', 'touchstart', 'input'].forEach((ev) => document.addEventListener(ev, registrarAcao, { capture: true, passive: true }));
  document.addEventListener('scroll', registrarAcao, { capture: true, passive: true });
  document.addEventListener('visibilitychange', () => { contarInativo(); if (!document.hidden) ultimaAcao = Date.now(); salvar(); });
  window.addEventListener('pagehide', () => { contarInativo(); salvar(); });
  setInterval(() => { const antes = S.inativoMs || 0; contarInativo(); if ((S.inativoMs || 0) !== antes || Date.now() % 30000 < 5000) salvar(); }, 5000);
  /* app fechado e reaberto no meio da trilha: o intervalo fechado conta como inativo */
  if (trilhaEmAndamento() && S.inativoVisto) { S.inativoMs = (S.inativoMs || 0) + Math.max(0, Date.now() - S.inativoVisto); S.inativoVisto = Date.now(); salvar(); }

  const hora = (iso) => new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  function htmlTempo(tp) {
    if (!tp) return '<p class="muted small">Não foi possível calcular o tempo: o horário de início não foi registrado.</p>';
    const maior = Math.max(1, ...tp.trechos.map((x) => x.ms || 0));
    const dentro = tp.dentroDaMeta;
    return `
      <div class="tempo-total">
        <b>${fmtTempo(tp.totalMs)}</b>
        <span class="tempo-meta ${dentro === null ? '' : dentro ? 'ok' : 'acima'}">${dentro === null ? 'Ainda em andamento'
          : dentro ? `✓ Dentro da meta de ${tp.metaMinutos} min` : `⚠ Passou da meta de ${tp.metaMinutos} min (+${fmtTempo(tp.totalMs - tp.metaMinutos * 60000)})`}</span>
      </div>
      <div class="tempo-lista">${tp.trechos.map((x) => `
        <div class="tempo-row">
          <span class="nome">${esc(x.nome)}</span><span class="val">${fmtTempo(x.ms)}</span>
          <div class="tempo-bar"><i style="width:${x.ms ? Math.max(2, (x.ms / maior) * 100) : 0}%"></i></div>
        </div>`).join('')}
      </div>
      <p class="muted small">Tempo inativo: <b>${fmtTempo(tp.inativoMs || 0)}</b> (app em segundo plano ou mais de 1 min sem tocar na tela; assistindo vídeo conta como ativo).</p>
      <p class="muted small">Início no 1º “Continuar” da criação de conta (${hora(tp.inicio)})${tp.fim ? ` · fim ao finalizar o desafio (${hora(tp.fim)})` : ''}. É tempo de relógio: se o app ficou aberto parado, esse tempo também conta.</p>`;
  }

  const minusc = (s) => s.charAt(0).toLowerCase() + s.slice(1);
  const maiusc = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const pp = (n) => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n) + ' p.p.';

  /* feedback da Lina sobre as 5 decisões, montado a partir dos acertos e erros reais */
  function feedbackDesafio(r) {
    const ok = DEC.filter((x) => r.desafio.pontos[x.id] === 2);
    const err = DEC.filter((x) => r.desafio.pontos[x.id] !== 2);
    const abre = ok.length === DEC.length ? 'Uau, você mandou muito! 🤩'
      : ok.length >= 3 ? 'Boa!'
      : ok.length >= 1 ? 'Valeu por encarar o desafio!'
      : 'Valeu por encarar o desafio! Esse era o mais difícil de todos 😅';
    const conect = ['Você', 'Também', 'E ainda', 'Além disso,', 'E'];
    const frases = ok.map((x, i) => `${conect[i]} ${x.acerto}.`);
    let html = `<p>${esc([abre].concat(frases).join(' '))}</p>`;
    if (err.length === 1) {
      html += `<p>${esc(`Só vale revisar um detalhe: ${err[0].erro}.`)}</p>`;
    } else if (err.length > 1) {
      html += `<p>Vale revisar ${err.length === DEC.length ? 'esses pontos' : `${err.length} pontos`}:</p><ul>${err.map((x) => `<li>${esc(maiusc(x.erro))}.</li>`).join('')}</ul>`;
    }
    html += `<p>${esc(err.length ? 'Dá uma passada nos conteúdos marcados aqui embaixo, que vai ficar bem mais tranquilo! 💪' : 'Agora você já sabe o que olhar com calma antes de qualquer decisão. 💛')}</p>`;
    return html;
  }

  /* comentário da Lina sobre a evolução: competência com maior avanço e a que mais pede atenção */
  function comentarioEvolucao(r) {
    const val = r.competencias.filter((c) => c.diferenca !== null);
    if (!val.length) return 'Dessa vez não consegui comparar o começo com o fim, porque faltou alguma das respostas. Mas o que você fez nas etapas tá aqui embaixo! 😉';
    const maior = val.reduce((a, c) => (c.diferenca > a.diferenca ? c : a));
    const atencao = val.reduce((a, c) => (c.final < a.final || (c.final === a.final && c.diferenca < a.diferenca) ? c : a));
    const partes = [];
    if (maior.diferenca > 0) partes.push(`Olha só! Você teve um avanço muito legal na parte de ${minusc(maior.nome)} (${pp(maior.diferenca)})!`);
    else if (val.every((c) => c.final === 100)) partes.push('Você já chegou mandando bem e fechou o desafio acertando tudo nas três partes! 🤩');
    else partes.push('Comparando o começo com o fim, os números ficaram parecidos — e tudo bem, cada pessoa chega de um jeito.');
    if (atencao.final < 100 && atencao !== maior) {
      partes.push(atencao.diferenca < 0
        ? `Em ${minusc(atencao.nome)}, o desafio ficou abaixo do que você marcou no começo — acontece! Às vezes a gente só percebe as pegadinhas depois de estudar mais a fundo.`
        : `Já em ${minusc(atencao.nome)}, ainda temos alguns pontos pra explorar.`);
    } else if (atencao.final < 100) {
      partes.push(`Mesmo assim, em ${minusc(atencao.nome)} ainda dá pra explorar mais um pouquinho.`);
    }
    partes.push('Mas agora você já sabe o que precisa observar antes de analisar um investimento internacional!');
    return partes.join(' ');
  }

  function interpretacao(c) {
    if (c.diferenca === null) return 'Não foi possível calcular a evolução: falta o diagnóstico inicial ou o desafio final.';
    if (c.diferenca > 0) return `Avançou ${pp(c.diferenca)} em relação ao diagnóstico.`;
    if (c.diferenca === 0) return c.final === 100 ? 'Manteve o resultado máximo do começo ao fim.' : 'Mesmo resultado do diagnóstico.';
    return `Ficou ${pp(c.diferenca)} — o desafio mostrou pontos que o diagnóstico não tinha mostrado. Vale revisar.`;
  }

  /* gráfico de barras agrupadas: competências × (diagnóstico, desafio final) — 0 a 100% */
  function htmlGraficoEvolucao(r) {
    const barra = (v, serie, nome) => {
      const rot = serie === 'ini' ? 'Diagnóstico inicial' : 'Desafio final';
      if (v === null) return `<div class="evo-bar ${serie} vazio" title="${esc(nome)} · ${rot}: sem dado"><span>—</span></div>`;
      return `<div class="evo-bar ${serie}" style="--h:${v}%" title="${esc(nome)} · ${rot}: ${v}%"><span>${v}%</span></div>`;
    };
    const resumo = r.competencias.map((c) => `${c.nome}: diagnóstico ${c.inicial === null ? 'sem dado' : c.inicial + '%'}, desafio final ${c.final === null ? 'sem dado' : c.final + '%'}`).join('; ');
    return `
      <figure class="evo" role="img" aria-label="Gráfico de evolução. ${esc(resumo)}.">
        <div class="evo-legend" aria-hidden="true"><span><i class="sw ini"></i>Diagnóstico inicial</span><span><i class="sw fin"></i>Desafio final</span></div>
        <div class="evo-plot" aria-hidden="true">
          <div class="evo-axis"><span>100%</span><span>50%</span><span>0%</span></div>
          <div class="evo-area">
            <div class="evo-grid"><i></i><i></i><i></i></div>
            <div class="evo-groups">${r.competencias.map((c) => `
              <div class="evo-group"><div class="evo-bars">${barra(c.inicial, 'ini', c.nome)}${barra(c.final, 'fin', c.nome)}</div></div>`).join('')}
            </div>
          </div>
        </div>
        <div class="evo-labels" aria-hidden="true">${r.competencias.map((c) => `<span>${esc(c.nome)}</span>`).join('')}</div>
      </figure>`;
  }

  function htmlCardResultados() {
    const r = S.resultadoFinal;
    return `
      <button class="chatcard res-card" data-acao="abrir-resultados"><span class="cc-body">
        <span class="dc-ico" aria-hidden="true">📊</span>
        <b>Seus resultados</b>
        <span class="muted">${r ? `Desafio final: ${r.desafio.total}/10 · evolução do começo ao fim` : 'Toque para ver'}</span>
      </span></button>`;
  }

  function abrirResultados() {
    if (!S.resultadoFinal) return;
    pararVideo(); ui.video = null; fecharStory(true);
    ui.painel = 'resultados';
    camada.innerHTML = viewResultados();
    setTimeout(() => {
      camada.querySelectorAll('.bar > i[data-w]').forEach((i) => { i.style.width = i.dataset.w + '%'; });
    }, 40);
  }

  function viewResultados() {
    const r = S.resultadoFinal;
    const D = r.desafio;
    const errados = DEC.filter((x) => D.pontos[x.id] !== 2);
    const etapasRevisar = [...new Set(errados.map((x) => C.competencias.find((c) => c.id === x.eixo).etapa))];
    const quando = r.concluidoEm ? new Date(r.concluidoEm) : null;
    const criterios = DEC.map((x, i) => {
      const ok = D.pontos[x.id] === 2;
      return `
        <div class="metric">
          <div class="metric-top"><span class="name">${i + 1}. ${esc(x.criterio)}</span><span class="val">${D.pontos[x.id]}/2</span></div>
          <div class="bar"><i class="fill-${ok ? 'forte' : 'revisar'}" data-w="${ok ? 100 : 0}"></i></div>
          <div class="metric-meta"><span class="status st-${ok ? 'forte' : 'revisar'}">${ok ? '✓ Acertou' : '↺ Vale revisar'}</span></div>
        </div>`;
    }).join('');
    const tabela = r.competencias.map((c) => `
      <tr>
        <th scope="row">${esc(c.nome)}</th>
        <td>${c.inicial === null ? '—' : c.inicial + '%'}</td>
        <td>${c.final === null ? '—' : c.final + '%'}</td>
        <td class="${c.diferenca === null ? '' : c.diferenca > 0 ? 'pos' : c.diferenca < 0 ? 'neg' : ''}">${c.diferenca === null ? '—' : pp(c.diferenca)}</td>
      </tr>
      <tr class="interp"><td colspan="4">${esc(interpretacao(c))}</td></tr>`).join('');
    const jornada = r.competencias.map((c, i) => `
      <div class="metric">
        <div class="metric-top"><span class="name">Etapa ${i + 1} · ${esc(c.nome)}</span><span class="val ${c.jornada === null ? 'na' : ''}">${c.jornada === null ? '—' : c.jornada + '%'}</span></div>
        <div class="bar ${c.jornada === null ? 'na' : ''}">${c.jornada === null ? '' : `<i class="fill-${status({ valor: c.jornada, n: 2, temVideo: true }).id}" data-w="${c.jornada}"></i>`}</div>
        <div class="metric-meta"><span>${c.jornada === null ? 'Sem respostas nesta etapa' : `Média das 3 perguntas${c.tentativas > 1 ? ` · tentativa ${c.tentativas} (todas ficam salvas)` : ''}`}</span></div>
      </div>`).join('');

    return `
      <section class="sheet resultados" role="dialog" aria-modal="true" aria-label="Seus resultados">
        <header class="sheet-top">
          <button class="icon-btn" data-acao="r-fechar" aria-label="Fechar resultados">${ICON.close}</button>
          <div class="who"><b>Seus resultados</b><span>com a Lina</span></div>
        </header>
        <div class="sheet-scroll">

          <div class="card tempo-card">
            <h3>⏱ Seu tempo</h3>
            ${htmlTempo(r.tempo || calcularTempo())}
          </div>

          <div class="card">
            <h3>Desafio final</h3>
            <div class="score-big"><b>${D.total}<small>/10</small></b><span>${D.aproveitamento}% de aproveitamento nas 5 situações</span></div>
            <div class="metrics">${criterios}</div>
          </div>

          <div class="card">
            <h3>O que você disse pro seu amigo</h3>
            <blockquote class="aberta-quote">${esc(D.aberta || '')}</blockquote>
            <p class="muted small">Essa resposta não recebe nota: ela fica aqui como registro do seu raciocínio.</p>
          </div>

          <div class="msg lina"><span class="av lina" aria-hidden="true">L</span><div class="bubble rich">${feedbackDesafio(r)}</div></div>

          ${etapasRevisar.length ? `
          <div class="card">
            <h3>Pra revisar</h3>
            <div class="review-list">${etapasRevisar.map((e) => `
              <button class="review-item" data-acao="abrir-video" data-e="${e}">
                <span class="ring seen"><span class="av jason sm">J</span></span>
                <span><b>Etapa ${e + 1} · ${esc(ETAPAS[e].nome)}</b><span>${esc(errados.filter((x) => C.competencias.find((c) => c.id === x.eixo).etapa === e).map((x) => x.criterio).join(' · '))} · rever o vídeo do Jason</span></span>
              </button>`).join('')}
            </div>
          </div>` : ''}

          <div class="card">
            <h3>Sua evolução</h3>
            <p class="muted small">Diagnóstico inicial (antes dos vídeos) × desafio final, nas mesmas três competências.</p>
            ${htmlGraficoEvolucao(r)}
            <table class="evo-table">
              <thead><tr><th scope="col">Competência</th><th scope="col">Início</th><th scope="col">Final</th><th scope="col">Diferença</th></tr></thead>
              <tbody>${tabela}</tbody>
            </table>
            <p class="muted small">A diferença está em <b>pontos percentuais (p.p.)</b>: é o final menos o início, não uma porcentagem de crescimento. Desafio final: Tokens = situação 3; Cotas e registros = situação 4; Carteira e riscos = média das situações 1, 2 e 5. São poucas perguntas, com dificuldades diferentes — é um retrato desta experiência, não uma medida definitiva do seu conhecimento.</p>
          </div>

          <div class="msg lina"><span class="av lina" aria-hidden="true">L</span><div class="bubble">${esc(comentarioEvolucao(r))}</div></div>

          <div class="card">
            <h3>Durante a jornada</h3>
            <p class="muted small">Média das 3 perguntas de cada etapa, na tentativa que liberou a etapa. Mostra o desempenho nas atividades — não é uma prova de domínio do conteúdo.</p>
            <div class="metrics">${jornada}</div>
          </div>

          ${quando ? `<p class="disclaimer">Concluído em ${quando.toLocaleDateString('pt-BR')} às ${quando.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })} · dados salvos só neste aparelho.</p>` : ''}
          <p class="disclaimer">${esc(C.app.aviso)}</p>
        </div>
        <footer class="sheet-foot"><button class="btn primary block" data-acao="r-fechar">Voltar pra conversa</button></footer>
      </section>`;
  }

  /* aviso "Perfil atualizado" + bolinha de notificação no ícone do Perfil */
  function perfilAtualizado() {
    if (S.tab !== 'perfil') { S.perfilNovidades = (S.perfilNovidades || 0) + 1; salvar(); atualizarBadge(); }
    toast({ titulo: 'Perfil atualizado', texto: 'Seu mapa de aprendizagem mudou. Toque pra ver.', icone: '📈', tab: 'perfil' });
  }

  /* ---------------- toast ---------------- */
  let toastTimer = null;
  function toast(msg) {
    if (msg && typeof msg === 'object') {
      toastEl.innerHTML = `<span class="tn-ico" aria-hidden="true">${esc(msg.icone || '🔔')}</span><span class="tn-txt"><b>${esc(msg.titulo)}</b>${msg.texto ? `<span>${esc(msg.texto)}</span>` : ''}</span>${msg.tab ? '<span class="tn-go" aria-hidden="true">›</span>' : ''}`;
      toastEl.className = 'toast card' + (msg.tab ? ' clicavel' : '');
      toastEl.onclick = msg.tab ? () => { toastEl.classList.remove('show'); if (ui.video) fecharVideo(false); if (ui.story) fecharStory(true); fecharPaineis(); trocarTab(msg.tab); } : null;
    } else {
      toastEl.textContent = msg;
      toastEl.className = 'toast';
      toastEl.onclick = null;
    }
    void toastEl.offsetWidth;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
  }

  /* ==========================================================
     AÇÕES
     ========================================================== */
  const acoes = {
    'cad-proximo': () => {
      const c = ui.cad;
      c.erro = {};
      if (!nomeValido(c.nome)) c.erro.nome = 'Digite pelo menos 2 letras.';
      if (!idadeValida(c.idade)) c.erro.idade = 'Digite uma idade entre 10 e 120 anos.';
      if (!c.genero) c.erro.genero = 'Escolha uma das opções.';
      if (c.erro.nome || c.erro.idade || c.erro.genero) { render(); return; }
      // métrica de tempo: o relógio começa no clique válido em "Criar conta"
      if (!S.tempos.inicio) S.tempos.inicio = Date.now();
      concluirCadastro();
    },
    'cad-sem-perfil': () => entrarSemPerfil(),
    'cad-genero': (el) => {
      ui.cad.genero = el.dataset.id;
      document.querySelectorAll('.gen-opt').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.id === ui.cad.genero)));
      const err = document.getElementById('err-genero'); if (err) err.textContent = '';
      const btn = document.getElementById('btn-cad1');
      if (btn) btn.disabled = !(nomeValido(ui.cad.nome) && idadeValida(ui.cad.idade) && !!ui.cad.genero);
    },
    'entrar': entrarNoApp,
    'tab': (el) => trocarTab(el.dataset.tab),
    'chip': (el) => {
      if (ui.animando) return;
      const fn = ui.chips[Number(el.dataset.i)];
      ui.chips = [];
      const comp = document.getElementById('composer');
      if (comp) comp.innerHTML = '';
      if (fn) fn();
    },
    'curtir': (el) => {
      const id = el.dataset.post;
      S.curtidas = S.curtidas || {};
      if (S.curtidas[id]) delete S.curtidas[id]; else S.curtidas[id] = Date.now();
      salvar();
      if (el.classList.contains('rp-like')) {
        const p0 = likePorId(id);
        if (p0) { const n = document.createElement('div'); n.innerHTML = htmlLikeReel(p0); const b = n.firstElementChild; if (S.curtidas[id]) b.classList.add('pop'); el.replaceWith(b); }
        return;
      }
      const mj = /^jason-(\d+)$/.exec(id);
      if (mj) {
        const bar = el.closest('.pa-acoes');
        if (bar) { const n = document.createElement('div'); n.innerHTML = htmlAcoesJason(Number(mj[1])); const nb = n.firstElementChild; if (S.curtidas[id]) nb.querySelector('.pa-like').classList.add('pop'); bar.replaceWith(nb); }
        return;
      }
      const art = el.closest('.post');
      const p = postPorId(id);
      if (art && p) {
        const sc = app.querySelector('.scroll'); const top = sc ? sc.scrollTop : 0;
        const novo = document.createElement('div'); novo.innerHTML = htmlPostExtra(p).trim();
        const el2 = novo.firstElementChild;
        const midiaVelha = art.querySelector('.pa-midia'); const midiaNova = el2.querySelector('.pa-midia');
        if (midiaVelha && midiaNova) midiaNova.replaceWith(midiaVelha);   // não reinicia o vídeo nem o carrossel
        art.replaceWith(el2);
        if (S.curtidas[id]) el2.querySelector('.pa-like').classList.add('pop');
        if (sc) sc.scrollTop = top;
      }
    },
    'pa-som': (el) => {
      const ligar = el.muted;
      app.querySelectorAll('.pa-video').forEach((v) => { v.muted = true; const s = v.parentElement.querySelector('.pa-som'); if (s) s.innerHTML = ICON.mudo; });
      el.muted = !ligar;
      if (ligar) { const p = el.play(); if (p && p.catch) p.catch(() => {}); }
      const s = el.parentElement.querySelector('.pa-som'); if (s) s.innerHTML = ligar ? ICON.som : ICON.mudo;
    },
    'rp-som': (el) => {
      const ligar = el.muted;
      document.querySelectorAll('.rp-video').forEach((v) => { v.muted = true; });
      el.muted = !ligar;
      const p = el.play(); if (p && p.catch) p.catch(() => {});
      toast(ligar ? '🔊 Som ligado' : '🔇 Sem som');
    },
    'abrir-video': (el) => abrirVideo(el.dataset.e !== undefined ? Number(el.dataset.e) : S.e),
    'video-play': tocarPausar,
    'video-prev': () => { if (ui.video.real) pularReal(-10); else irCena(ui.video.cena - 1); },
    'video-next': () => {
      if (ui.video.real) { pularReal(10); return; }
      if (ui.video.cena < 0) { ui.video.tocando = true; clearInterval(ui.video.timer); ui.video.timer = setInterval(tickVideo, 100); }
      irCena(ui.video.cena + 1);
    },
    'video-cc': () => {
      ui.video.cc = !ui.video.cc;
      const el = ui.video.real && videoEl();
      if (el && el.textTracks[0]) el.textTracks[0].mode = ui.video.cc ? 'showing' : 'hidden';
      atualizarPlayer();
    },
    'video-som': () => { const el = videoEl(); if (el) el.muted = !el.muted; },
    'video-fechar': () => fecharVideo(false),
    'video-voltar-chat': () => fecharVideo(true),
    'abrir-story': (el) => abrirStory(el.dataset.sid),
    'story-next': () => { if (toqueCurto()) storyPasso(1); },
    'story-prev': () => { if (toqueCurto()) storyPasso(-1); },
    'story-fim': concluirStory,
    'story-fechar': () => fecharStory(),
    'story-som': (el) => { const v = storyVideo(); if (v) { v.muted = false; v.play().catch(() => {}); } el.hidden = true; },
    'enviar-aberta': enviarAberta,
    'abrir-resultados': abrirResultados,
    'r-fechar': () => { fecharPaineis(); render(); },
    'reset': () => {
      if (!window.confirm('Apagar sua conta e todas as respostas deste aparelho e recomeçar?')) return;
      try { localStorage.removeItem(KEY); } catch (e) { /* ignora */ }
      pararVideo(); ui.video = null; fecharStory(true); fecharPaineis();
      S = novoEstado();
      ui.mostradas = 0; ui.animando = false; ui.digitando = false; ui.selecao = {};
      ui.cad = { nome: '', idade: '', genero: null, erro: {} };
      render();
    }
  };

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-acao]');
    if (!el || el.disabled) return;
    const fn = acoes[el.dataset.acao];
    if (fn) { e.preventDefault(); fn(el, e); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (ui.alerta) fecharAlerta();
      else if (ui.story) fecharStory();
      else if (ui.video) fecharVideo(false);
      else if (ui.painel) { fecharPaineis(); render(); }
    }
    if (ui.story && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) storyPasso(e.key === 'ArrowRight' ? 1 : -1);
  });

  /* ---------------- início ---------------- */
  try { ['mpii-glina-2026-v1', 'mpii-glina-2026-v2', 'mpii-glina-2026-v3', 'mpii-glina-2026-v4', 'mpii-glina-2026-v5', 'mpii-glina-2026-v6', 'mpii-glina-2026-v7'].forEach((k) => localStorage.removeItem(k)); } catch (e) { /* limpa versões anteriores */ }
  const midiasProntas = sondarMidias();
  const t0Abertura = Date.now();
  Promise.race([midiasProntas, espera(1500)]).then(() => {
    render();
    const splash = document.getElementById('splash');
    if (splash) setTimeout(() => { splash.classList.add('fora'); setTimeout(() => splash.remove(), 600); }, Math.max(0, 1200 - (Date.now() - t0Abertura)));
    midiasProntas.then(() => { if (!ui.animando && !ui.video && !ui.story) render(); });
    // versão antiga marcava "enviado" sem confirmação da planilha: confere de novo (sem duplicar)
    if (S.envio && S.envio.ok && !S.envio.conf) { S.envio = { ok: false, tentativas: 0, legado: true }; salvar(); }
    enviarResultados();   // se o envio do fim da trilha ficou pendente, tenta de novo
  });
})();
