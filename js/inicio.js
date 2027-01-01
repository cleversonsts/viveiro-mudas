// PÁGINA INICIAL. Os textos podem ser editados à vontade.
// Fotos usadas no topo e no meio da página: troque pelos caminhos das suas.
// Para trocar a foto do topo, substitua o arquivo fotos/capa.jpg.
const FOTOS_INICIO = { capa: "fotos/capa.jpg", sobre: "fotos/olandi.jpg" };
const DESTAQUES = ["pitanga", "grumixama", "palmito"]; // ids de arvores.js

// Desenhos simples de cada bioma.
const ICONES_BIOMA = {
  "Mata Atlântica": `<path d="M24 44V22M24 30C10 30 8 16 9 9c10 0 16 8 15 21zM24 24c0-12 7-18 16-18 0 10-5 18-16 18z"/>`,
  "Amazônia": `<path d="M14 40V26M34 40V30M14 6c14 6 12 22 0 22S0 12 14 6zM34 14c11 5 10 17 0 17s-11-12 0-17zM4 44c8-5 14 4 22 0s12-3 18 0"/>`,
  "Cerrado": `<path d="M26 44c-4-10 4-14-2-24M24 26c-6 0-9-3-10-7M25 32c6-1 10-4 11-9M6 17c2-8 16-8 17 0zM28 20c2-8 14-8 16 0zM18 11c3-7 13-7 15 0z"/>`,
  "Pampa": `<path d="M4 40h40M12 40c0-10-3-15-7-18M13 40c0-12 1-19 5-25M14 40c2-8 6-12 10-13M32 40c0-8-2-12-6-15M33 40c0-10 2-16 6-20M34 40c2-6 5-8 9-9"/>`
};

// Perguntas do "Qual árvore combina com você?". Cada opção é [texto, regra].
const PERGUNTAS = [
  { titulo: "Quanto espaço você tem?", opcoes: [
    ["Pouco", (a) => a.porte === "Pequeno"],
    ["Médio", (a) => a.porte !== "Grande"],
    ["Bastante", () => true]] },
  { titulo: "Como é a luz no local?", opcoes: [
    ["Sol o dia todo", (a) => /sol/i.test(a.luz)],
    ["Sombra em parte do dia", (a) => /sombra/i.test(a.luz)]] },
  { titulo: "O que você mais quer?", opcoes: [
    ["Colher frutas", (a) => a.frutifera],
    ["Atrair aves", (a) => a.usos.includes("Atração de aves")],
    ["Recuperar uma área", (a) => a.usos.some((u) => /restauração|recuperação/i.test(u))]] }
];

function montarEscolha() {
  const escolhas = [];
  const mostrar = () => {
    const achadas = ARVORES.filter((a) => PERGUNTAS.every((p, i) => escolhas[i] === undefined || p.opcoes[escolhas[i]][1](a)));
    const respondeu = escolhas.some((e) => e !== undefined);
    $("#resultado").textContent = !respondeu ? "" : achadas.length
      ? `${achadas.length} ${achadas.length === 1 ? "árvore combina" : "árvores combinam"} com você`
      : "Nenhuma árvore com essa combinação. Mude uma opção ou fale conosco.";
    $("#sugestoes").innerHTML = respondeu ? achadas.map((a) =>
      `<li><a href="#/arvore/${a.id}">${imagem(a)}<span>${esc(a.nome)}</span></a></li>`).join("") : "";
  };
  main.querySelectorAll(".ficha-opcao").forEach((botao) => botao.addEventListener("click", () => {
    const { p, o } = botao.dataset;
    escolhas[p] = escolhas[p] === Number(o) ? undefined : Number(o); // tocar de novo desmarca
    main.querySelectorAll(`.ficha-opcao[data-p="${p}"]`).forEach((b) =>
      b.setAttribute("aria-pressed", escolhas[p] === Number(b.dataset.o)));
    mostrar();
  }));
}

const poucoMovimento = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function contar(el) {
  const ate = Number(el.dataset.ate), inicio = performance.now();
  const passo = (agora) => {
    const t = Math.min((agora - inicio) / 1200, 1);
    el.textContent = Math.round(ate * t);
    if (t < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

// Os blocos surgem (e os números contam) quando aparecem na tela.
function revelar() {
  if (poucoMovimento() || !("IntersectionObserver" in window)) return;
  const olho = new IntersectionObserver((itens) => itens.forEach((item) => {
    if (!item.isIntersecting) return;
    item.target.classList.add("visivel");
    item.target.querySelectorAll("[data-ate]").forEach(contar);
    olho.unobserve(item.target);
  }), { threshold: 0.15 });
  main.querySelectorAll(".bloco, .chamada").forEach((b) => { b.classList.add("revelar"); olho.observe(b); });
}

function telaInicio() {
  const biomas = new Set(ARVORES.flatMap((a) => a.biomas));
  const numeros = [
    [90, "+", "espécies produzidas no viveiro"],
    [ARVORES.length, "", "fichas completas no catálogo"],
    [ARVORES.filter((a) => a.frutifera).length, "", "frutíferas no catálogo"]
  ];
  const servicos = [
    ["Reposição florestal", "Cuidamos da doação de mudas nativas para reposição, até a entrega ao órgão ambiental."],
    ["Restauração de áreas", "Mudas para PRAD (projeto de recuperação de área degradada). Também elaboramos o projeto."],
    ["Plantio", "Nossa equipe também faz o plantio das mudas."],
    ["Educação ambiental", "Participamos de feiras e eventos, aproximando as pessoas das plantas nativas."]
  ];
  const caminhos = [
    ["#/catalogo", "Escolha a espécie", "Ficha técnica e fotos para comparar porte, luz, solo e época de frutos."],
    ["#/catalogo", "Plante do jeito certo", "Cada árvore tem um manual de plantio e de cuidados com a muda."],
    ["#/contato", "Peça suas mudas", "Conte onde vai plantar e tire suas dúvidas com o viveiro."]
  ];
  main.innerHTML = `
    <section class="heroi" style="background-image: url('${FOTOS_INICIO.capa}')">
      <div class="faixa">
        <p class="sobretitulo">Viveiro de mudas da Mata Atlântica · ${esc(CONFIG.cidade)}</p>
        <h1>A floresta começa em uma muda</h1>
        <p>Mudas nativas cultivadas desde a semente, para plantar, repor e restaurar.</p>
        <p class="acoes"><a class="botao claro" href="#/catalogo">Ver o catálogo</a>
        <a class="botao contorno" href="#/contato">Falar com o viveiro</a></p>
      </div>
    </section>
    <section class="bloco painel"><ul class="numeros">
      ${numeros.map(([n, mais, r]) => `<li><strong><span data-ate="${n}">${n}</span>${mais}</strong>${r}</li>`).join("")}
    </ul></section>
    <section class="bloco duas">
      <div>
        <h2>Da semente à muda pronta para plantar</h2>
        <p>Somos um viveiro dedicado às espécies da Mata Atlântica. Cultivamos a partir de sementes, para preservar a variabilidade genética, e só vendemos a muda quando ela está pronta para o plantio.</p>
        <p>Produzimos pioneiras, que crescem rápido e gostam de sol, e secundárias, de crescimento lento, para enriquecer áreas em recuperação e agroflorestas.</p>
      </div>
      <img src="${FOTOS_INICIO.sobre}" alt="Árvore nativa em área verde">
    </section>
    <section class="bloco">
      <h2>O que fazemos</h2>
      <ul class="servicos">${servicos.map(([titulo, texto]) => `<li><h3>${titulo}</h3><p>${texto}</p></li>`).join("")}</ul>
      <a class="botao" href="#/contato">Pedir um orçamento</a>
    </section>
    <section class="bloco">
      <h2>Quem somos</h2>
      <p>A Nativa nasceu em 2023, criada por duas biólogas que se conheceram na graduação.</p>
      <ul class="servicos">
        <li><h3>Manuella Yamamoto</h3><p>Bióloga, mestre em Botânica. Trabalha com agrofloresta, agricultura sintrópica e sistemática de plantas.</p></li>
        <li><h3>Raissa Iana L. Jardim</h3><p>Bióloga, mestre em Ecologia e Conservação e doutoranda em Ecologia na Universidade de Exeter.</p></li>
      </ul>
    </section>
    <section class="bloco biomas">
      <h2>Nossas árvores e seus biomas</h2>
      <p>Toque em um bioma para ver as espécies.</p>
      <ul>${[...biomas].map((b) => {
        const total = ARVORES.filter((a) => a.biomas.includes(b)).length;
        return `<li><button type="button" data-bioma="${esc(b)}">
          <span class="bola"><svg viewBox="0 0 48 48" aria-hidden="true">${ICONES_BIOMA[b] || ICONES_BIOMA["Mata Atlântica"]}</svg></span>
          <strong>${esc(b)}</strong>${total} ${total === 1 ? "espécie" : "espécies"}</button></li>`;
      }).join("")}</ul>
    </section>
    <section class="bloco escolha">
      <h2>Qual árvore combina com você?</h2>
      <p>Toque nas opções e veja as sugestões mudarem.</p>
      ${PERGUNTAS.map((p, i) => `<fieldset><legend>${p.titulo}</legend>${p.opcoes.map(([rotulo], j) =>
        `<button type="button" class="ficha-opcao" data-p="${i}" data-o="${j}" aria-pressed="false">${rotulo}</button>`).join("")}</fieldset>`).join("")}
      <p id="resultado" aria-live="polite"></p>
      <ul id="sugestoes" class="sugestoes"></ul>
    </section>
    <section class="bloco">
      <h2>Como funciona</h2>
      <ol class="caminhos">${caminhos.map(([url, titulo, texto]) => `
        <li><a href="${url}"><h3>${titulo}</h3><p>${texto}</p></a></li>`).join("")}
      </ol>
    </section>
    <section class="bloco">
      <h2>Árvores em destaque</h2>
      <ul class="grade">${ARVORES.filter((a) => DESTAQUES.includes(a.id)).map(cartao).join("")}</ul>
      <a href="#/catalogo">Ver todas as espécies →</a>
    </section>
    <section class="chamada">
      <h2>Não sabe qual árvore escolher?</h2>
      <p>Diga o espaço que você tem e o que espera da árvore. Ajudamos na escolha.</p>
      <a class="botao claro" href="#/contato">Entrar em contato</a>
    </section>`;
  montarEscolha();
  main.querySelectorAll("[data-bioma]").forEach((botao) => botao.addEventListener("click", () => {
    Object.assign(filtros, { busca: "", porte: "", bioma: botao.dataset.bioma });
    location.hash = "#/catalogo";
  }));
  revelar();
}
