// MANUAL DE PLANTIO E CUIDADOS (aba dentro de cada árvore).
// MANUAL_GERAL vale para todas as árvores. MANUAIS traz o que é próprio de cada uma (mesmo id de arvores.js).
// Medidas e frequências são orientações gerais: revisar com o responsável técnico.
const MANUAL_GERAL = {
  antes: [
    "Deixe a muda em meia-sombra e regue todos os dias, sem encharcar, até o plantio.",
    "Carregue pelo saquinho ou vaso, nunca puxando pelo caule.",
    "Plante de preferência na primavera ou em época de chuva, sem risco de geada."
  ],
  passos: [
    "Limpe o mato em um raio de 50 cm a 1 m em volta do local.",
    "Abra a cova na medida indicada acima, separando a terra de cima.",
    "Misture essa terra com 5 a 10 litros de composto ou esterco bem curtido. Para calcário e adubo químico, faça análise do solo.",
    "Retire o saquinho ou vaso sem desmanchar o torrão. Se as raízes estiverem enroladas, solte-as com cuidado.",
    "Posicione a muda com o topo do torrão no nível do chão, sem enterrar o caule.",
    "Complete com terra, firme com as mãos e forme uma pequena bacia ao redor.",
    "Coloque uma estaca e amarre sem apertar, usando barbante ou tira de tecido.",
    "Regue com cerca de 10 litros e cubra o solo com palha ou folhas secas, afastadas do caule."
  ],
  calendario: [
    ["Primeiro mês", "Regue 3 vezes por semana se não chover (5 a 10 litros por vez)."],
    ["Do 2º ao 6º mês", "Regue 1 a 2 vezes por semana na falta de chuva. Retire o mato da coroa."],
    ["Do 6º ao 12º mês", "Regue nos períodos secos, reponha a palha e confira a amarração da estaca."],
    ["A partir do 2º ano", "Na primavera, aplique composto na projeção da copa. Faça a limpeza de galhos secos no inverno."]
  ],
  problemas: [
    ["Folhas murchas", "Verifique a umidade com o dedo: pode ser falta ou excesso de água."],
    ["Folhas amareladas", "Costuma indicar encharcamento ou solo pobre."],
    ["Folhas recortadas", "Procure formigas cortadeiras e controle antes e depois do plantio."],
    ["Manchas, pó ou insetos", "Retire as partes afetadas e peça orientação a um agrônomo antes de usar qualquer produto."]
  ]
};

const FERRUGEM = "Myrtáceas podem ter ferrugem (pó amarelo em folhas novas e frutos). Evite molhar as folhas no fim do dia e mantenha a copa arejada.";
const MOSCA = "Recolha os frutos caídos para reduzir a mosca-das-frutas.";

const MANUAIS = {
  "bacupari": {
    local: "Vai bem em meia-sombra, inclusive perto de árvores maiores.",
    poda: "Pouca: retire apenas galhos secos ou cruzados.",
    cuidados: ["Mantenha o solo úmido nos meses secos.", "O crescimento é lento: não exagere no adubo para tentar acelerar."]
  },
  "pitanga": {
    local: "Sol pleno produz mais frutos. Em vaso, use no mínimo 40 litros com furos de drenagem.",
    poda: "Poda leve depois da colheita. Aceita poda para cerca viva.",
    cuidados: ["Regue com mais atenção na floração e na frutificação.", MOSCA, FERRUGEM]
  },
  "fruto-do-sabia": {
    local: "Escolha um lugar protegido de ventos fortes.",
    poda: "Poda de formação quando jovem e limpeza após a frutificação, para evitar galhos pesados.",
    cuidados: ["Use estaca firme no primeiro ano.", "Observe lagartas e besouros nas folhas."]
  },
  "aroeira": {
    local: "Sol pleno, com espaço para a copa baixa e espalhada.",
    poda: "Retire os ramos baixos nos primeiros anos se quiser tronco único.",
    cuidados: ["Use luvas e manga comprida ao podar: a seiva pode causar alergia.", "Evite adubação pesada: a espécie é rústica."]
  },
  "grumixama": {
    local: "Sol ou meia-sombra. Proteja de geada nos primeiros anos.",
    poda: "Leve, de limpeza e formação da copa.",
    cuidados: ["Mantenha cobertura de palha para conservar a umidade.", MOSCA, FERRUGEM]
  },
  "pata-de-vaca": {
    local: "Sol pleno, longe de passagens e áreas de brincadeira por causa dos espinhos.",
    poda: "Poda de formação no inverno para definir o tronco. Use luvas.",
    cuidados: ["Cresce rápido: confira a estaca e não deixe o amarrio apertar o caule."]
  },
  "olandi": {
    local: "Ideal para áreas úmidas. Longe de construções, muros e fiação.",
    poda: "Apenas limpeza de galhos secos; preserve o tronco reto.",
    cuidados: ["Não deixe o solo secar, principalmente no primeiro ano.", "Quando jovem, proteja de geada e de sol muito forte."]
  },
  "guabiroba": {
    local: "Sol pleno ou meia-sombra, em solo bem drenado.",
    poda: "Poda de formação no inverno, quando está sem folhas.",
    cuidados: ["É normal perder as folhas no frio.", MOSCA, FERRUGEM]
  },
  "palmito": {
    local: "Plante na sombra, sob outras árvores. Sol direto queima as mudas novas.",
    poda: "Não pode. Nunca corte o topo: a palmeira tem um único ponto de crescimento e morre.",
    cuidados: ["Mantenha o solo sempre úmido e coberto de folhas.", "Não arranque folhas verdes.", "Proteja de geada e de ventos secos."]
  },
  "uvaia": {
    local: "Sol pleno, protegida de geada forte quando jovem.",
    poda: "Leve, depois da colheita, para arejar a copa.",
    cuidados: ["Regue bem durante a frutificação.", MOSCA, FERRUGEM]
  }
};
