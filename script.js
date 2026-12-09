// Dados de exemplo (versão estática, sem banco de dados)
const dados = {
  treinos: [
    { titulo: 'Fundamentos de saque', data: '15/12 · 14h', local: 'Quadra poliesportiva', categoria: 'Fundamentos' },
    { titulo: 'Recepção e passe', data: '17/12 · 14h', local: 'Quadra poliesportiva', categoria: 'Técnica' },
    { titulo: 'Jogo-treino', data: '19/12 · 15h', local: 'Ginásio', categoria: 'Jogo' }
  ],
  avisos: [
    { titulo: 'Inscrições abertas para o JEIF', texto: 'Procure a coordenação de esportes até sexta.', categoria: 'Competição' },
    { titulo: 'Traga sua garrafa de água', texto: 'Hidratação é parte do treino!', categoria: 'Geral' }
  ],
  videoaulas: [
    { titulo: 'Saque por baixo', duracao: '6 min', categoria: 'Fundamentos', link: 'https://www.youtube.com/results?search_query=saque+por+baixo+volei' },
    { titulo: 'Manchete correta', duracao: '8 min', categoria: 'Técnica', link: 'https://www.youtube.com/results?search_query=manchete+volei' }
  ],
  desempenho: { Saque: 72, Recepção: 65, Ataque: 58, Bloqueio: 50, 'Trabalho em equipe': 88 },
  frequencia: [
    { treino: 'Fundamentos de saque', status: 'present', texto: 'Presente' },
    { treino: 'Recepção e passe', status: 'late', texto: 'Atraso' },
    { treino: 'Jogo-treino', status: 'absent', texto: 'Ausente' }
  ],
  perfil: { nome: 'Atleta Exemplo', curso: 'Técnico em Informática', posicao: 'Levantador', matricula: '2026001' }
};

const titulos = { geral: 'Visão geral', treinos: 'Meus treinos', desempenho: 'Desempenho', frequencia: 'Frequência', videoaulas: 'Videoaulas', avisos: 'Avisos', perfil: 'Meu perfil' };
const card = (html) => `<div class="card">${html}</div>`;
const busca = (id) => `<input type="search" id="${id}" placeholder="Pesquisar…">`;

const paginas = {
  geral: () => `<section class="hero"><div class="eyebrow">OFICINA DE VÔLEI</div><h1>PARTIU JEIF!</h1><p>Acompanhe treinos, frequência e evolução nas oficinas do Campus Alagoinhas.</p></section>
    <div class="grid">
      ${card(`<div class="eyebrow">PRÓXIMO TREINO</div><h3>${dados.treinos[0].titulo}</h3><p>${dados.treinos[0].data} · ${dados.treinos[0].local}</p>`)}
      ${card(`<div class="eyebrow">FREQUÊNCIA</div><div class="stat">${presenca()}%</div>`)}
      ${card(`<div class="eyebrow">ÚLTIMO AVISO</div><h3>${dados.avisos[0].titulo}</h3><p>${dados.avisos[0].texto}</p>`)}
    </div>`,
  treinos: () => busca('q') + `<div class="grid" id="lista"></div>`,
  avisos: () => busca('q') + `<div class="grid" id="lista"></div>`,
  videoaulas: () => busca('q') + `<div class="grid" id="lista"></div>`,
  desempenho: () => card(`<h2>Avaliação técnica</h2>` + Object.entries(dados.desempenho).map(([k, v]) => `<div>${k} <b style="float:right">${v}</b></div><div class="bar"><i style="width:${v}%"></i></div>`).join('')),
  frequencia: () => `<div class="grid">${card(`<div class="eyebrow">PRESENÇA</div><div class="stat">${presenca()}%</div>`)}</div><br>` +
    card(dados.frequencia.map(f => `<p>${f.treino} — <span class="${f.status}">${f.texto}</span></p>`).join('')),
  perfil: () => card(`<h2>${dados.perfil.nome}</h2><p>Curso: ${dados.perfil.curso}</p><p>Posição: ${dados.perfil.posicao}</p><p>Matrícula: ${dados.perfil.matricula}</p>`)
};

const listas = {
  treinos: t => card(`<span class="tag">${t.categoria}</span><h3>${t.titulo}</h3><p>${t.data}<br>${t.local}</p>`),
  avisos: a => card(`<span class="tag">${a.categoria}</span><h3>${a.titulo}</h3><p>${a.texto}</p>`),
  videoaulas: v => card(`<span class="tag">${v.categoria}</span><h3>${v.titulo}</h3><p>${v.duracao}</p><a href="${v.link}" target="_blank" rel="noopener">Assistir ▶</a>`)
};

function presenca() {
  const ok = dados.frequencia.filter(f => f.status !== 'absent').length;
  return Math.round(ok / dados.frequencia.length * 100);
}

function renderLista(pagina, termo = '') {
  const el = document.getElementById('lista');
  const itens = dados[pagina].filter(i => JSON.stringify(i).toLowerCase().includes(termo.toLowerCase()));
  el.innerHTML = itens.length ? itens.map(listas[pagina]).join('') : '<p>Nada encontrado.</p>';
}

function abrir(pagina) {
  document.getElementById('main').innerHTML = paginas[pagina]();
  document.getElementById('crumb').textContent = titulos[pagina];
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('active', a.dataset.page === pagina));
  if (listas[pagina]) {
    renderLista(pagina);
    document.getElementById('q').addEventListener('input', e => renderLista(pagina, e.target.value));
  }
  document.getElementById('sidebar').classList.remove('open');
}

document.querySelectorAll('#nav a').forEach(a => a.addEventListener('click', () => abrir(a.dataset.page)));
document.getElementById('openMenu').onclick = () => document.getElementById('sidebar').classList.add('open');
document.getElementById('closeMenu').onclick = () => document.getElementById('sidebar').classList.remove('open');
abrir('geral');
