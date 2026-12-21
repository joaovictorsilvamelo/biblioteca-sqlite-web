// Revisão da Prova 2 — aplicação da biblioteca
// Abra index.html com Live Server. O banco original não é alterado pelo app.
let SQL;
let db;
let caminhoBanco = null;

const aviso = document.getElementById("aviso");
const arquivoBanco = document.createElement("input");
arquivoBanco.type = "file";
arquivoBanco.accept = ".db,.sqlite,.sqlite3";
arquivoBanco.hidden = true;
document.body.appendChild(arquivoBanco);

initSqlJs({ locateFile: arquivo => arquivo }).then(modulo => {
  SQL = modulo;
}).catch(erro => {
  aviso.textContent = "Não foi possível carregar o SQLite: " + erro.message;
});

document.getElementById("btnAbrir").addEventListener("click", function () {
  arquivoBanco.click();
});

arquivoBanco.addEventListener("change", async function () {
  const arquivo = arquivoBanco.files[0];
  if (!arquivo || !SQL) return;
  try {
    const dados = new Uint8Array(await arquivo.arrayBuffer());
    db = new SQL.Database(dados);
    caminhoBanco = arquivo.name;
    listarLivros();
    aviso.textContent = "Banco aberto: " + caminhoBanco;
  } catch (erro) {
    aviso.textContent = "Erro ao abrir banco: " + erro.message;
  }
});

function listarLivros() {
  if (!db) return;
  try {
    desenharTabela(comoLista(db.exec("SELECT * FROM livros ORDER BY id;")));
  } catch (erro) {
    aviso.textContent = "Erro ao listar livros: " + erro.message;
  }
}

document.getElementById("btnCadastrar").addEventListener("click", function () {
  if (!db) { aviso.textContent = "Abra o banco primeiro."; return; }
  const titulo = document.getElementById("titulo").value.trim();
  const autor = document.getElementById("autor").value.trim();
  const anoTexto = document.getElementById("ano").value.trim();
  if (!titulo || !autor || !anoTexto || !Number.isInteger(Number(anoTexto))) {
    aviso.textContent = "Informe título, autor e ano válido."; return;
  }
  try {
    db.run("INSERT INTO livros (titulo, autor, ano, disponivel) VALUES (?, ?, ?, 1);", [titulo, autor, Number(anoTexto)]);
    salvarBanco(); listarLivros();
    document.getElementById("titulo").value = "";
    document.getElementById("autor").value = "";
    document.getElementById("ano").value = "";
    aviso.textContent = "Livro cadastrado.";
  } catch (erro) { aviso.textContent = "Falha ao cadastrar: " + erro.message; }
});

function salvarBanco() {
  if (!db) return;
  const blob = new Blob([db.export()], { type: "application/x-sqlite3" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url; link.download = caminhoBanco || "biblioteca-atualizada.db";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  aviso.textContent = "Banco atualizado baixado. Substitua o arquivo antigo se quiser manter as alterações.";
}

function alternar(livro) {
  try {
    db.run("UPDATE livros SET disponivel = ? WHERE id = ?;", [livro.disponivel === 1 ? 0 : 1, livro.id]);
    salvarBanco(); listarLivros();
  } catch (erro) { aviso.textContent = "Falha ao alterar situação: " + erro.message; }
}

function remover(livro) {
  try {
    db.run("DELETE FROM livros WHERE id = ?;", [livro.id]);
    salvarBanco(); listarLivros();
  } catch (erro) { aviso.textContent = "Falha ao remover: " + erro.message; }
}
