// PÁGINA INICIAL. Os textos podem ser editados à vontade.
// Fotos usadas no topo e no meio da página: troque pelos caminhos das suas.
const FOTOS_INICIO = { topo: "fotos/palmito.jpg", sobre: "fotos/olandi.jpg" };
const DESTAQUES = ["pitanga", "grumixama", "palmito"]; // ids de arvores.js

function telaInicio() {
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
    <section class="heroi" style="background-image: url('${FOTOS_INICIO.topo}')">
      <div class="faixa">
        <h1>A floresta começa em uma muda</h1>
        <p>Árvores nativas para o quintal, o sítio e a recuperação de áreas.</p>
        <p class="acoes"><a class="botao claro" href="#/catalogo">Ver o catálogo</a>
        <a class="botao contorno" href="#/contato">Falar com o viveiro</a></p>
      </div>
    </section>
    <section class="bloco"><ul class="numeros">
      ${numeros.map(([n, r]) => `<li><strong>${n}</strong>${r}</li>`).join("")}
    </ul></section>
    <section class="bloco duas">
      <div>
        <h2>Plantar nativa é devolver vida ao lugar</h2>
        <p>Árvores nativas oferecem abrigo e alimento à fauna, protegem o solo e a água e fazem parte da paisagem da nossa região.</p>
        <p>Antes de comprar, conheça cada espécie: o tamanho que ela alcança, o solo de que gosta e os cuidados que pede.</p>
      </div>
      <img src="${FOTOS_INICIO.sobre}" alt="Árvore nativa em área verde">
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
}
