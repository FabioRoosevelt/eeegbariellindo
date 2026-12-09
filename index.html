const STORAGE_KEY = 'partiu_jeif_db_v2';

const dadosIniciais = {
  treinos: [
    { id: 1, titulo: 'Fundamentos de saque', data: '15/12 · 14h', local: 'Quadra poliesportiva', categoria: 'Fundamentos', autor: 'Coordenação' },
    { id: 2, titulo: 'Recepção e passe', data: '17/12 · 14h', local: 'Quadra poliesportiva', categoria: 'Técnica', autor: 'Coordenação' },
    { id: 3, titulo: 'Jogo-treino', data: '19/12 · 15h', local: 'Ginásio', categoria: 'Jogo', autor: 'Coordenação' }
  ],
  avisos: [
    { id: 1, titulo: 'Inscrições abertas para o JEIF', texto: 'Procure a coordenação de esportes até sexta.', categoria: 'Competição' },
    { id: 2, titulo: 'Traga sua garrafa de água', texto: 'Hidratação é parte do treino!', categoria: 'Geral' }
  ],
  videoaulas: [
    { id: 1, titulo: 'Saque por baixo', duracao: '6 min', categoria: 'Fundamentos', link: 'https://www.youtube.com/results?search_query=saque+por+baixo+volei', assistida: false },
    { id: 2, titulo: 'Manchete correta', duracao: '8 min', categoria: 'Técnica', link: 'https://www.youtube.com/results?search_query=manchete+volei', assistida: false }
  ],
  desempenho: { Saque: 72, Recepção: 65, Ataque: 58, Bloqueio: 50, 'Trabalho em equipe': 88 },
  frequencia: [
    { treino: 'Fundamentos de saque', status: 'present', texto: 'Presente' },
    { treino: 'Recepção e passe', status: 'late', texto: 'Atraso' },
    { treino: 'Jogo-treino', status: 'absent', texto: 'Ausente' }
  ],
  perfil: {
    nome: 'Atleta Exemplo',
    curso: 'Técnico em Informática',
    posicao: 'Levantador',
    matricula: '2026001'
  }
};

function clonar(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function carregarDados() {
  try {
    const salvo = localStorage.getItem(STORAGE_KEY);
    return salvo ? JSON.parse(salvo) : clonar(dadosIniciais);
  } catch (e) {
    return clonar(dadosIniciais);
  }
}

let dados = carregarDados();

function salvarDados() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dados));
  } catch (e) {}
}

const usuarios = [
  { user: 'admin', pass: 'admin123', role: 'admin', nome: 'Coordenação JEIF' },
  { user: '2026001', pass: '123', role: 'user', nome: 'Atleta Exemplo' }
];

let usuarioAtual = null;
try {
  const sessao = sessionStorage.getItem('partiu_jeif_session');
  if (sessao) usuarioAtual = JSON.parse(sessao);
} catch (e) {}

const titulos = {
  geral: 'Visão geral',
  treinos: 'Meus treinos',
  desempenho: 'Desempenho',
  frequencia: 'Frequência',
  videoaulas: 'Videoaulas',
  avisos: 'Avisos',
  perfil: 'Meu perfil'
};

const card = (html) => `<div class="card">${html}</div>`;
const busca = (id) => `<input type="search" id="${id}" placeholder="Pesquisar…">`;
const isAdmin = () => usuarioAtual && usuarioAtual.role === 'admin';

function presenca() {
  if (!dados.frequencia || !dados.frequencia.length) return 0;
  const ok = dados.frequencia.filter(f => f.status !== 'absent').length;
  return Math.round((ok / dados.frequencia.length) * 100);
}

const paginas = {
  geral: () => {
    const assistidas = dados.videoaulas.filter(v => v.assistida).length;
    return `
      <section class="hero">
        <div class="eyebrow">${isAdmin() ? 'PAINEL ADMINISTRATIVO · COORDENAÇÃO' : 'OFICINA DE VÔLEI'}</div>
        <h1>${isAdmin() ? 'GESTÃO PARTIU JEIF' : 'PARTIU JEIF!'}</h1>
        <p>${isAdmin()
          ? 'Gerencie treinos, publique avisos, adicione videoaulas e acompanhe a evolução dos atletas.'
          : 'Acompanhe treinos, assista videoaulas, envie sugestões e veja sua evolução no Campus Alagoinhas.'}</p>
      </section>
      <div class="grid">
        ${card(`<div class="eyebrow">PRÓXIMO TREINO</div><h3>${dados.treinos[0]?.titulo || 'Nenhum treino'}</h3><p>${dados.treinos[0] ? `${dados.treinos[0].data} · ${dados.treinos[0].local}` : ''}</p>`)}
        ${card(`<div class="eyebrow">FREQUÊNCIA DO ATLETA</div><div class="stat">${presenca()}%</div>`)}
        ${card(`<div class="eyebrow">VIDEOAULAS ASSISTIDAS</div><div class="stat">${assistidas}/${dados.videoaulas.length}</div>`)}
        ${card(`<div class="eyebrow">ÚLTIMO AVISO</div><h3>${dados.avisos[0]?.titulo || 'Sem avisos'}</h3><p>${dados.avisos[0]?.texto || ''}</p>`)}
      </div>`;
  },

  treinos: () => {
    const formHtml = `
      <div class="card" style="margin-bottom:20px">
        <h2>${isAdmin() ? '+ Cadastrar Novo Treino' : '+ Sugerir / Registrar Treino Extra'}</h2>
        <form id="formTreino">
          <div class="form-row">
            <input type="text" id="tTitulo" placeholder="Título do treino" required>
            <input type="text" id="tData" placeholder="Data e hora (ex: 22/12 · 14h)" required>
          </div>
          <div class="form-row">
            <input type="text" id="tLocal" placeholder="Local (ex: Ginásio)" required>
            <select id="tCategoria">
              <option value="Fundamentos">Fundamentos</option>
              <option value="Técnica">Técnica</option>
              <option value="Jogo">Jogo</option>
              <option value="Físico">Físico</option>
            </select>
          </div>
          <button type="submit" class="btn-primary">${isAdmin() ? 'Publicar Treino' : 'Enviar Treino'}</button>
        </form>
      </div>`;
    return formHtml + busca('q') + `<div class="grid" id="lista"></div>`;
  },

  avisos: () => {
    const formAdmin = isAdmin() ? `
      <div class="card" style="margin-bottom:20px">
        <h2>+ Publicar Novo Aviso</h2>
        <form id="formAviso">
          <div class="form-row">
            <input type="text" id="aTitulo" placeholder="Título do aviso" required>
            <select id="aCategoria">
              <option value="Competição">Competição</option>
              <option value="Geral">Geral</option>
              <option value="Urgente">Urgente</option>
            </select>
          </div>
          <textarea id="aTexto" rows="2" placeholder="Mensagem do aviso..." required></textarea>
          <button type="submit" class="btn-primary">Publicar Aviso</button>
        </form>
      </div>` : '';
    return formAdmin + busca('q') + `<div class="grid" id="lista"></div>`;
  },

  videoaulas: () => {
    const formAdmin = isAdmin() ? `
      <div class="card" style="margin-bottom:20px">
        <h2>+ Adicionar Videoaula</h2>
        <form id="formVideo">
          <div class="form-row">
            <input type="text" id="vTitulo" placeholder="Título da aula" required>
            <input type="text" id="vDuracao" placeholder="Duração (ex: 10 min)" required>
          </div>
          <div class="form-row">
            <input type="url" id="vLink" placeholder="Link do YouTube (https://...)" required>
            <select id="vCategoria">
              <option value="Fundamentos">Fundamentos</option>
              <option value="Técnica">Técnica</option>
              <option value="Tática">Tática</option>
            </select>
          </div>
          <button type="submit" class="btn-primary">Salvar Videoaula</button>
        </form>
      </div>` : '';
    return formAdmin + busca('q') + `<div class="grid" id="lista"></div>`;
  },

  desempenho: () => {
    if (isAdmin()) {
      const inputs = Object.entries(dados.desempenho).map(([k, v]) => `
        <div class="freq-row">
          <label for="skill_${k}"><strong>${k}</strong> (0 a 100)</label>
          <input type="number" id="skill_${k}" data-skill="${k}" min="0" max="100" value="${v}" style="width:90px;margin:0">
        </div>`).join('');
      return card(`
        <h2>Avaliação Técnica do Atleta (${dados.perfil.nome})</h2>
        <form id="formDesempenho">
          ${inputs}
          <button type="submit" class="btn-primary" style="margin-top:14px">Salvar Notas</button>
        </form>
      `);
    }
    return card(`<h2>Minha Avaliação Técnica</h2>` +
      Object.entries(dados.desempenho).map(([k, v]) =>
        `<div>${k} <b style="float:right">${v}%</b></div><div class="bar"><i style="width:${v}%"></i></div>`
      ).join('')
    );
  },

  frequencia: () => {
    const resumo = `<div class="grid">${card(`<div class="eyebrow">PRESENÇA GERAL</div><div class="stat">${presenca()}%</div>`)}</div><br>`;
    if (isAdmin()) {
      const rows = dados.frequencia.map((f, idx) => `
        <div class="freq-row">
          <span>${f.treino}</span>
          <select data-freq-idx="${idx}" class="freq-select">
            <option value="present" ${f.status === 'present' ? 'selected' : ''}>Presente</option>
            <option value="late" ${f.status === 'late' ? 'selected' : ''}>Atraso</option>
            <option value="absent" ${f.status === 'absent' ? 'selected' : ''}>Ausente</option>
          </select>
        </div>`).join('');
      return resumo + card(`<h2>Chamada · ${dados.perfil.nome}</h2>${rows}`);
    }
    return resumo + card(`<h2>Histórico de Chamada</h2>` +
      dados.frequencia.map(f => `<p>${f.treino} — <span class="${f.status}">${f.texto}</span></p>`).join('')
    );
  },

  perfil: () => {
    if (isAdmin()) {
      return card(`
        <h2>Perfil Administrativo</h2>
        <p><strong>Usuário:</strong> ${usuarioAtual.nome}</p>
        <p><strong>Permissão:</strong> Administrador (Coordenação de Esportes)</p>
        <p><strong>Campus:</strong> IF Baiano · Campus Alagoinhas</p>
        <hr style="border:0;border-top:1px solid var(--border);margin:16px 0">
        <button type="button" id="resetDemoBtn" class="btn-danger">Restaurar Dados Originais da Demo</button>
      `);
    }
    return card(`
      <h2>Meu Perfil de Atleta</h2>
      <p><strong>Nome:</strong> ${dados.perfil.nome}</p>
      <p><strong>Matrícula:</strong> ${dados.perfil.matricula}</p>
      <form id="formPerfil" style="margin-top:14px">
        <label>Curso</label>
        <input type="text" id="pCurso" value="${dados.perfil.curso}" required>
        <label>Posição em Quadra</label>
        <select id="pPosicao">
          ${['Levantador', 'Ponteiro', 'Oposto', 'Central', 'Líbero'].map(pos =>
            `<option value="${pos}" ${dados.perfil.posicao === pos ? 'selected' : ''}>${pos}</option>`
          ).join('')}
        </select>
        <button type="submit" class="btn-primary">Atualizar Meu Perfil</button>
      </form>
    `);
  }
};

const listas = {
  treinos: t => card(`
    <span class="tag">${t.categoria}</span>
    ${t.autor && t.autor !== 'Coordenação' ? `<span class="tag tag-ok">Enviado por ${t.autor}</span>` : ''}
    <h3>${t.titulo}</h3>
    <p>${t.data}<br>${t.local}</p>
    ${isAdmin() ? `<button type="button" class="btn-danger" onclick="removerItem('treinos', ${t.id})">Excluir</button>` : ''}
  `),

  avisos: a => card(`
    <span class="tag">${a.categoria}</span>
    <h3>${a.titulo}</h3>
    <p>${a.texto}</p>
    ${isAdmin() ? `<button type="button" class="btn-danger" onclick="removerItem('avisos', ${a.id})">Excluir</button>` : ''}
  `),

  videoaulas: v => card(`
    <span class="tag">${v.categoria}</span>
    ${v.assistida ? `<span class="tag tag-ok">✓ Assistida</span>` : ''}
    <h3>${v.titulo}</h3>
    <p>Duração: ${v.duracao}</p>
    <div class="card-actions">
      <a href="${v.link}" target="_blank" rel="noopener" class="btn-sm" onclick="marcarAssistida(${v.id}, true)">Assistir ▶</a>
      <button type="button" class="btn-sm btn-outline" onclick="alternarAssistida(${v.id})">${v.assistida ? 'Desmarcar' : 'Marcar vista'}</button>
      ${isAdmin() ? `<button type="button" class="btn-danger" onclick="removerItem('videoaulas', ${v.id})">Excluir</button>` : ''}
    </div>
  `)
};

window.removerItem = (tipo, id) => {
  dados[tipo] = dados[tipo].filter(item => item.id !== id);
  salvarDados();
  renderLista(tipo, document.getElementById('q')?.value || '');
};

window.marcarAssistida = (id, status) => {
  const video = dados.videoaulas.find(v => v.id === id);
  if (video) {
    video.assistida = status;
    salvarDados();
    renderLista('videoaulas', document.getElementById('q')?.value || '');
  }
};

window.alternarAssistida = (id) => {
  const video = dados.videoaulas.find(v => v.id === id);
  if (video) {
    video.assistida = !video.assistida;
    salvarDados();
    renderLista('videoaulas', document.getElementById('q')?.value || '');
  }
};

function renderLista(pagina, termo = '') {
  const el = document.getElementById('lista');
  if (!el) return;
  const itens = dados[pagina].filter(i => JSON.stringify(i).toLowerCase().includes(termo.toLowerCase()));
  el.innerHTML = itens.length ? itens.map(listas[pagina]).join('') : '<p>Nada encontrado.</p>';
}

function conectarEventosPagina(pagina) {
  if (pagina === 'treinos') {
    document.getElementById('formTreino').addEventListener('submit', e => {
      e.preventDefault();
      const novo = {
        id: Date.now(),
        titulo: document.getElementById('tTitulo').value.trim(),
        data: document.getElementById('tData').value.trim(),
        local: document.getElementById('tLocal').value.trim(),
        categoria: document.getElementById('tCategoria').value,
        autor: isAdmin() ? 'Coordenação' : dados.perfil.nome
      };
      dados.treinos.unshift(novo);
      if (isAdmin()) {
        dados.frequencia.unshift({ treino: novo.titulo, status: 'present', texto: 'Presente' });
      }
      salvarDados();
      e.target.reset();
      renderLista('treinos');
    });
  }

  if (pagina === 'avisos' && isAdmin()) {
    document.getElementById('formAviso').addEventListener('submit', e => {
      e.preventDefault();
      dados.avisos.unshift({
        id: Date.now(),
        titulo: document.getElementById('aTitulo').value.trim(),
        categoria: document.getElementById('aCategoria').value,
        texto: document.getElementById('aTexto').value.trim()
      });
      salvarDados();
      e.target.reset();
      renderLista('avisos');
    });
  }

  if (pagina === 'videoaulas' && isAdmin()) {
    document.getElementById('formVideo').addEventListener('submit', e => {
      e.preventDefault();
      dados.videoaulas.unshift({
        id: Date.now(),
        titulo: document.getElementById('vTitulo').value.trim(),
        duracao: document.getElementById('vDuracao').value.trim(),
        link: document.getElementById('vLink').value.trim(),
        categoria: document.getElementById('vCategoria').value,
        assistida: false
      });
      salvarDados();
      e.target.reset();
      renderLista('videoaulas');
    });
  }

  if (pagina === 'desempenho' && isAdmin()) {
    document.getElementById('formDesempenho').addEventListener('submit', e => {
      e.preventDefault();
      document.querySelectorAll('[data-skill]').forEach(inp => {
        const val = Math.max(0, Math.min(100, Number(inp.value) || 0));
        dados.desempenho[inp.dataset.skill] = val;
      });
      salvarDados();
      alert('Notas de desempenho atualizadas!');
    });
  }

  if (pagina === 'frequencia' && isAdmin()) {
    const mapaTexto = { present: 'Presente', late: 'Atraso', absent: 'Ausente' };
    document.querySelectorAll('.freq-select').forEach(sel => {
      sel.addEventListener('change', e => {
        const idx = Number(e.target.dataset.freqIdx);
        dados.frequencia[idx].status = e.target.value;
        dados.frequencia[idx].texto = mapaTexto[e.target.value];
        salvarDados();
        abrir('frequencia');
      });
    });
  }

  if (pagina === 'perfil') {
    if (isAdmin()) {
      document.getElementById('resetDemoBtn').addEventListener('click', () => {
        try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
        dados = clonar(dadosIniciais);
        alert('Dados restaurados para o padrão inicial!');
        abrir('geral');
      });
    } else {
      document.getElementById('formPerfil').addEventListener('submit', e => {
        e.preventDefault();
        dados.perfil.curso = document.getElementById('pCurso').value.trim();
        dados.perfil.posicao = document.getElementById('pPosicao').value;
        salvarDados();
        alert('Perfil atualizado com sucesso!');
      });
    }
  }
}

function abrir(pagina) {
  document.getElementById('main').innerHTML = paginas[pagina]();
  document.getElementById('crumb').textContent = titulos[pagina];
  document.querySelectorAll('#nav a[data-page]').forEach(a => a.classList.toggle('active', a.dataset.page === pagina));

  if (listas[pagina]) {
    renderLista(pagina);
    document.getElementById('q').addEventListener('input', e => renderLista(pagina, e.target.value));
  }
  conectarEventosPagina(pagina);
  document.getElementById('sidebar').classList.remove('open');
}

function iniciarSessao(userObj) {
  usuarioAtual = userObj;
  try {
    sessionStorage.setItem('partiu_jeif_session', JSON.stringify(userObj));
  } catch (e) {}

  document.getElementById('roleBadge').textContent = isAdmin() ? 'ÁREA DO ADMIN' : 'ÁREA DO ATLETA';
  document.getElementById('roleCrumb').textContent = isAdmin() ? 'Administração' : 'Área do atleta';
  document.getElementById('userTopInfo').textContent = `${userObj.nome} · Campus Alagoinhas`;

  document.getElementById('loginScreen').style.display = 'none';
  document.getElementById('appContainer').style.display = 'flex';
  abrir('geral');
}

window.fazerLogin = function(e) {
  if (e) e.preventDefault();
  const u = document.getElementById('loginUser').value.trim();
  const p = document.getElementById('loginPass').value.trim();
  const encontrado = usuarios.find(acc => acc.user === u && acc.pass === p);

  if (encontrado) {
    document.getElementById('loginErro').style.display = 'none';
    document.getElementById('loginForm').reset();
    iniciarSessao(encontrado);
  } else {
    document.getElementById('loginErro').style.display = 'block';
  }
  return false;
};

document.getElementById('logoutBtn').addEventListener('click', () => {
  usuarioAtual = null;
  try { sessionStorage.removeItem('partiu_jeif_session'); } catch (e) {}
  document.getElementById('appContainer').style.display = 'none';
  document.getElementById('loginScreen').style.display = 'flex';
});

document.querySelectorAll('#nav a[data-page]').forEach(a => a.addEventListener('click', () => abrir(a.dataset.page)));
document.getElementById('openMenu').onclick = () => document.getElementById('sidebar').classList.add('open');
document.getElementById('closeMenu').onclick = () => document.getElementById('sidebar').classList.remove('open');

if (usuarioAtual) {
  iniciarSessao(usuarioAtual);
}
