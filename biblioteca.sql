-- SQL da biblioteca: base apenas para uma cópia nova, não execute sobre biblioteca.db original.
DROP TABLE IF EXISTS livros;
CREATE TABLE livros (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 titulo TEXT NOT NULL UNIQUE,
 autor TEXT NOT NULL,
 ano INTEGER,
 disponivel INTEGER DEFAULT 1
);
INSERT INTO livros (titulo, autor, ano, disponivel) VALUES
 ('O Hobbit','J R R Tolkien',1940,1),
 ('Memórias Póstumas de Brás Cubas','Machado de Assis',1880,0),
 ('Capitães de Areia','Jorge Amado',1935,1),
 ('Ensaio sobre a Cegueira','José Saramago',1990,1);
