const cards = document.querySelectorAll("section > div > article");

cards.forEach(card => {

    const front = card.querySelector(":scope > div:first-child");

    const closeButton = card.querySelector(
        ":scope > div:last-child > div:last-child > button:first-child"
    );

    front.addEventListener("click", () => {
        card.dataset.flipped = "true";
    });

    closeButton.addEventListener("click", (event) => {
        event.stopPropagation();
        card.dataset.flipped = "false";
    });

});

/* =========================================================
   RANKING
   ========================================================= */

const CHAVE_PONTOS = "playnobar:pontos"; // só o pontos do usuário (os jogos também podem somar aqui)
const CHAVE_BOTS = "playnobar:bots";     // pontos dos bots + horário da última atualização
const PONTOS_INICIAIS = 120;
const PONTOS_POR_JOGO = 10;
const MAX_SEGUNDOS_OFFLINE = 6 * 60 * 60; // limite do "progresso offline" dos bots (6h)

// ritmo = média de pontos que o bot ganha por minuto
const BOTS = [
    { nome: "Miro do Rolima",    avatar: "🛒", inicio: 140, ritmo: 4 },
    { nome: "Dona Rosarinha",    avatar: "👵", inicio: 30,  ritmo: 9 },
    { nome: "Caramelo Fugitivo", avatar: "🐕", inicio: 60,  ritmo: 6 },
    { nome: "Zé do Trânsito",    avatar: "🚦", inicio: 80,  ritmo: 7 },
    { nome: "Pombo do Fio",      avatar: "🐦", inicio: 100, ritmo: 3 },
];

const modalRanking = document.querySelector("#ranking");
const listaRanking = document.querySelector("#ranking-lista");
const avisoRanking = document.querySelector("#aviso-ranking");

const linhasRanking = new Map(); // nome -> <li> (reaproveitamos as linhas pra animar a troca de posição)
let pontosBots = {};
let ultimaAtualizacao = Date.now();
let quemEstaAcima = null;        // nomes que estão na frente do usuário no último tick
let timerAviso;

/* ---------- salvar / carregar ---------- */

function lerPontosUsuario() {
    try {
        const valor = parseFloat(localStorage.getItem(CHAVE_PONTOS));
        if (Number.isFinite(valor)) return valor;
        localStorage.setItem(CHAVE_PONTOS, PONTOS_INICIAIS);
    } catch (erro) { /* localStorage bloqueado: segue com o valor padrão */ }
    return PONTOS_INICIAIS;
}

function adicionarPontos(quantidade) {
    try {
        localStorage.setItem(CHAVE_PONTOS, lerPontosUsuario() + quantidade);
    } catch (erro) { /* ignora */ }
    atualizarRanking();
}

function carregarBots() {
    let salvo = null;
    try { salvo = JSON.parse(localStorage.getItem(CHAVE_BOTS)); } catch (erro) { /* ignora */ }

    pontosBots = {};
    BOTS.forEach(bot => {
        pontosBots[bot.nome] = salvo?.pontos?.[bot.nome] ?? bot.inicio;
    });
    ultimaAtualizacao = salvo?.ultima ?? Date.now();
}

function salvarBots() {
    try {
        localStorage.setItem(CHAVE_BOTS, JSON.stringify({
            pontos: pontosBots,
            ultima: ultimaAtualizacao
        }));
    } catch (erro) { /* ignora */ }
}

/* ---------- evolução dos bots ---------- */

// soma os pontos de todos os bots referentes ao tempo que passou
function avancarBots() {
    const agora = Date.now();
    const segundos = Math.min((agora - ultimaAtualizacao) / 1000, MAX_SEGUNDOS_OFFLINE);
    ultimaAtualizacao = agora;
    if (segundos <= 0) return;

    BOTS.forEach(bot => {
        // um pouco de sorte pra ninguém subir sempre no mesmo ritmo
        const sorte = 0.5 + Math.random();
        pontosBots[bot.nome] += (bot.ritmo / 60) * segundos * sorte;
    });
    salvarBots();
}

/* ---------- montar a lista ---------- */

function montarClassificacao() {
    const lista = BOTS.map(bot => ({
        nome: bot.nome,
        avatar: bot.avatar,
        pontos: pontosBots[bot.nome],
        voce: false
    }));
    lista.push({ nome: "Você", avatar: "😎", pontos: lerPontosUsuario(), voce: true });
    return lista.sort((a, b) => b.pontos - a.pontos);
}

function criarLinha(item) {
    const li = document.createElement("li");
    li.innerHTML =
        '<span class="posicao"></span>' +
        '<span class="avatar"></span>' +
        '<span class="nome"></span>' +
        '<span class="pontos"></span>';
    li.querySelector(".avatar").textContent = item.avatar;
    li.querySelector(".nome").textContent = item.nome;
    return li;
}

function desenharRanking(classificacao) {
    // guarda onde cada linha estava antes (pra animar a troca)
    const antes = new Map();
    linhasRanking.forEach((li, nome) => antes.set(nome, li.getBoundingClientRect().top));

    classificacao.forEach((item, indice) => {
        let li = linhasRanking.get(item.nome);
        if (!li) {
            li = criarLinha(item);
            linhasRanking.set(item.nome, li);
        }
        li.dataset.posicao = indice + 1;
        li.dataset.voce = item.voce;
        li.querySelector(".posicao").textContent = indice + 1;
        li.querySelector(".pontos").textContent = Math.floor(item.pontos) + " pts";
        listaRanking.append(li); // append de um item que já existe só muda ele de lugar
    });

    // anima cada linha que mudou de posição
    classificacao.forEach(item => {
        const li = linhasRanking.get(item.nome);
        if (!antes.has(item.nome)) return;
        const diferenca = antes.get(item.nome) - li.getBoundingClientRect().top;
        if (Math.abs(diferenca) < 1) return;
        li.animate(
            [{ transform: `translateY(${diferenca}px)` }, { transform: "none" }],
            { duration: 400, easing: "ease" }
        );
    });
}

/* ---------- aviso quando alguém passa o usuário ---------- */

function mostrarAviso(texto) {
    avisoRanking.textContent = texto;
    avisoRanking.dataset.visivel = "true";
    clearTimeout(timerAviso);
    timerAviso = setTimeout(() => {
        avisoRanking.dataset.visivel = "false";
    }, 3500);
}

function verificarUltrapassagens(classificacao) {
    const posicaoUsuario = classificacao.findIndex(item => item.voce);
    const acima = new Set(classificacao.slice(0, posicaoUsuario).map(item => item.nome));

    if (quemEstaAcima) {
        const novos = [...acima].filter(nome => !quemEstaAcima.has(nome));
        if (novos.length > 0) {
            mostrarAviso(`${novos[0]} passou você no ranking! Você caiu pro ${posicaoUsuario + 1}º lugar.`);
        }
    }
    quemEstaAcima = acima;
}

/* ---------- ciclo principal ---------- */

function atualizarRanking() {
    const classificacao = montarClassificacao();
    verificarUltrapassagens(classificacao);
    if (modalRanking.open) desenharRanking(classificacao);
}

function abrirRanking() {
    avancarBots();
    desenharRanking(montarClassificacao());
    modalRanking.showModal();
}

/* ---------- eventos ---------- */

document.querySelector("#btn-ranking").addEventListener("click", abrirRanking);
document.querySelector("#ranking-fechar").addEventListener("click", () => modalRanking.close());

// clicar fora da caixa (no fundo escuro) também fecha
modalRanking.addEventListener("click", (event) => {
    if (event.target === modalRanking) modalRanking.close();
});

// abrir um jogo vale pontos
document.addEventListener("click", (event) => {
    if (event.target.closest('a[href^="./games/"]')) adicionarPontos(PONTOS_POR_JOGO);
});

// se os pontos mudarem em outra aba (ex: dentro de um jogo), atualiza aqui
window.addEventListener("storage", (event) => {
    if (event.key === CHAVE_PONTOS) atualizarRanking();
});

// os bots jogam a cada 2 segundos
carregarBots();
avancarBots();
atualizarRanking();
setInterval(() => {
    avancarBots();
    atualizarRanking();
}, 2000);

// pros jogos poderem dar pontos: window.PlayNoBar.adicionarPontos(50)
window.PlayNoBar = { adicionarPontos };


/* =========================================================
   PERFIL (pop-up)
   ========================================================= */

const CHAVE_PERFIL = "playnobar:perfil";

const modalPerfil = document.querySelector("#perfil");
const perfilAvatar = document.querySelector("#perfil-avatar");
const perfilNomeAtual = document.querySelector("#perfil-nome-atual");
const perfilTag = document.querySelector("#perfil-tag");
const perfilBotoes = document.querySelectorAll("#perfil-avatares button");
const perfilCampoNome = document.querySelector("#perfil-nome");
const perfilCampoNivel = document.querySelector("#perfil-nivel");

let perfilSalvo = {};
try { perfilSalvo = JSON.parse(localStorage.getItem(CHAVE_PERFIL)) || {}; } catch (erro) { /* ignora */ }

const perfilEstado = {
    avatar: perfilSalvo.avatar || "🐶",
    nome: perfilSalvo.nome || "",
    nivel: perfilSalvo.nivel || "Jogador Iniciante"
};

function desenharPerfil() {
    perfilAvatar.textContent = perfilEstado.avatar;
    perfilNomeAtual.textContent = perfilEstado.nome.trim() || "Jogador";
    perfilTag.textContent = perfilEstado.nivel;
    perfilBotoes.forEach(b => b.setAttribute("aria-pressed", b.dataset.avatar === perfilEstado.avatar));
    try { localStorage.setItem(CHAVE_PERFIL, JSON.stringify(perfilEstado)); } catch (erro) { /* ignora */ }
}

perfilBotoes.forEach(b => b.addEventListener("click", () => {
    perfilEstado.avatar = b.dataset.avatar;
    desenharPerfil();
}));

perfilCampoNome.addEventListener("input", () => {
    perfilEstado.nome = perfilCampoNome.value;
    desenharPerfil();
});

perfilCampoNivel.addEventListener("change", () => {
    perfilEstado.nivel = perfilCampoNivel.value;
    desenharPerfil();
});

document.querySelector("#btn-perfil").addEventListener("click", () => modalPerfil.showModal());
document.querySelector("#perfil-fechar").addEventListener("click", () => modalPerfil.close());
modalPerfil.addEventListener("click", (event) => {
    if (event.target === modalPerfil) modalPerfil.close();
});

perfilCampoNome.value = perfilEstado.nome;
perfilCampoNivel.value = perfilEstado.nivel;
desenharPerfil();
