function calcularMedia() {
  const n1 = document.getElementById("nota1").value;
  const n2 = document.getElementById("nota2").value;
  const n3 = document.getElementById("nota3").value;

  // BUG 1: Não verifica se os campos estão vazios
const media = (parseFloat(n1) + parseFloat(n2) + parseFloat(n3)) / 3;

  let resultado = "";

  if (media >= 7) {
    resultado = "Aprovado";
  } else {
    resultado = "Reprovado";
  }

  document.getElementById("resultado").textContent = `Média: ${media} - ${resultado}`;
}
