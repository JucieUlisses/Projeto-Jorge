
function verificar() {
  // Seleciona todos os radios marcados com valor "sim"
  const respostasSim = document.querySelectorAll('input[type="radio"][value="sim"]:checked');
  const pontos = respostasSim.length;
  const resultado = document.getElementById("resultado");

  if (pontos >= 5) {
    resultado.innerHTML = "⚠️ Indícios de trabalho análogo à escravidão. Procure ajuda no Ministério do Trabalho ou MPT.";
    resultado.style.color = "red";
  } else if (pontos >= 3 && pontos < 5) {
    resultado.innerHTML = "🔶 Há sinais preocupantes. Fique atento e busque orientação.";
    resultado.style.color = "orange";
  } else {
    resultado.innerHTML = "✅ Situação aparentemente regular. Mantenha-se informado sobre seus direitos.";
    resultado.style.color = "green";
  }
}

