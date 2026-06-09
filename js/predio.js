(function () {
  function criarTerreo() {
    const janela = document.createElement("div");
    janela.classList.add("janela");

    const terreo = document.createElement("div");
    terreo.classList.add("terreo");
    terreo.setAttribute("andar", "t");
    terreo.appendChild(janela);

    return terreo;
  }

  function criarAndar(numero) {
    const porta = document.createElement("div");
    porta.classList.add("porta");

    const andar = document.createElement("div");
    andar.classList.add("andar");
    andar.setAttribute("andar", numero);
    andar.appendChild(porta);

    return andar;
  }

  const elementosComAndares = document.querySelectorAll("[andares]");

  elementosComAndares.forEach(elComAndares => {
    const qtde = +elComAndares.getAttribute("andares");

    for (let i = qtde; i > 0; i--) {
      elComAndares.appendChild(criarAndar(i));
    }

    elComAndares.appendChild(criarTerreo());
  });

  /* ELEVADOR */

  // Calcula altura de cada andar baseado no .poco
  function obterAlturaANivel() {
    const poco = document.querySelector(".poco");
    const coluna = document.querySelector("[andares]");

    if (!poco || !coluna) return 0;

    const qtdeAndares = +coluna.getAttribute("andares");
    const totalNiveis = qtdeAndares + 1; // andares + térreo

    return Math.floor(poco.clientHeight / totalNiveis);
  }

  // Inicializa elevador com altura e transição
  function inicializarElevador() {
    const elevador = document.querySelector(".elevador");
    if (!elevador) return;

    const altura = obterAlturaANivel();
    elevador.style.height = altura + "px";
    elevador.style.transition = "bottom 0.5s ease";
    elevador.style.bottom = "0px";
    elevador.dataset.andarAtual = "0";
  }

  // Move elevador para o andar especificado
  function moverElevadorPara(alvo) {
    const elevador = document.querySelector(".elevador");
    if (!elevador) return;

    const numero = alvo === "T" ? 0 : +alvo;
    const altura = obterAlturaANivel();
    const posicao = numero * altura;

    elevador.style.bottom = posicao + "px";
    elevador.dataset.andarAtual = numero;

    // Atualiza mostrador
    const mostrador = document.querySelector(".controles .mostrador");
    if (mostrador) {
      mostrador.textContent = numero === 0 ? "Térreo" : String(numero);
    }

    // Destaca botão ativo
    document.querySelectorAll(".controles button").forEach(btn => {
      const textoBtn = btn.textContent.trim();
      const andarBtn = textoBtn === "T" ? 0 : +textoBtn;
      btn.classList.toggle("destaque", andarBtn === numero);
    });
  }

  // Conecta listeners nos botões
  function ligarControles() {
    document.querySelectorAll(".controles button").forEach(btn => {
      btn.addEventListener("click", () => {
        const texto = btn.textContent.trim();
        moverElevadorPara(texto);
      });
    });
  }

  // Inicializa tudo quando o DOM estiver pronto
  inicializarElevador();
  ligarControles();
  moverElevadorPara("T");

  // Recalcula ao redimensionar janela
  window.addEventListener("resize", () => {
    const elevador = document.querySelector(".elevador");
    if (!elevador) return;

    const altura = obterAlturaANivel();
    elevador.style.height = altura + "px";

    // Re-posiciona baseado no andar atual
    const andarAtual = +elevador.dataset.andarAtual;
    const posicao = andarAtual * altura;
    elevador.style.bottom = posicao + "px";
  });
})();
