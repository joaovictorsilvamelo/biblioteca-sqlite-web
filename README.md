# Biblioteca (SQLite no navegador)

Cadastro simples de livros que roda direto no navegador, sem servidor. O banco é um arquivo SQLite (`biblioteca.db`) aberto com [sql.js](https://github.com/sql-js/sql.js), uma versão do SQLite compilada para WebAssembly.

Feito como exercício da disciplina Oficina de Programação e Laboratório (Sistemas de Informação, ESAMC, 2026). A função que desenha a tabela (`tabela.js`) veio pronta da atividade; a lógica do app (`app.js`) é a parte da resolução.

## O que faz

- Abre um arquivo `.db` escolhido pelo usuário
- Lista os livros da tabela `livros`
- Cadastra livro novo (título, autor, ano), com validação dos campos
- Marca como emprestado ou devolvido
- Remove livro
- Depois de cada alteração, baixa uma cópia atualizada do banco (o navegador não consegue gravar por cima do arquivo original)

## Como rodar

1. Abra a pasta no VS Code e rode `index.html` com a extensão Live Server (o `sql-wasm.wasm` não carrega abrindo o HTML direto pelo `file://`).
2. Clique em **Abrir banco** e escolha `biblioteca.db`.

Para recriar o banco do zero, rode `biblioteca.sql` num banco novo:

```
sqlite3 biblioteca.db < biblioteca.sql
```

## Tecnologias

HTML, JavaScript, Bootstrap 5, SQLite (sql.js)

## Arquivos

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Página com o formulário e a tabela |
| `app.js` | Abre o banco e faz cadastro, empréstimo/devolução e remoção |
| `tabela.js` | Monta as linhas da tabela a partir do resultado da consulta |
| `biblioteca.sql` | Cria a tabela `livros` com quatro livros de exemplo |
| `biblioteca.db` | Banco já criado a partir do `biblioteca.sql` |
| `sql-wasm.js`, `sql-wasm.wasm` | Biblioteca sql.js |
| `bootstrap.min.css` | Bootstrap 5.3.8 |

## Limitações

- As alterações não ficam salvas no arquivo aberto: o app baixa um `.db` novo a cada mudança.
- Não há login nem controle de quem altera o quê.
