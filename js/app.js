// Funcionamento do site. Normalmente não precisa editar.
const $ = (s) => document.querySelector(s);
const main = $("#conteudo");

const esc = (t) => String(t).replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const semAcento = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const FOLHA = `<svg viewBox="0 0 120 90" aria-hidden="true"><path d="M25 70C20 30 55 12 98 15c2 40-25 66-73 55z" fill="currentColor" opacity=".35"/><path d="M18 78C40 58 60 42 84 28" stroke="currentColor" stroke-width="3" fill="none"/></svg>`;
const semFoto = `<div class="sem-foto">${FOLHA}</div>`;
const imagem = (a) => a.foto ? `<img src="${esc(a.foto)}" alt="${esc(a.nome)}">` : semFoto;
// Se o arquivo da foto ainda não existe, mostra o desenho da folha.
main.addEventListener("error", (e) => {
  if (e.target.tagName !== "IMG") return;
  const item = e.target.closest(".galeria li");
  if (!item) { e.target.outerHTML = semFoto; return; }
  // Na galeria, a foto que ainda não existe simplesmente não aparece.
  const galeria = item.parentElement;
  item.remove();
  if (!galeria.children.length) $("#sem-fotos").hidden = false;
}, true);

const filtros = { busca: "", porte: "", bioma: "" };

function opcoes(lista, atual, rotulo) {
  return `<option value="">${rotulo}</option>` + lista.map((v) =>
    `<option ${v === atual ? "selected" : ""}>${esc(v)}</option>`).join("");
}

function telaCatalogo() {
  const biomas = [...new Set(ARVORES.flatMap((a) => a.biomas))].sort();
  main.innerHTML = `
    <section class="intro">
      <h1>Árvores nativas da Mata Atlântica</h1>
      <p>Conheça cada espécie antes de plantar e fale conosco para comprar as mudas.</p>
    </section>
    <form class="filtros" onsubmit="return false">
      <input id="busca" type="search" placeholder="Buscar por nome" aria-label="Buscar por nome" value="${esc(filtros.busca)}">
      <select id="porte" aria-label="Porte">${opcoes(["Pequeno", "Médio", "Grande"], filtros.porte, "Todos os portes")}</select>
      <select id="bioma" aria-label="Bioma">${opcoes(biomas, filtros.bioma, "Todos os biomas")}</select>
    </form>
    <p id="contagem" aria-live="polite"></p>
    <ul id="grade" class="grade"></ul>`;

  for (const campo of ["busca", "porte", "bioma"]) {
    $("#" + campo).addEventListener("input", (e) => { filtros[campo] = e.target.value; listar(); });
  }
  listar();
}

function listar() {
  const termo = semAcento(filtros.busca.trim());
  const achadas = ARVORES.filter((a) =>
    semAcento(a.nome + " " + a.cientifico).includes(termo) &&
    (!filtros.porte || a.porte === filtros.porte) &&
    (!filtros.bioma || a.biomas.includes(filtros.bioma)));

  $("#contagem").textContent = achadas.length === 0
    ? "Nenhuma árvore encontrada. Tente outro filtro."
    : `${achadas.length} ${achadas.length === 1 ? "espécie" : "espécies"}`;
  $("#grade").innerHTML = achadas.map(cartao).join("");
}

function cartao(a) {
  return `
    <li><a class="cartao" href="#/arvore/${a.id}">
      ${imagem(a)}
      <div><h2>${esc(a.nome)}</h2><em>${esc(a.cientifico)}</em>
      <p>Porte ${a.porte.toLowerCase()} · crescimento ${a.crescimento.toLowerCase()}</p>
      ${a.frutifera ? `<span class="selo frutifera">Frutífera</span>` : ""}
      ${a.ornamental ? `<span class="selo ornamental">Ornamental</span>` : ""}
      ${a.conservacao ? `<span class="selo">Ameaçada</span>` : ""}</div>
    </a></li>`;
}

const lista = (itens, tag = "ul") => `<${tag}>${itens.map((i) => `<li>${esc(i)}</li>`).join("")}</${tag}>`;
const cartoes = (pares) => `<dl>${pares.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;

function abaFicha(a) {
  return `
    <p>${esc(a.descricao)}</p>
    ${a.conservacao ? `<p class="aviso"><strong>Conservação:</strong> ${esc(a.conservacao)}</p>` : ""}
    ${cartoes([
      ["Família", a.familia], ["Porte", a.porte], ["Altura", a.altura], ["Crescimento", a.crescimento],
      ["Biomas", a.biomas.join(", ")], ["Luz", a.luz], ["Folhagem", a.folhagem],
      ["Floração", a.floracao], ["Frutificação", a.frutificacao], ["Solo", a.solo], ["Usos", a.usos.join(", ")]
    ])}
    <p class="aviso"><strong>Atenção:</strong> ${esc(a.atencao)}</p>`;
}

function abaPlantio(a) {
  const m = MANUAIS[a.id]; // árvore nova sem manual próprio mostra só as orientações gerais
  return `
    ${cartoes([["Cova e espaçamento", a.plantio], ["Luz", a.luz], ["Solo", a.solo], ["Rega", a.rega]])}
    ${m ? `<p><strong>Onde plantar:</strong> ${esc(m.local)}</p>` : ""}
    <h2>Antes de plantar</h2>${lista(MANUAL_GERAL.antes)}
    <h2>Passo a passo do plantio</h2>${lista(MANUAL_GERAL.passos, "ol")}
    <h2>Cuidados no primeiro ano e depois</h2>${cartoes(MANUAL_GERAL.calendario)}
    ${m ? `<h2>Cuidados com ${esc(a.nome)}</h2>${lista(m.cuidados)}<p><strong>Poda:</strong> ${esc(m.poda)}</p>` : ""}
    <h2>Problemas comuns</h2>${cartoes(MANUAL_GERAL.problemas)}
    <p class="aviso">Orientações gerais. Ajuste a rega e a época de plantio ao clima e ao solo da sua região.</p>`;
}

// Fotos da galeria: fotos/<id>.jpg e fotos/<id>-<tipo>.jpg
const TIPOS_FOTO = [["", "Árvore"], ["-folhas", "Folhas"], ["-flor", "Flores"], ["-fruto", "Frutos"], ["-muda", "Muda"]];

function abaFotos(a) {
  return `
    <ul class="galeria">${TIPOS_FOTO.map(([sufixo, rotulo]) => `
      <li><button type="button" data-rotulo="${rotulo}">
        <img src="fotos/${a.id}${sufixo}.jpg" alt="${rotulo}: ${esc(a.nome)}">
        <span>${rotulo}</span>
      </button></li>`).join("")}
    </ul>
    <p id="sem-fotos" hidden>Fotos em breve. Fale conosco para saber mais sobre esta árvore.</p>
    <dialog id="ampliada">
      <img alt="">
      <form method="dialog"><span></span> <button class="botao">Fechar</button></form>
    </dialog>`;
}

// Clique em uma foto da galeria para ampliar.
main.addEventListener("click", (e) => {
  const botao = e.target.closest(".galeria button");
  if (!botao) return;
  const janela = $("#ampliada");
  const foto = botao.querySelector("img");
  Object.assign(janela.querySelector("img"), { src: foto.src, alt: foto.alt });
  janela.querySelector("span").textContent = botao.dataset.rotulo;
  janela.showModal();
});

function telaArvore(a, aba) {
  const atual = ["plantio", "fotos"].includes(aba) ? aba : "";
  const link = (destino, rotulo) => `<a href="#/arvore/${a.id}${destino && "/" + destino}"${destino === atual ? ` aria-current="page"` : ""}>${rotulo}</a>`;
  main.innerHTML = `
    <a href="#/catalogo">← Voltar ao catálogo</a>
    <article class="detalhe">
      ${atual === "fotos" ? "" : imagem(a)}
      <h1>${esc(a.nome)}</h1>
      <p><em>${esc(a.cientifico)}</em></p>
      <div class="abas">${link("", "Ficha técnica")}${link("plantio", "Plantio e cuidados")}${link("fotos", "Fotos")}</div>
      ${atual === "plantio" ? abaPlantio(a) : atual === "fotos" ? abaFotos(a) : abaFicha(a)}
      <a class="botao" href="#/contato/${a.id}">Quero mudas desta árvore</a>
    </article>`;
}

function telaContato(a) {
  const semCanal = !CONFIG.whatsapp && !CONFIG.email;
  main.innerHTML = `
    <section class="contato">
      <h1>Contato e compra de mudas</h1>
      <p>${esc([CONFIG.cidade, CONFIG.horario].filter(Boolean).join(" · "))}</p>
      ${CONFIG.whatsapp ? `<p>WhatsApp: <a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener">${esc(CONFIG.whatsapp.replace(/^55(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3"))}</a></p>` : ""}
      ${CONFIG.email ? `<p>E-mail: <a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a></p>` : ""}
      ${CONFIG.instagram ? `<p>Instagram: <a href="https://www.instagram.com/${CONFIG.instagram}" target="_blank" rel="noopener">@${esc(CONFIG.instagram)}</a></p>` : ""}
      ${semCanal ? `<p class="aviso">Canais de contato ainda não configurados (arquivo js/config.js).</p>` : ""}
      <form id="form">
        <label>Seu nome <input name="nome" required></label>
        <label>Sua cidade <input name="cidade"></label>
        <label>Árvore de interesse
          <select name="arvore"><option value="">Ainda não sei</option>
          ${ARVORES.map((x) => `<option ${a && x.id === a.id ? "selected" : ""}>${esc(x.nome)}</option>`).join("")}
          </select></label>
        <label>Quantidade de mudas <input name="quantidade" type="number" min="1"></label>
        <label>Mensagem <textarea name="mensagem" rows="4"></textarea></label>
        <div class="acoes">
          ${CONFIG.whatsapp ? `<button class="botao" value="whatsapp">Enviar pelo WhatsApp</button>` : ""}
          ${CONFIG.email ? `<button class="botao claro" value="email">Enviar por e-mail</button>` : ""}
        </div>
      </form>
    </section>`;

  $("#form").addEventListener("submit", (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    const texto = [
      `Olá! Meu nome é ${d.nome}.`,
      d.cidade && `Cidade: ${d.cidade}`,
      `Árvore: ${d.arvore || "gostaria de uma orientação"}`,
      d.quantidade && `Quantidade: ${d.quantidade}`,
      d.mensagem
    ].filter(Boolean).join("\n");

    if (e.submitter?.value === "whatsapp") {
      window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
    } else if (CONFIG.email) {
      location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Mudas nativas")}&body=${encodeURIComponent(texto)}`;
    }
  });
}

// Navegação: #/ (início), #/catalogo, #/arvore/id, #/arvore/id/plantio, #/arvore/id/fotos, #/contato
function rota() {
  const [, pagina, id, aba] = location.hash.split("/");
  const arvore = ARVORES.find((a) => a.id === id);
  if (pagina === "contato") telaContato(arvore);
  else if (pagina === "arvore" && arvore) telaArvore(arvore, aba);
  else if (pagina === "catalogo") telaCatalogo();
  else {
    Object.assign(filtros, { busca: "", porte: "", bioma: "" }); // o catálogo recomeça sem filtros
    telaInicio();
  }

  const atual = pagina === "contato" ? "contato" : pagina === "catalogo" || pagina === "arvore" ? "catalogo" : "inicio";
  document.body.classList.toggle("inicio", atual === "inicio");

  document.querySelectorAll("nav a").forEach((l) =>
    l.toggleAttribute("aria-current", l.dataset.aba === atual));
  window.scrollTo(0, 0);
}

$("#marca").textContent = CONFIG.nome;
$("#rodape").innerHTML = `
  <div class="colunas">
    <div><strong>${esc(CONFIG.nome)}</strong><p>Mudas nativas da Mata Atlântica, cultivadas desde a semente.</p></div>
    <div><strong>Navegar</strong><a href="#/">Início</a><a href="#/catalogo">Catálogo</a><a href="#/contato">Contato</a></div>
    <div><strong>Contato</strong>${CONFIG.email ? `<a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>` : ""}${CONFIG.instagram ? `<a href="https://www.instagram.com/${CONFIG.instagram}" target="_blank" rel="noopener">@${esc(CONFIG.instagram)}</a>` : ""}<span>${esc(CONFIG.cidade)}</span></div>
  </div>
  <p class="final">${esc([CONFIG.nome, CONFIG.cidade, CONFIG.renasem && `RENASEM ${CONFIG.renasem}`].filter(Boolean).join(" · "))}</p>`;

// Botão flutuante do WhatsApp e cabeçalho que ganha fundo ao rolar.
if (CONFIG.whatsapp) {
  document.body.insertAdjacentHTML("beforeend",
    `<a class="zap" href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>`);
}
window.addEventListener("scroll", () => document.body.classList.toggle("rolou", scrollY > 40), { passive: true });
document.title = `${CONFIG.nome} | Árvores nativas`;
window.addEventListener("hashchange", rota);
rota();
