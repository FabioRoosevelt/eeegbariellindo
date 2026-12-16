const STORAGE_KEY = 'partiu_jeif_db_v4';
const SESSION_KEY = 'partiu_jeif_session_v4';

const MODALIDADES_POSICOES = {
  'Vôlei / Vôlei de Praia': [
    'Vôlei · Levantador',
    'Vôlei · Ponteiro',
    'Vôlei · Oposto',
    'Vôlei · Central',
    'Vôlei · Líbero',
    'Vôlei de Praia · Dupla'
  ],
  'Futsal / Futebol': [
    'Futsal · Goleiro',
    'Futsal · Fixo',
    'Futsal · Ala Direita',
    'Futsal · Ala Esquerda',
    'Futsal · Pivô',
    'Futebol · Zagueiro / Lateral',
    'Futebol · Meio-campista',
    'Futebol · Atacante'
  ],
  'Basquete': [
    'Basquete · Armador (PG)',
    'Basquete · Ala-Armador (SG)',
    'Basquete · Ala (SF)',
    'Basquete · Ala-Pivô (PF)',
    'Basquete · Pivô (C)',
    'Basquete 3x3'
  ],
  'Handebol': [
    'Handebol · Goleiro',
    'Handebol · Armador Central',
    'Handebol · Armador Lateral',
    'Handebol · Ponta',
    'Handebol · Pivô'
  ],
  'Atletismo': [
    'Atletismo · Corrida de Velocidade',
    'Atletismo · Meio-Fundo / Fundo',
    'Atletismo · Revezamento',
    'Atletismo · Saltos',
    'Atletismo · Arremessos / Lançamentos'
  ],
  'Esportes de Raquete': [
    'Tênis de Mesa · Individual / Duplas'
  ],
  'Individuais': [
    'Xadrez',
    'Natação'
  ],
  'Outro'[
    'Outro
  ],
};

function todasOpcoesPadrao() {
  return Object.values(MODALIDADES_POSICOES).flat();
}

function gerarOpcoesPosicaoHtml(valorAtual = 'Vôlei · Levantador') {
  const listaPadrao = todasOpcoesPadrao();
  const isOutro = valorAtual && !listaPadrao.includes(valorAtual);

  let html = '';
  for (const [esporte, posicoes] of Object.entries(MODALIDADES_POSICOES)) {
    html += `<optgroup label="${esporte}">`;
    for (const pos of posicoes) {
      const selected = (!isOutro && valorAtual === pos) ? 'selected' : '';
      html += `<option value="${pos}" ${selected}>${pos}</option>`;
    }
    html += `</optgroup>`;
  }

  html += `<optgroup label="Outra Modalidade / Posição">`;
  html += `<option value="__OUTRO__" ${isOutro ? 'selected' : ''}>Outro (especificar)</option>`;
  html += `</optgroup>`;
  return html;
}

window.verificarOutroPosicao = function(selectId, wrapId) {
  const sel = document.getElementById(selectId);
  const wrap = document.getElementById(wrapId);
  if (!sel || !wrap) return;
  wrap.style.display = sel.value === '__OUTRO__' ? 'block' : 'none';
};

const dadosIniciais = {
  usuarios: [
    {
      user: 'admin',
      pass: 'admin123',
      role: 'admin',
      nome: 'Coordenação JEIF',
      cargo: 'Professor / Coordenação de Esportes'
    },
    {
      user: '2026001',
      pass: '123',
      role: 'user',
      nome: 'Atleta Exemplo',
      curso: 'Técnico em Informática',
      posicao: 'Vôlei · Levantador',
      desempenho: { Saque: 72, Recepção: 65, Ataque: 58, Bloqueio: 50, 'Trabalho em equipe': 88 },
      frequencia: [
        { treino: 'Fundamentos de saque', status: 'present', texto: 'Presente' },
        { treino: 'Recepção e passe', status: 'late', texto: 'Atraso' },
        { treino: 'Jogo-treino', status: 'absent', texto: 'Ausente' }
      ],
      assistidas: []
    }
  ],
  treinos: [
    { id: 1, titulo: 'Fundamentos de saque', data: '15/12 · 14h', local: 'Quadra poliesportiva', categoria: 'Vôlei', autor: 'Coordenação' },
    { id: 2, titulo: 'Finalização e passe rápido', data: '17/12 · 14h', local: 'Quadra poliesportiva', categoria: 'Futsal', autor: 'Coordenação' },
    { id: 3, titulo: 'Treino coletivo integrado', data: '19/12 · 15h', local: 'Ginásio', categoria: 'Geral', autor: 'Coordenação' }
  ],
  avisos: [
    { id: 1, titulo: 'Inscrições abertas para o JEIF', texto: 'Procure a coordenação de esportes até sexta.', categoria: 'Competição' },
    { id: 2, titulo: 'Traga sua garrafa de água', texto: 'Hidratação é parte do treino!', categoria: 'Geral' }
  ],
  videoaulas: [
    { id: 1, titulo: 'Saque por baixo no vôlei', duracao: '6 min', categoria: 'Vôlei', link: 'https://www.youtube.com/results?search_query=saque+por+baixo+volei' },
    { id: 2, titulo: 'Controle de bola e passe no futsal', duracao: '8 min', categoria: 'Futsal', link: 'https://www.youtube.com/results?search_query=fundamentos+passe+futsal' }
  ]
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

let usuarioAtual = null;
try {
  const sessao = sessionStorage.getItem(SESSION_KEY);
  if (sessao) {
    const parsed = JSON.parse(sessao);
    usuarioAtual = dados.usuarios.find(u => u.user === parsed.user) || null;
  }
} catch (e) {}

let atletaSelecionadoUser = null;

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

function obterAtletas() {
  return dados.usuarios.filter(u => u.role === 'user');
}

function obterAtletaAlvo() {
  if (!isAdmin()) return usuarioAtual;
  const atletas = obterAtletas();
  if (!atletas.length) return null;
  const encontrado = atletas.find(a => a.user === atletaSelecionadoUser);
  if (encontrado) return encontrado;
  atletaSelecionadoUser = atletas[0].user;
  return atletas[0];
}

function seletorAtletaHtml() {
  const atletas = obterAtletas();
  if (!atletas.length) return '';
  const alvo = obterAtletaAlvo();
  return `
    <div class="card" style="margin-bottom:16px">
      <label class="field-label">Selecionar Aluno / Atleta</label>
      <select id="selectAtletaAdmin" style="margin-bottom:0">
        ${atletas.map(a => `<option value="${a.user}" ${alvo && alvo.user === a.user ? 'selected' : ''}>${a.nome} (${a.user}) · ${a.posicao || 'Sem modalidade'}</option>`).join('')}
      </select>
    </div>`;
}

function presenca(atleta) {
  const target = atleta || obterAtletaAlvo();
  if (!target || !target.frequencia || !target.frequencia.length) return 0;
  const ok = target.frequencia.filter(f => f.status !== 'absent').length;
  return Math.round((ok / target.frequencia.length) * 100);
}

const paginas = {
  geral: () => {
    const assistidasCount = !isAdmin() && usuarioAtual.assistidas ? usuarioAtual.assistidas.length : 0;
    const totalAtletas = obterAtletas().length;

    return `
      <section class="hero">
        <div class="eyebrow">${isAdmin() ? 'PAINEL DO PROFESSOR · COORDENAÇÃO' : `${usuarioAtual.posicao ? usuarioAtual.posicao.toUpperCase() : 'ATLETA JEIF'}`}</div>
        <h1>${isAdmin() ? 'GESTÃO PARTIU JEIF' : `OLÁ, ${usuarioAtual.nome.split(' ')[0].toUpperCase()}!`}</h1>
        <p>${isAdmin()
          ? 'Gerencie treinos, publique avisos, adicione videoaulas e acompanhe a evolução dos alunos.'
          : 'Acompanhe treinos, assista videoaulas, envie sugestões e veja sua evolução no Campus Alagoinhas.'}</p>
      </section>
      <div class="grid">
        ${card(`<div class="eyebrow">PRÓXIMO TREINO</div><h3>${dados.treinos[0]?.titulo || 'Nenhum treino'}</h3><p>${dados.treinos[0] ? `${dados.treinos[0].data} · ${dados.treinos[0].local}` : ''}</p>`)}
        ${isAdmin()
          ? card(`<div class="eyebrow">ATLETAS CADASTRADOS</div><div class="stat">${totalAtletas}</div>`)
          : card(`<div class="eyebrow">MINHA FREQUÊNCIA</div><div class="stat">${presenca(usuarioAtual)}%</div>`)}
        ${isAdmin()
          ? card(`<div class="eyebrow">VIDEOAULAS NO ACERVO</div><div class="stat">${dados.videoaulas.length}</div>`)
          : card(`<div class="eyebrow">VIDEOAULAS ASSISTIDAS</div><div class="stat">${assistidasCount}/${dados.videoaulas.length}</div>`)}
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
              <option value="Vôlei">Vôlei</option>
              <option value="Futsal">Futsal</option>
              <option value="Basquete">Basquete</option>
              <option value="Handebol">Handebol</option>
              <option value="Atletismo">Atletismo</option>
              <option value="Tênis de Mesa">Tênis de Mesa</option>
              <option value="Físico / Geral">Físico / Geral</option>
              <option value="Outro">Outro</option>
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
              <option value="Vôlei">Vôlei</option>
              <option value="Futsal">Futsal</option>
              <option value="Basquete">Basquete</option>
              <option value="Handebol">Handebol</option>
              <option value="Atletismo">Atletismo</option>
              <option value="Preparação Física">Preparação Física</option>
              <option value="Outro">Outro</option>
            </select>
          </div>
          <button type="submit" class="btn-primary">Salvar Videoaula</button>
        </form>
      </div>` : '';
    return formAdmin + busca('q') + `<div class="grid" id="lista"></div>`;
  },

  desempenho: () => {
    const alvo = obterAtletaAlvo();
    if (!alvo) {
      return card(`<h2>Desempenho</h2><p>Nenhum aluno/atleta cadastrado no sistema ainda.</p>`);
    }

    if (isAdmin()) {
      const inputs = Object.entries(alvo.desempenho).map(([k, v]) => `
        <div class="freq-row">
          <label for="skill_${k}"><strong>${k}</strong> (0 a 100)</label>
          <input type="number" id="skill_${k}" data-skill="${k}" min="0" max="100" value="${v}" style="width:90px;margin:0">
        </div>`).join('');
      return seletorAtletaHtml() + card(`
        <h2>Avaliação Técnica · ${alvo.nome}</h2>
        <form id="formDesempenho">
          ${inputs}
          <button type="submit" class="btn-primary" style="margin-top:14px">Salvar Notas</button>
        </form>
      `);
    }

    return card(`<h2>Minha Avaliação Técnica</h2>` +
      Object.entries(alvo.desempenho).map(([k, v]) =>
        `<div>${k} <b style="float:right">${v}%</b></div><div class="bar"><i style="width:${v}%"></i></div>`
      ).join('')
    );
  },

  frequencia: () => {
    const alvo = obterAtletaAlvo();
    if (!alvo) {
      return card(`<h2>Frequência</h2><p>Nenhum aluno/atleta cadastrado no sistema ainda.</p>`);
    }

    const resumo = `<div class="grid">${card(`<div class="eyebrow">PRESENÇA DE ${alvo.nome.toUpperCase()}</div><div class="stat">${presenca(alvo)}%</div>`)}</div><br>`;

    if (isAdmin()) {
      const rows = alvo.frequencia.length
        ? alvo.frequencia.map((f, idx) => `
            <div class="freq-row">
              <span>${f.treino}</span>
              <select data-freq-idx="${idx}" class="freq-select">
                <option value="present" ${f.status === 'present' ? 'selected' : ''}>Presente</option>
                <option value="late" ${f.status === 'late' ? 'selected' : ''}>Atraso</option>
                <option value="absent" ${f.status === 'absent' ? 'selected' : ''}>Ausente</option>
              </select>
            </div>`).join('')
        : '<p>Nenhum treino registrado na chamada.</p>';
      return seletorAtletaHtml() + resumo + card(`<h2>Chamada · ${alvo.nome}</h2>${rows}`);
    }

    return resumo + card(`<h2>Histórico de Chamada</h2>` +
      (alvo.frequencia.length
        ? alvo.frequencia.map(f => `<p>${f.treino} — <span class="${f.status}">${f.texto}</span></p>`).join('')
        : '<p>Nenhum registro de frequência ainda.</p>')
    );
  },

  perfil: () => {
    if (isAdmin()) {
      return card(`
        <h2>Meu Perfil (Professor / Administrador)</h2>
        <p style="color:var(--muted);font-size:14px;margin-bottom:16px">Atualize suas informações de acesso e identificação.</p>
        <form id="formPerfilAdmin">
          <label class="field-label">Nome Completo</label>
          <input type="text" id="admNome" value="${usuarioAtual.nome}" required>

          <label class="field-label">Usuário de Acesso</label>
          <input type="text" id="admUser" value="${usuarioAtual.user}" required>

          <label class="field-label">Cargo / Função</label>
          <input type="text" id="admCargo" value="${usuarioAtual.cargo || 'Professor / Coordenação de Esportes'}" required>

          <label class="field-label">Nova Senha (deixe em branco para manter a atual)</label>
          <input type="password" id="admPass" placeholder="••••••••">

          <button type="submit" class="btn-primary">Salvar Alterações</button>
        </form>
      `);
    }

    const listaPadrao = todasOpcoesPadrao();
    const isOutro = usuarioAtual.posicao && !listaPadrao.includes(usuarioAtual.posicao);

    return card(`
      <h2>Meu Perfil de Atleta</h2>
      <p style="color:var(--muted);font-size:14px;margin-bottom:16px">Edite seus dados pessoais, curso, modalidade/posição ou senha.</p>
      <form id="formPerfil">
        <label class="field-label">Nome Completo</label>
        <input type="text" id="pNome" value="${usuarioAtual.nome}" required>

        <label class="field-label">Matrícula</label>
        <input type="text" id="pMatricula" value="${usuarioAtual.user}" required>

        <label class="field-label">Curso</label>
        <input type="text" id="pCurso" value="${usuarioAtual.curso || ''}" required>

        <label class="field-label">Modalidade / Posição em Quadra ou Campo</label>
        <select id="pPosicao" onchange="verificarOutroPosicao('pPosicao', 'pPosicaoOutroWrap')">
          ${gerarOpcoesPosicaoHtml(usuarioAtual.posicao)}
        </select>

        <div id="pPosicaoOutroWrap" style="display:${isOutro ? 'block' : 'none'};">
          <input type="text" id="pPosicaoOutro" value="${isOutro ? usuarioAtual.posicao : ''}" placeholder="Especifique sua modalidade ou posição">
        </div>

        <label class="field-label">Nova Senha (deixe em branco para manter a atual)</label>
        <input type="password" id="pPass" placeholder="••••••••">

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

  videoaulas: v => {
    const assistida = !isAdmin() && Array.isArray(usuarioAtual.assistidas) && usuarioAtual.assistidas.includes(v.id);
    return card(`
      <span class="tag">${v.categoria}</span>
      ${assistida ? `<span class="tag tag-ok">✓ Assistida</span>` : ''}
      <h3>${v.titulo}</h3>
      <p>Duração: ${v.duracao}</p>
      <div class="card-actions">
        <a href="${v.link}" target="_blank" rel="noopener" class="btn-sm" onclick="marcarAssistida(${v.id}, true)">Assistir ▶</a>
        ${!isAdmin() ? `<button type="button" class="btn-sm btn-outline" onclick="alternarAssistida(${v.id})">${assistida ? 'Desmarcar' : 'Marcar vista'}</button>` : ''}
        ${isAdmin() ? `<button type="button" class="btn-danger" onclick="removerItem('videoaulas', ${v.id})">Excluir</button>` : ''}
      </div>
    `);
  }
};

window.removerItem = (tipo, id) => {
  dados[tipo] = dados[tipo].filter(item => item.id !== id);
  salvarDados();
  renderLista(tipo, document.getElementById('q')?.value || '');
};

window.marcarAssistida = (id, status) => {
  if (isAdmin()) return;
  if (!Array.isArray(usuarioAtual.assistidas)) usuarioAtual.assistidas = [];
  if (status && !usuarioAtual.assistidas.includes(id)) {
    usuarioAtual.assistidas.push(id);
  }
  salvarDados();
  renderLista('videoaulas', document.getElementById('q')?.value || '');
};

window.alternarAssistida = (id) => {
  if (isAdmin()) return;
  if (!Array.isArray(usuarioAtual.assistidas)) usuarioAtual.assistidas = [];
  const idx = usuarioAtual.assistidas.indexOf(id);
  if (idx >= 0) {
    usuarioAtual.assistidas.splice(idx, 1);
  } else {
    usuarioAtual.assistidas.push(id);
  }
  salvarDados();
  renderLista('videoaulas', document.getElementById('q')?.value || '');
};

function renderLista(pagina, termo = '') {
  const el = document.getElementById('lista');
  if (!el) return;
  const itens = dados[pagina].filter(i => JSON.stringify(i).toLowerCase().includes(termo.toLowerCase()));
  el.innerHTML = itens.length ? itens.map(listas[pagina]).join('') : '<p>Nada encontrado.</p>';
}

function conectarEventosPagina(pagina) {
  const selAtleta = document.getElementById('selectAtletaAdmin');
  if (selAtleta) {
    selAtleta.addEventListener('change', e => {
      atletaSelecionadoUser = e.target.value;
      abrir(pagina);
    });
  }

  if (pagina === 'treinos') {
    document.getElementById('formTreino').addEventListener('submit', e => {
      e.preventDefault();
      const novo = {
        id: Date.now(),
        titulo: document.getElementById('tTitulo').value.trim(),
        data: document.getElementById('tData').value.trim(),
        local: document.getElementById('tLocal').value.trim(),
        categoria: document.getElementById('tCategoria').value,
        autor: usuarioAtual.nome
      };
      dados.treinos.unshift(novo);
      if (isAdmin()) {
        obterAtletas().forEach(atleta => {
          atleta.frequencia.unshift({ treino: novo.titulo, status: 'present', texto: 'Presente' });
        });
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
        categoria: document.getElementById('vCategoria').value
      });
      salvarDados();
      e.target.reset();
      renderLista('videoaulas');
    });
  }

  if (pagina === 'desempenho' && isAdmin()) {
    const form = document.getElementById('formDesempenho');
    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const alvo = obterAtletaAlvo();
        document.querySelectorAll('[data-skill]').forEach(inp => {
          const val = Math.max(0, Math.min(100, Number(inp.value) || 0));
          alvo.desempenho[inp.dataset.skill] = val;
        });
        salvarDados();
        alert(`Notas de ${alvo.nome} atualizadas com sucesso!`);
      });
    }
  }

  if (pagina === 'frequencia' && isAdmin()) {
    const mapaTexto = { present: 'Presente', late: 'Atraso', absent: 'Ausente' };
    const alvo = obterAtletaAlvo();
    document.querySelectorAll('.freq-select').forEach(sel => {
      sel.addEventListener('change', e => {
        const idx = Number(e.target.dataset.freqIdx);
        alvo.frequencia[idx].status = e.target.value;
        alvo.frequencia[idx].texto = mapaTexto[e.target.value];
        salvarDados();
        abrir('frequencia');
      });
    });
  }

  if (pagina === 'perfil') {
    if (isAdmin()) {
      document.getElementById('formPerfilAdmin').addEventListener('submit', e => {
        e.preventDefault();
        const novoUser = document.getElementById('admUser').value.trim();
        const conflito = dados.usuarios.some(u => u !== usuarioAtual && u.user === novoUser);
        if (conflito) {
          alert('Este nome de usuário já está em uso por outra conta.');
          return;
        }
        usuarioAtual.nome = document.getElementById('admNome').value.trim();
        usuarioAtual.user = novoUser;
        usuarioAtual.cargo = document.getElementById('admCargo').value.trim();
        const novaSenha = document.getElementById('admPass').value.trim();
        if (novaSenha) usuarioAtual.pass = novaSenha;

        salvarDados();
        atualizarTopoSessao();
        alert('Perfil administrativo atualizado com sucesso!');
        abrir('perfil');
      });
    } else {
      document.getElementById('formPerfil').addEventListener('submit', e => {
        e.preventDefault();
        const novaMat = document.getElementById('pMatricula').value.trim();
        const conflito = dados.usuarios.some(u => u !== usuarioAtual && u.user === novaMat);
        if (conflito) {
          alert('Esta matrícula já está cadastrada em outra conta.');
          return;
        }

        const selPos = document.getElementById('pPosicao').value;
        const outroPos = document.getElementById('pPosicaoOutro').value.trim();
        if (selPos === '__OUTRO__' && !outroPos) {
          alert('Por favor, especifique sua modalidade ou posição.');
          return;
        }

        usuarioAtual.nome = document.getElementById('pNome').value.trim();
        usuarioAtual.user = novaMat;
        usuarioAtual.curso = document.getElementById('pCurso').value.trim();
        usuarioAtual.posicao = selPos === '__OUTRO__' ? outroPos : selPos;
        const novaSenha = document.getElementById('pPass').value.trim();
        if (novaSenha) usuarioAtual.pass = novaSenha;

        salvarDados();
        atualizarTopoSessao();
        alert('Seu perfil foi atualizado com sucesso!');
        abrir('perfil');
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

function atualizarTopoSessao() {
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ user: usuarioAtual.user }));
  } catch (e) {}
  document.getElementById('roleBadge').textContent = isAdmin() ? 'ÁREA DO PROFESSOR' : 'ÁREA DO ATLETA';
  document.getElementById('roleCrumb').textContent = isAdmin() ? 'Professor / Admin' : 'Área do atleta';
  document.getElementById('userTopInfo').textContent = `${usuarioAtual.nome} · Campus Alagoinhas`;
}

function iniciarSessao(userObj) {
  usuarioAtual = userObj;
  atualizarTopoSessao();
  document.getElementById('loginScreen').style.display = 'none';
  document.getElementById('appContainer').style.display = 'flex';
  abrir('geral');
}

/* FUNÇÕES DA TELA DE LOGIN / CADASTRO */
window.alternarAbaAuth = function(aba) {
  const isLogin = aba === 'login';
  document.getElementById('tabLogin').classList.toggle('active', isLogin);
  document.getElementById('tabCadastro').classList.toggle('active', !isLogin);
  document.getElementById('loginForm').style.display = isLogin ? 'block' : 'none';
  document.getElementById('cadastroForm').style.display = isLogin ? 'none' : 'block';
  document.getElementById('loginErro').style.display = 'none';
  document.getElementById('cadErro').style.display = 'none';
};

window.alternarCamposCadastro = function() {
  const role = document.getElementById('cadRole').value;
  const isAtleta = role === 'user';
  document.getElementById('camposAtletaCad').style.display = isAtleta ? 'block' : 'none';
  document.getElementById('lblCadUser').textContent = isAtleta ? 'Matrícula' : 'Usuário ou SIAPE';
  document.getElementById('cadUser').placeholder = isAtleta ? 'Ex: 2026002' : 'Ex: prof.carlos';
};

window.fazerLogin = function(e) {
  if (e) e.preventDefault();
  const u = document.getElementById('loginUser').value.trim();
  const p = document.getElementById('loginPass').value.trim();
  const encontrado = dados.usuarios.find(acc => acc.user === u && acc.pass === p);

  if (encontrado) {
    document.getElementById('loginErro').style.display = 'none';
    document.getElementById('loginForm').reset();
    iniciarSessao(encontrado);
  } else {
    document.getElementById('loginErro').style.display = 'block';
  }
  return false;
};

window.criarConta = function(e) {
  if (e) e.preventDefault();
  const role = document.getElementById('cadRole').value;
  const nome = document.getElementById('cadNome').value.trim();
  const user = document.getElementById('cadUser').value.trim();
  const pass = document.getElementById('cadPass').value.trim();
  const erroEl = document.getElementById('cadErro');

  if (dados.usuarios.some(acc => acc.user.toLowerCase() === user.toLowerCase())) {
    erroEl.textContent = 'Esta matrícula ou usuário já está cadastrado.';
    erroEl.style.display = 'block';
    return false;
  }

  let novoUsuario;
  if (role === 'admin') {
    novoUsuario = {
      user,
      pass,
      role: 'admin',
      nome,
      cargo: 'Professor / Coordenação de Esportes'
    };
  } else {
    const curso = document.getElementById('cadCurso').value.trim() || 'Não informado';
    const selPos = document.getElementById('cadPosicao').value;
    const outroPos = document.getElementById('cadPosicaoOutro').value.trim();

    if (selPos === '__OUTRO__' && !outroPos) {
      erroEl.textContent = 'Por favor, especifique sua modalidade ou posição.';
      erroEl.style.display = 'block';
      return false;
    }

    const posicao = selPos === '__OUTRO__' ? outroPos : selPos;
    novoUsuario = {
      user,
      pass,
      role: 'user',
      nome,
      curso,
      posicao,
      desempenho: { Saque: 50, Recepção: 50, Ataque: 50, Bloqueio: 50, 'Trabalho em equipe': 70 },
      frequencia: dados.treinos.map(t => ({ treino: t.titulo, status: 'present', texto: 'Presente' })),
      assistidas: []
    };
  }

  dados.usuarios.push(novoUsuario);
  salvarDados();
  erroEl.style.display = 'none';
  document.getElementById('cadastroForm').reset();
  document.getElementById('cadPosicao').innerHTML = gerarOpcoesPosicaoHtml();
  verificarOutroPosicao('cadPosicao', 'cadPosicaoOutroWrap');
  alternarCamposCadastro();
  iniciarSessao(novoUsuario);
  return false;
};

document.getElementById('logoutBtn').addEventListener('click', () => {
  usuarioAtual = null;
  try { sessionStorage.removeItem(SESSION_KEY); } catch (e) {}
  document.getElementById('appContainer').style.display = 'none';
  document.getElementById('loginScreen').style.display = 'flex';
  alternarAbaAuth('login');
});

document.querySelectorAll('#nav a[data-page]').forEach(a => a.addEventListener('click', () => abrir(a.dataset.page)));
document.getElementById('openMenu').onclick = () => document.getElementById('sidebar').classList.add('open');
document.getElementById('closeMenu').onclick = () => document.getElementById('sidebar').classList.remove('open');

const cadPosSelect = document.getElementById('cadPosicao');
if (cadPosSelect) {
  cadPosSelect.innerHTML = gerarOpcoesPosicaoHtml();
}

if (usuarioAtual) {
  iniciarSessao(usuarioAtual);
}
