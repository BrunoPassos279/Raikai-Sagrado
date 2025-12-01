//Header----------------------------------------

let ultimoScroll = 0;
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  const scrollAtual = window.pageYOffset;

  if(scrollAtual < ultimoScroll) {
    // rolando para cima → mostrar
    header.style.top = "0"; 
  } else {
    // rolando para baixo → esconder
    header.style.top = "-100px"; // altura do header
  }

  ultimoScroll = scrollAtual;
});

// botão para esconder o header manualmente
seta.addEventListener("click", () => {
  header.style.top = "-100px";
  btnTopo.style.display = "none";
});


//Orixás-------------------------------------------------------
const cards = document.querySelectorAll('.card-orixa');
const container = document.querySelector('.cards-orixas');

cards.forEach(card => {
  card.addEventListener('click', () => {
    if (card.classList.contains('active')) {
      card.classList.remove('active');
      container.classList.remove('active');
      return;
    }

    cards.forEach(c => c.classList.remove('active'));
    card.classList.add('active');
    container.classList.add('active');
  });
});

//---guias-espirituais-------------------------------------------------------

const botoes = document.querySelectorAll('.botao-guia');
const fundoGuia = document.querySelector('.fundo-guia');
const personagemGuia = document.querySelector('.personagem-guia');
const h6 = document.querySelector('.text-guias > h6');
const ps = document.querySelectorAll('.text-guias > p');

let guiaAtual = null;

// Dados dos guias
const guias = {
  PretoVelho: {
    fundo: "/Src/Assets/Images/Guias/fundo/FundoPretoVelho.svg",
    personagem: "/Src/Assets/Images/Guias/preto-velho.svg",
    h6: "Pretos Velhos",
    ps: [
      "Os Pretos Velhos são espíritos de negros que viveram a escravidão no Brasil e, mesmo diante de dor, injustiça e trabalho forçado, desenvolveram enorme força espiritual. Após a passagem, tornaram-se guias de grande sabedoria, trazendo ensinamentos sobre fé, humildade e resistência, sempre com serenidade e compaixão.",
      
      "No plano espiritual, os Pretos Velhos manifestam conhecimento profundo sobre cura, aconselhamento e equilíbrio emocional. Suas palavras simples carregam verdade e serenidade, ajudando a aliviar dores e orientar decisões. São considerados mestres pacientes, dedicados a ensinar o valor da calma, da fé e da compreensão na jornada humana."
    ]
  },

  Caboclo: {
    fundo: "/Src/Assets/Images/Guias/fundo/FundoCaboclo.svg",
    personagem: "/Src/Assets/Images/Guias/Caboclo.svg",
    h6: "Caboclos",
    ps: [
      "Os Caboclos são espíritos de indígenas brasileiros e povos nativos ligados à força da natureza. Representam coragem, honra e sabedoria ancestral. Carregam a energia das matas, rios e montanhas, atuando com firmeza e clareza. Suas mensagens são diretas, ensinando disciplina, respeito e conexão com o sagrado natural.",

      "No plano espiritual, os Caboclos trabalham na abertura de caminhos, limpeza energética e fortalecimento interior. Suas vibrações trazem vitalidade, foco e proteção durante desafios. São guias que incentivam ação consciente, determinação e equilíbrio, ajudando o médium e o consulente a reencontrar propósito, coragem e estabilidade emocional."
    ]
  },

  Exu: {
    fundo: "/Src/Assets/Images/Guias/fundo/FundoExu.svg",
    personagem: "/Src/Assets/Images/Guias/exu.svg",
    h6: "Exus",
    ps: [
      "Diferente do orixá Exu, os Exus de trabalho são espíritos que já viveram na Terra e, por erros cometidos, não ascenderam de imediato às esferas de luz. Passaram por regiões densas, onde aprenderam sobre o lado difícil do astral. Com esforço e persistência, iniciaram um profundo processo de transformação espiritual.",

      "Com esse aprendizado, tornaram-se Exus comprometidos em ajudar. Atuam na proteção, garantindo que nenhum mal alcance seu campo energético, e trabalham na limpeza de demandas e na abertura de caminhos. Usam conhecimento e firmeza para orientar escolhas, fortalecer a consciência e apoiar a evolução de cada pessoa com verdade e responsabilidade."
    ]
  },

  Erê: {
    fundo: "/Src/Assets/Images/Guias/fundo/FundoEre.svg",
    personagem: "/Src/Assets/Images/Guias/ere.svg",
    h6: "Erês",
    ps: [
      "Os Erês são entidades que manifestam pureza, leveza e espontaneidade, trazendo a vibração infantil para a gira. A grande maioria não é de espíritos que encarnaram na Terra, pois isso é muito raro. São consciências sutis e evoluídas que utilizam a forma infantil para trabalhar com alegria, simplicidade e renovação emocional.",

      "Apesar do jeito brincalhão, os Erês possuem grande sabedoria espiritual. Eles quebram tensões, curam mágoas e ajudam a desfazer bloqueios que pesam o coração. Com doçura, ensinam verdades profundas, estimulam sensibilidade e mostram que evolução também nasce da leveza, da sinceridade e da capacidade de olhar a vida com esperança."
    ]
  },

  Malandro: {
    fundo: "/Src/Assets/Images/Guias/fundo/FundoMalandro.svg",
    personagem: "/Src/Assets/Images/Guias/malandro.svg",
    h6: "Malandros",
    ps: [
      "Os Malandros são espíritos que viveram na Terra e conhecem profundamente as ruas, os desafios sociais e as lutas do cotidiano. Carregam a malícia positiva, a esperteza e a diplomacia adquiridas em vida. Hoje, utilizam essa experiência para orientar com leveza, estratégia e inteligência emocional, ajudando a lidar com conflitos e escolhas difíceis.",

      "Esses guias trabalham abrindo caminhos, suavizando tensões e ensinando a agir com astúcia sem perder a ética. Incentivam autoestima, coragem e claridadade mental para enfrentar situações complicadas sem desespero. Os Malandros mostram que sabedoria também nasce da vivência, da superação e da capacidade de transformar desafios em aprendizado e evolução."
    ]
  },

  Marinheiro: {
    fundo: "/Src/Assets/Images/Guias/fundo/FundoMarinheiro.svg",
    personagem: "/Src/Assets/Images/Guias/marinheiro.svg",
    h6: "Marinheiros",
    ps: [
      "Os Marinheiros são espíritos ligados ao mar, muitos deles homens que viveram embarcados e enfrentaram tempestades, solidão e desafios da vida nas águas. Essa experiência os tornou fortes, flexíveis e sábios. Na Umbanda, trazem equilíbrio emocional, calmaria e a capacidade de navegar pelos altos e baixos da vida com serenidade.",

      "Trabalham limpando energias densas, desfazendo conflitos internos e ajudando a estabilizar emoções agitadas. Sua vibração lembra a fluidez das ondas, incentivando adaptação, resistência e clareza. Os Marinheiros ensinam a manter o ritmo, respirar fundo e seguir firme, mostrando que, mesmo em mares turbulentos, é possível encontrar direção e força interior."
    ]
  },

  Cigano: {
    fundo: "/Src/Assets/Images/Guias/fundo/FundoCigana.svg",
    personagem: "/Src/Assets/Images/Guias/cigana.svg",
    h6: "Ciganos",
    ps: [
      "Os Ciganos são espíritos ligados à liberdade, ao movimento e à busca constante por conhecimento e experiência. Muitos viveram encarnados em grupos nômades e desenvolveram forte sensibilidade espiritual, habilidade com energias e profunda intuição. Na Umbanda, trazem alegria, leveza e a sabedoria adquirida pelas estradas que percorreram.",

      "Esses guias trabalham fortalecendo autoestima, despertando intuição e ajudando na tomada de decisões importantes. Incentivam coragem para mudar, desapegar do que limita e seguir o próprio caminho com confiança. Os Ciganos ensinam a valorizar a própria história, celebrar a vida e reconhecer que a liberdade interior é essencial para evoluir e encontrar equilíbrio."
    ]
  },
};

// ─────────────────────────────────────────
// Função: resetar para estado inicial
// ─────────────────────────────────────────
function resetarGuias() {
  guiaAtual = null;
  personagemGuia.src = "/Src/Assets/Images/Guias/homem.svg";
  fundoGuia.src = "/Src/Assets/Images/Guias/fundo/fundo-img-inicial.svg";
  
  h6.textContent = "Guias espirituais";

  ps[0].textContent = "Os guias espirituais são entidades ou consciências que têm como missão auxiliar os seres humanos em sua jornada de evolução espiritual. Eles não interferem no livre-arbítrio, mas oferecem orientação, proteção e sabedoria, ajudando cada pessoa a trilhar o próprio caminho com mais equilíbrio e propósito.";

  ps[1].textContent = "Cada pessoa possui guias específicos que se conectam à sua vibração e propósito de vida. Eles podem atuar de maneira sutil, através de intuições, sonhos, sinais, sensações ou coincidências significativas. Às vezes, basta silenciar a mente e abrir o coração para sentir sua presença e compreender a mensagem que desejam transmitir.";

  botoes.forEach(btn => btn.classList.remove("ativo"));
}

// ─────────────────────────────────────────
// Listener dos botões
// ─────────────────────────────────────────
botoes.forEach(botao => {
  botao.addEventListener('click', () => {
    const nomeGuia = botao.dataset.guia;

    // Se clicou no mesmo → volta ao padrão
    if (guiaAtual === nomeGuia) {
      resetarGuias();
      return;
    }

    guiaAtual = nomeGuia;
    const guia = guias[nomeGuia];

    if(!guia) return;

    // Marca botão ativo
    botoes.forEach(btn => btn.classList.remove("ativo"));
    botao.classList.add("ativo");

    // Atualiza textos
    h6.textContent = guia.h6;
    ps.forEach((p, i) => p.textContent = guia.ps[i] || "");

    // Fundo com animação
    fundoGuia.style.transform = "translateX(-100%)";
    fundoGuia.style.opacity = "0";
    setTimeout(() => {
      fundoGuia.src = guia.fundo;
      fundoGuia.style.transform = "translateX(0)";
      fundoGuia.style.opacity = "1";
    }, 180);

    // Personagem troca instantâneo (sem animação)
    personagemGuia.style.opacity = "1";
    personagemGuia.src = guia.personagem;
  });
});


//-----chakras-------------------------------------------------------------------------------------

  // Selecionar os elementos corretos
const botoesTabela = document.querySelectorAll(".botoes-chakras button");
const textoTitulo = document.querySelector(".text-chakra h5");
const paragrafos = document.querySelectorAll(".text-chakra p");
const imagemCirculo = document.querySelector(".imagens-chakras img:first-of-type");

// Guardar o texto inicial dos dois parágrafos
const textoInicial = [
  paragrafos[0].textContent,
  paragrafos[1].textContent
];

let chakraAtivo = null;

// Dados dos chakras
const chakras = [
  {
    nome: "Coronário",
    cor: "#a000ff",
    textos: [
      "O Chakra Coronário, localizado no topo da cabeça, é o centro que representa a consciência ampliada e a percepção do sentido da existência. Ele não lida com emoções ou instintos, mas com a capacidade de enxergar a vida com lucidez, maturidade e profundidade.",

      "Quando está equilibrado, cria uma sensação de clareza interior, propósito e conexão com algo maior do que as preocupações imediatas. É o chakra que permite compreender padrões, aprender com as próprias experiências e reconhecer que a vida é mais do que reagir aos acontecimentos, é interpretar, crescer e evoluir."
    ],
    rotacao: -50
  },

  {
    nome: "Terceiro Olho",
    cor: "#0130FF",
    textos: [
      "O Chakra do Terceiro Olho, entre as sobrancelhas, é o centro da intuição e da percepção interior. Ele traz clareza mental, decisões conscientes e a capacidade de enxergar além das frequencias normalmente vista pelos humanos.",

      "Para desenvolvê-lo, meditação, visualizações e atenção plena são essenciais. Práticas como contemplação, silêncio e registro de insights despertam a intuição, fortalecendo a conexão entre mente, espírito e realidade."
    ],
    rotacao: -35
  },

  {
    nome: "Garganta",
    cor: "#00F6F8",
    textos: [
      "O Chakra da Garganta, localizado na região da laringe, é o centro da comunicação e da expressão pessoal. Ele nos permite falar nossa verdade com clareza, ouvir com atenção e manifestar nossas ideias e emoções de forma autêntica. Quando bloqueado, pode causar dificuldades para se expressar, medo de julgamento ou sensação de não ser ouvido.",

      "Para ativá-lo, é importante praticar a comunicação consciente, a expressão artística e exercícios vocais, como cantar ou entoar mantras. A meditação focada na região da garganta também ajuda a liberar tensões, promovendo confiança e fluidez na expressão de pensamentos e sentimentos."
    ],
    rotacao: 38
  },

  {
    nome: "Cardíaco",
    cor: "#01FE08",
    textos: [
      "O Chakra Cardíaco, localizado no centro do peito, é o centro do amor, da compaixão e da conexão emocional. Ele nos permite abrir o coração para nós mesmos e para os outros, cultivando empatia, perdão e relacionamentos saudáveis. Quando bloqueado, pode gerar dificuldades em se relacionar, medo de se abrir ou sensação de isolamento.",

      "Para equilibrá-lo, práticas de gratidão, meditação focada no coração e atos de bondade são essenciais. Também ajudam exercícios de respiração profunda e visualizações de luz verde ou rosa, que promovem a cura emocional e fortalecem a capacidade de amar e se conectar de forma genuína."
    ],
    rotacao: 90
  },

  {
    nome: "Plexo Solar",
    cor: "#FFD400",
    textos: [
      "O Chakra do Plexo Solar, localizado na região do estômago, é o centro da força pessoal, da autoestima e do poder interior. Ele regula a confiança, a motivação e a capacidade de tomar decisões. Quando bloqueado, pode causar insegurança, medo ou dificuldade em impor limites.",

      "Para equilibrá-lo, práticas de autoconhecimento, afirmações positivas e exercícios de respiração ajudam a fortalecer a autoconfiança. Atividades que promovem disciplina, foco e energia física também estimulam esse chakra, trazendo coragem e clareza para agir de forma decidida."
    ],
    rotacao: 141
  },

  {
    nome: "Sacral",
    cor: "#F87405",
    textos: [
      "O Chakra Sacral, localizado logo abaixo do umbigo, é o centro da criatividade, das emoções e da sensualidade. Ele nos conecta com a alegria, a paixão pela vida e a capacidade de criar relações saudáveis e prazerosas. Quando bloqueado, pode gerar sentimentos de medo, culpa ou dificuldade em expressar emoções.",

      "Para equilibrá-lo, atividades que estimulam a criatividade, a dança, a arte e o prazer sensorial são importantes. Meditações focadas na região do abdômen, assim como o contato com a água e exercícios de movimento corporal, ajudam a liberar bloqueios e harmonizar a energia emocional e criativa."
    ],
    rotacao: 220
  },
  
  {
    nome: "Raiz",
    cor: "#FF0000",
    textos: [
      "O Chakra Raiz, localizado na base da coluna, é o centro da segurança, estabilidade e conexão com a vida física. Ele nos dá sensação de proteção, coragem e enraizamento no mundo. Quando bloqueado, pode gerar insegurança, medo ou sensação de instabilidade.",

      "Para equilibrá-lo, práticas como meditação focada nos pés, contato com a natureza, exercícios físicos e atenção à respiração ajudam a fortalecer a conexão com o corpo e com o presente, promovendo confiança e estabilidade emocional."
    ],
    rotacao: 270
  }
];

// Função para escurecer cores
function escurecerCor(cor, fator = 0.6) {
  const r = parseInt(cor.substr(1, 2), 16) * fator;
  const g = parseInt(cor.substr(3, 2), 16) * fator;
  const b = parseInt(cor.substr(5, 2), 16) * fator;
  return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
}

function ativarChakra(index) {

  // Desativar → volta para os dois parágrafos do HTML original
  if (chakraAtivo === index) {
    chakraAtivo = null;

    textoTitulo.textContent = "O que são?";
    paragrafos[0].textContent = textoInicial[0];
    paragrafos[1].textContent = textoInicial[1];

    imagemCirculo.style.transform = "rotate(0deg)";
    imagemCirculo.style.filter = "none";

    botoesTabela.forEach(btn => {
      btn.style.backgroundColor = "transparent";
      btn.style.color = "var(--cor-verdePrincipal)";
      btn.style.border = "3px solid var(--cor-verdePrincipal)";
    });

    return;
  }

  // Ativar chakra
  chakraAtivo = index;
  const chakra = chakras[index];

  textoTitulo.textContent = chakra.nome;

  // **AQUI ESTÁ O PONTO PRINCIPAL**
  // Substitui **os dois parágrafos**
  paragrafos[0].textContent = chakra.textos[0];
  paragrafos[1].textContent = chakra.textos[1];

  imagemCirculo.style.transform = `rotate(${chakra.rotacao}deg)`;
  imagemCirculo.style.filter = `drop-shadow(0 0 20px ${chakra.cor})`;

  botoesTabela.forEach(btn => {
    btn.style.backgroundColor = "transparent";
    btn.style.color = "var(--cor-verdePrincipal)";
    btn.style.border = "3px solid var(--cor-verdePrincipal)";
  });

  botoesTabela[index].style.backgroundColor = escurecerCor(chakra.cor);
  botoesTabela[index].style.color = "#fff";
  botoesTabela[index].style.border = `3px solid ${chakra.cor}`;
}

// Eventos dos botões
botoesTabela.forEach((btn, index) => {
  btn.addEventListener("click", () => ativarChakra(index));
});
