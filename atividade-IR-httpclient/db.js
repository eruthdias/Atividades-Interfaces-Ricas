const path     = require('path');
const Database = require('better-sqlite3');

const db = new Database(path.join(__dirname, 'data.sqlite'));
db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS palestrantes (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    nome          TEXT    NOT NULL,
    cargo         TEXT    NOT NULL,
    empresa       TEXT    NOT NULL,
    foto          TEXT    NOT NULL,
    bio           TEXT    NOT NULL,
    temaPalestra  TEXT    NOT NULL,
    trilha        TEXT    NOT NULL,
    nivel         TEXT    NOT NULL,
    dia           INTEGER NOT NULL,
    horario       TEXT    NOT NULL
  );

  CREATE TABLE IF NOT EXISTS usuarios (
    id             INTEGER PRIMARY KEY AUTOINCREMENT,
    nomeCompleto   TEXT    NOT NULL,
    cpf            TEXT    NOT NULL,
    email          TEXT    NOT NULL UNIQUE,
    dataNascimento TEXT    NOT NULL,
    senha          TEXT    NOT NULL,
    perfil         TEXT    NOT NULL
  );

  CREATE TABLE IF NOT EXISTS curriculos (
    id      INTEGER PRIMARY KEY AUTOINCREMENT,
    empresa TEXT    NOT NULL
  );

  CREATE TABLE IF NOT EXISTS experiencias (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    curriculoId INTEGER NOT NULL REFERENCES curriculos(id),
    empresa     TEXT    NOT NULL,
    cargo       TEXT    NOT NULL,
    anoInicio   INTEGER NOT NULL,
    anoFim      INTEGER
  );
`);

const jaTemDados = db.prepare('SELECT COUNT(*) AS c FROM palestrantes').get().c > 0;

if (!jaTemDados) {
  const inserir = db.prepare(`
    INSERT INTO palestrantes
      (id, nome, cargo, empresa, foto, bio, temaPalestra, trilha, nivel, dia, horario)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  db.transaction(() => {
    [
      { id: 1,  nome: 'Ana Lima',           cargo: 'Senior Frontend Engineer', empresa: 'Globo',         foto: 'https://i.pravatar.cc/300?img=1',  bio: 'Trabalha com Angular desde a versão 2 e hoje lidera a squad de design system da Globo.',                       temaPalestra: 'Signals na prática: do zero ao app reativo',          trilha: 'Frontend',          nivel: 'Intermediário', dia: 1, horario: '09:00 - 09:50' },
      { id: 2,  nome: 'Bruno Melo',         cargo: 'Tech Lead',                empresa: 'Stone',         foto: 'https://i.pravatar.cc/300?img=12', bio: 'Tech lead de plataforma web na Stone, apaixonado por arquitetura de frontend escalável.',                        temaPalestra: 'Arquitetura escalável com Standalone Components',     trilha: 'Arquitetura',       nivel: 'Avançado',      dia: 1, horario: '10:00 - 10:50' },
      { id: 3,  nome: 'Carla Nunes',        cargo: 'Backend Engineer',         empresa: 'Itaú',          foto: 'https://i.pravatar.cc/300?img=5',  bio: 'Constrói APIs de alta disponibilidade para o internet banking do Itaú há 6 anos.',                              temaPalestra: 'Integrando Angular com APIs REST: boas práticas',     trilha: 'Backend',           nivel: 'Intermediário', dia: 1, horario: '11:00 - 11:50' },
      { id: 4,  nome: 'Diego Costa',        cargo: 'Mobile Developer',         empresa: 'Nubank',        foto: 'https://i.pravatar.cc/300?img=14', bio: 'Desenvolve apps híbridos com Ionic e Angular para o ecossistema mobile do Nubank.',                              temaPalestra: 'Ionic + Angular: app mobile em produção',             trilha: 'Mobile',            nivel: 'Intermediário', dia: 1, horario: '14:00 - 14:50' },
      { id: 5,  nome: 'Elisa Tavares',      cargo: 'DevOps Engineer',          empresa: 'Mercado Livre', foto: 'https://i.pravatar.cc/300?img=20', bio: 'Automatiza pipelines de deploy de SPAs Angular em escala para o Mercado Livre.',                                 temaPalestra: 'Deploy contínuo de apps Angular com Docker',          trilha: 'Cloud & DevOps',    nivel: 'Avançado',      dia: 2, horario: '09:00 - 09:50' },
      { id: 6,  nome: 'Felipe Andrade',     cargo: 'Performance Engineer',     empresa: 'Magalu',        foto: 'https://i.pravatar.cc/300?img=33', bio: 'Especialista em performance web, já reduziu o bundle do app do Magalu em 40%.',                                  temaPalestra: 'Otimizando o bundle: lazy loading e tree-shaking',    trilha: 'Performance',       nivel: 'Avançado',      dia: 2, horario: '10:00 - 10:50' },
      { id: 7,  nome: 'Gabriela Rocha',     cargo: 'UX Engineer',              empresa: 'Sebrae',        foto: 'https://i.pravatar.cc/300?img=24', bio: 'Defende acessibilidade como requisito, não opcional, em todos os projetos que passa.',                           temaPalestra: 'Acessibilidade em componentes Angular Material',      trilha: 'UX & Acessibilidade', nivel: 'Iniciante',   dia: 2, horario: '11:00 - 11:50' },
      { id: 8,  nome: 'Henrique Souza',     cargo: 'AI Engineer',              empresa: 'Take Blip',     foto: 'https://i.pravatar.cc/300?img=51', bio: 'Integra modelos de linguagem em interfaces conversacionais há 3 anos.',                                          temaPalestra: 'Integrando LLMs em apps Angular com streaming',       trilha: 'Inteligência Artificial', nivel: 'Avançado', dia: 2, horario: '14:00 - 14:50' },
      { id: 9,  nome: 'Isabela Martins',    cargo: 'Frontend Engineer',        empresa: 'iFood',         foto: 'https://i.pravatar.cc/300?img=47', bio: 'Cuida dos formulários mais críticos do checkout do iFood no dia a dia.',                                         temaPalestra: 'Formulários reativos e validação assíncrona',         trilha: 'Frontend',           nivel: 'Intermediário', dia: 1, horario: '15:00 - 15:50' },
      { id: 10, nome: 'João Pedro Almeida', cargo: 'Software Architect',       empresa: 'Banco do Brasil', foto: 'https://i.pravatar.cc/300?img=60', bio: 'Liderou a migração para micro-frontends nos canais digitais do banco.',                                       temaPalestra: 'Micro-frontends com Angular: lições aprendidas',      trilha: 'Arquitetura',       nivel: 'Avançado',      dia: 2, horario: '15:00 - 15:50' },
    ].forEach(p => inserir.run(
      p.id, p.nome, p.cargo, p.empresa, p.foto, p.bio, p.temaPalestra, p.trilha, p.nivel, p.dia, p.horario
    ));
  })();
}

module.exports = db;
