// Pronto, não precisa mexer. Desenha os livros na tabela da página.
// Cada livro é um objeto: { id, titulo, autor, ano, disponivel }.
function desenharTabela(livros) {
  const corpo = document.getElementById("corpoTabela");
  corpo.innerHTML = "";
  for (const livro of livros) {
    const linha = document.createElement("tr");
    let situacao = "emprestado";
    if (livro.disponivel === 1) {
      situacao = "disponível";
    }
    for (const valor of [livro.id, livro.titulo, livro.autor, livro.ano, situacao]) {
      const celula = document.createElement("td");
      celula.textContent = valor;
      linha.appendChild(celula);
    }
    const acoes = document.createElement("td");
    acoes.className = "text-end";
    // Os botões só aparecem quando a função já existe no app.js (etapas 4 e 5).
    if (typeof alternar === "function") {
      const botao = document.createElement("button");
      botao.className = "btn btn-sm btn-outline-secondary me-1";
      botao.textContent = "Emprestar";
      if (livro.disponivel === 0) {
        botao.textContent = "Devolver";
      }
      botao.addEventListener("click", function () { alternar(livro); });
      acoes.appendChild(botao);
    }
    if (typeof remover === "function") {
      const botao = document.createElement("button");
      botao.className = "btn btn-sm btn-outline-danger";
      botao.textContent = "Remover";
      botao.addEventListener("click", function () { remover(livro); });
      acoes.appendChild(botao);
    }
    linha.appendChild(acoes);
    corpo.appendChild(linha);
  }
}

// Pronto, só para o caminho do navegador: o resultado do db.exec vira a lista de objetos.
// db.exec devolve [{ columns: ["id", ...], values: [[1, "O Hobbit", ...], ...] }], ou [] sem linhas.
function comoLista(resultado) {
  const livros = [];
  if (resultado.length === 0) {
    return livros;
  }
  for (const valores of resultado[0].values) {
    const livro = {};
    resultado[0].columns.forEach(function (coluna, i) { livro[coluna] = valores[i]; });
    livros.push(livro);
  }
  return livros;
}
