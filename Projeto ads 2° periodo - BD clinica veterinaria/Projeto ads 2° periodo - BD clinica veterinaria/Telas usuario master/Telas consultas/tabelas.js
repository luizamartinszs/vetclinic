function editarCelula(celula) {
  let valorAtual = celula.innerText;

  let input = document.createElement("input");
  input.type = "text";
  input.value = valorAtual;

  input.onblur = function() {
    celula.innerText = this.value;
  };

  celula.innerText = "";
  celula.appendChild(input);
  input.focus();
}
function filtrarTabela() {
    let filtro = document.getElementById("filtro").value;
    let termo = document.getElementById("campoBusca").value.toLowerCase();
    let linhas = document.querySelectorAll("tbody tr");

    linhas.forEach(linha => {
        let celulas = linha.querySelectorAll("td");
        let textoLinha = "";

        switch (filtro) {
            case "usuario":
                textoLinha = celulas[1]?.innerText.toLowerCase();
                break;
            case "nome":
                textoLinha = celulas[1]?.innerText.toLowerCase();
                break;
            case "especialidade":
                textoLinha = celulas[3]?.innerText.toLowerCase();
                break;
            case "telefone":
                textoLinha = celulas[4]?.innerText.toLowerCase();
                break;
            case "cep":
                textoLinha = celulas[5]?.innerText.toLowerCase();
                break;
            default:
                textoLinha = linha.innerText.toLowerCase();
        }

        if (textoLinha.includes(termo) || termo === "") {
            linha.style.display = "";
        } else {
            linha.style.display = "none";
        }
    });
}
