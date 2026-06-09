const elementosComFaixas = document.querySelectorAll("[faixas]");

elementosComFaixas.forEach(el => {
  const qtde = +el.getAttribute("faixas");
  for (let i = 0; i < qtde; i++) {
    const faixa = document.createElement("div");
    faixa.classList.add("faixa");
    el.appendChild(faixa);
  }
});

// pega o atribulto da div [faixas]
// pega o valor do atribulto
// depois criar uma div via js para criar as faixas com base no valor do atr
