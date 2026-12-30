// PÁGINA INICIAL. Os textos podem ser editados à vontade.
// Fotos usadas no topo e no meio da página: troque pelos caminhos das suas.
// Cada foto do topo troca sozinha; o id liga a legenda à página da árvore.
const FOTOS_TOPO = ["palmito", "olandi", "grumixama"];
const FOTOS_INICIO = { sobre: "fotos/olandi.jpg" };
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

function animarTopo(topo) {
  const slides = main.querySelectorAll(".slide");
  const pontos = main.querySelectorAll(".ponto");
  const legenda = $("#legenda"), pausa = $("#pausa");
  let atual = 0, parado = poucoMovimento();
  const ir = (n) => {
    atual = n % slides.length;
    slides.forEach((s, i) => s.classList.toggle("ativo", i === atual));
    pontos.forEach((b, i) => b.setAttribute("aria-pressed", i === atual));
    legenda.href = `#/arvore/${topo[atual].id}`;
    legenda.textContent = `Na foto: ${topo[atual].nome} →`;
  };
  const rotular = () => { pausa.textContent = parado ? "Continuar" : "Pausar"; };
  pontos.forEach((b, i) => b.addEventListener("click", () => ir(i)));
  pausa.addEventListener("click", () => { parado = !parado; rotular(); });
  rotular();
  const relogio = setInterval(() => {
    if (!legenda.isConnected) return clearInterval(relogio); // saiu da página inicial
    if (!parado) ir(atual + 1);
  }, 6000);
}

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
  const topo = FOTOS_TOPO.map((id) => ARVORES.find((a) => a.id === id)).filter(Boolean);
  const biomas = new Set(ARVORES.flatMap((a) => a.biomas));
  const numeros = [
    [ARVORES.length, "espécies nativas no catálogo"],
    [ARVORES.filter((a) => a.frutifera).length, "frutíferas"],
    [biomas.size, "biomas representados"]
  ];
  const caminhos = [
    ["#/catalogo", "Escolha a espécie", "Ficha técnica e fotos para comparar porte, luz, solo e época de frutos."],
    ["#/catalogo", "Plante do jeito certo", "Cada árvore tem um manual de plantio e de cuidados com a muda."],
    ["#/contato", "Peça suas mudas", "Conte onde vai plantar e tire suas dúvidas com o viveiro."]
  ];
  main.innerHTML = `
    <section class="heroi">
      ${topo.map((a, i) => `<div class="slide${i ? "" : " ativo"}" style="background-image: url('${esc(a.foto)}')"></div>`).join("")}
      <div class="faixa">
        <p class="sobretitulo">Viveiro de mudas nativas · ${esc(CONFIG.cidade)}</p>
        <h1>A floresta começa em uma muda</h1>
        <p>Árvores nativas para o quintal, o sítio e a recuperação de áreas.</p>
        <p class="acoes"><a class="botao claro" href="#/catalogo">Ver o catálogo</a>
        <a class="botao contorno" href="#/contato">Falar com o viveiro</a></p>
        <div class="controles">
          <a id="legenda" href="#/arvore/${topo[0].id}">Na foto: ${esc(topo[0].nome)} →</a>
          <span>${topo.map((a, i) => `<button type="button" class="ponto" aria-label="Foto ${i + 1}: ${esc(a.nome)}" aria-pressed="${!i}"></button>`).join("")}
          <button type="button" id="pausa">Pausar</button></span>
        </div>
      </div>
    </section>
    <section class="bloco painel"><ul class="numeros">
      ${numeros.map(([n, r]) => `<li><strong data-ate="${n}">${n}</strong>${r}</li>`).join("")}
    </ul></section>
    <section class="bloco duas">
      <div>
        <h2>Plantar nativa é devolver vida ao lugar</h2>
        <p>Árvores nativas oferecem abrigo e alimento à fauna, protegem o solo e a água e fazem parte da paisagem da nossa região.</p>
        <p>Antes de comprar, conheça cada espécie: o tamanho que ela alcança, o solo de que gosta e os cuidados que pede.</p>
      </div>
      <img src="${FOTOS_INICIO.sobre}" alt="Árvore nativa em área verde">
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
  animarTopo(topo);
  montarEscolha();
  main.querySelectorAll("[data-bioma]").forEach((botao) => botao.addEventListener("click", () => {
    Object.assign(filtros, { busca: "", porte: "", bioma: botao.dataset.bioma });
    location.hash = "#/catalogo";
  }));
  revelar();
}
