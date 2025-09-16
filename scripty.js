function calcularMedia() {
  const n1 = document.getElementById("nota1").value;
  const n2 = document.getElementById("nota2").value;
  const n3 = document.getElementById("nota3").value;

if (!n1 || !n2 || !n3) {
  alert("Preencha todas as notas!");
  return;
}

  let resultado = "";

  if (media >= 7) {
    resultado = "Aprovado";
  } else {
    resultado = "Reprovado";
  }

  document.getElementById("resultado").textContent = `Média: ${media} - ${resultado}`;
}
