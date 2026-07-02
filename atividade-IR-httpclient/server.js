const express = require('express');
const cors    = require('cors');
const db      = require('./db');

const app  = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    mensagem: 'Backend Angular Conf 2026 — Atividades Práticas 🎤',
    rotas: {
      palestrantes: 'GET|POST|PUT|PATCH|DELETE /api/palestrantes',
      usuarios:     'GET|POST /api/usuarios',
      curriculos:   'GET|POST /api/curriculos',
    },
  });
});

const CAMPOS_PERMITIDOS = ['id', 'nome', 'empresa', 'trilha', 'nivel', 'dia'];
const CAMPOS_NUMERICOS  = ['id', 'dia'];

app.get('/api/palestrantes', (req, res) => {
  const { trilha, nivel, dia, campo, valor } = req.query;

  if (campo !== undefined) {
    if (!CAMPOS_PERMITIDOS.includes(campo)) {
      return res.status(400).json({ erro: `Campo inválido. Use um de: ${CAMPOS_PERMITIDOS.join(', ')}` });
    }
    if (valor === undefined) {
      return res.status(400).json({ erro: 'Parâmetro "valor" é obrigatório quando "campo" é informado' });
    }

    const numerico = CAMPOS_NUMERICOS.includes(campo);
    const condicaoSql = numerico ? `${campo} = ?` : `LOWER(${campo}) LIKE LOWER(?)`;
    const valorConsulta = numerico ? Number(valor) : `%${valor}%`;

    const encontrados = db.prepare(`SELECT * FROM palestrantes WHERE ${condicaoSql} ORDER BY id`).all(valorConsulta);
    return res.json(encontrados);
  }

  const condicoes = [];
  const params = [];

  if (trilha) {
    condicoes.push('LOWER(trilha) = LOWER(?)');
    params.push(trilha);
  }

  if (nivel) {
    condicoes.push('LOWER(nivel) = LOWER(?)');
    params.push(nivel);
  }

  if (dia) {
    condicoes.push('dia = ?');
    params.push(Number(dia));
  }

  const whereSql = condicoes.length ? `WHERE ${condicoes.join(' AND ')}` : '';
  res.json(db.prepare(`SELECT * FROM palestrantes ${whereSql} ORDER BY id`).all(...params));
});

app.get('/api/palestrantes/:id', (req, res) => {
  const palestrante = db.prepare('SELECT * FROM palestrantes WHERE id = ?').get(req.params.id);
  if (!palestrante) return res.status(404).json({ erro: 'Palestrante não encontrado' });
  res.json(palestrante);
});

const CAMPOS_OBRIGATORIOS = ['nome', 'cargo', 'empresa', 'foto', 'bio', 'temaPalestra', 'trilha', 'nivel', 'dia', 'horario'];

function validarCorpo(body) {
  const faltando = CAMPOS_OBRIGATORIOS.filter(c => body[c] === undefined || body[c] === null || body[c] === '');
  return faltando.length ? `Campos obrigatórios: ${CAMPOS_OBRIGATORIOS.join(', ')}` : null;
}

app.post('/api/palestrantes', (req, res) => {
  const erro = validarCorpo(req.body);
  if (erro) return res.status(400).json({ erro });

  const { nome, cargo, empresa, foto, bio, temaPalestra, trilha, nivel, dia, horario } = req.body;
  const info = db.prepare(`
    INSERT INTO palestrantes (nome, cargo, empresa, foto, bio, temaPalestra, trilha, nivel, dia, horario)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(nome, cargo, empresa, foto, bio, temaPalestra, trilha, nivel, Number(dia), horario);

  const novo = db.prepare('SELECT * FROM palestrantes WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json(novo);
});

app.put('/api/palestrantes/:id', (req, res) => {
  const existente = db.prepare('SELECT * FROM palestrantes WHERE id = ?').get(req.params.id);
  if (!existente) return res.status(404).json({ erro: 'Palestrante não encontrado' });

  const erro = validarCorpo(req.body);
  if (erro) return res.status(400).json({ erro });

  const { nome, cargo, empresa, foto, bio, temaPalestra, trilha, nivel, dia, horario } = req.body;
  db.prepare(`
    UPDATE palestrantes
    SET nome = ?, cargo = ?, empresa = ?, foto = ?, bio = ?, temaPalestra = ?, trilha = ?, nivel = ?, dia = ?, horario = ?
    WHERE id = ?
  `).run(nome, cargo, empresa, foto, bio, temaPalestra, trilha, nivel, Number(dia), horario, existente.id);

  res.json(db.prepare('SELECT * FROM palestrantes WHERE id = ?').get(existente.id));
});

app.patch('/api/palestrantes/:id', (req, res) => {
  const existente = db.prepare('SELECT * FROM palestrantes WHERE id = ?').get(req.params.id);
  if (!existente) return res.status(404).json({ erro: 'Palestrante não encontrado' });

  const atualizado = { ...existente, ...req.body };
  db.prepare(`
    UPDATE palestrantes
    SET nome = ?, cargo = ?, empresa = ?, foto = ?, bio = ?, temaPalestra = ?, trilha = ?, nivel = ?, dia = ?, horario = ?
    WHERE id = ?
  `).run(
    atualizado.nome, atualizado.cargo, atualizado.empresa, atualizado.foto, atualizado.bio,
    atualizado.temaPalestra, atualizado.trilha, atualizado.nivel, Number(atualizado.dia), atualizado.horario,
    existente.id
  );

  res.json(db.prepare('SELECT * FROM palestrantes WHERE id = ?').get(existente.id));
});

app.delete('/api/palestrantes/:id', (req, res) => {
  const info = db.prepare('DELETE FROM palestrantes WHERE id = ?').run(req.params.id);
  if (info.changes === 0) return res.status(404).json({ erro: 'Palestrante não encontrado' });
  res.status(204).send();
});

const PERFIS_VALIDOS = ['Aluno', 'Professor', 'Administrador'];
const REGEX_CPF      = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
const REGEX_EMAIL    = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REGEX_SENHA    = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

function validarCadastro(body) {
  const { nomeCompleto, cpf, email, dataNascimento, senha, confirmarSenha, perfil } = body;
  const detalhes = {};

  if (!nomeCompleto || nomeCompleto.length < 5 || nomeCompleto.length > 100) {
    detalhes.nomeCompleto = 'Nome completo deve ter entre 5 e 100 caracteres';
  }
  if (!cpf || !REGEX_CPF.test(cpf)) {
    detalhes.cpf = 'CPF deve estar no formato 000.000.000-00';
  }
  if (!email || !REGEX_EMAIL.test(email)) {
    detalhes.email = 'E-mail inválido';
  }
  if (!dataNascimento || isNaN(Date.parse(dataNascimento))) {
    detalhes.dataNascimento = 'Data de nascimento inválida';
  }
  if (!senha || !REGEX_SENHA.test(senha)) {
    detalhes.senha = 'Senha deve ter no mínimo 8 caracteres, com pelo menos uma letra maiúscula e um número';
  }
  if (!confirmarSenha) {
    detalhes.confirmarSenha = 'Confirmação de senha é obrigatória';
  } else if (senha !== confirmarSenha) {
    detalhes.confirmarSenha = 'As senhas não coincidem';
  }
  if (!perfil || !PERFIS_VALIDOS.includes(perfil)) {
    detalhes.perfil = `Perfil deve ser um de: ${PERFIS_VALIDOS.join(', ')}`;
  }

  return Object.keys(detalhes).length ? detalhes : null;
}

function omitirSenha(usuario) {
  const { senha, ...resto } = usuario;
  return resto;
}

app.get('/api/usuarios', (req, res) => {
  res.json(db.prepare('SELECT * FROM usuarios ORDER BY id').all().map(omitirSenha));
});

app.get('/api/usuarios/:id', (req, res) => {
  const usuario = db.prepare('SELECT * FROM usuarios WHERE id = ?').get(req.params.id);
  if (!usuario) return res.status(404).json({ erro: 'Usuário não encontrado' });
  res.json(omitirSenha(usuario));
});

app.post('/api/usuarios', (req, res) => {
  const detalhes = validarCadastro(req.body);
  if (detalhes) return res.status(400).json({ erro: 'Dados inválidos', detalhes });

  const { nomeCompleto, cpf, email, dataNascimento, senha, perfil } = req.body;

  try {
    const info = db.prepare(`
      INSERT INTO usuarios (nomeCompleto, cpf, email, dataNascimento, senha, perfil)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(nomeCompleto, cpf, email, dataNascimento, senha, perfil);

    const novo = db.prepare('SELECT * FROM usuarios WHERE id = ?').get(info.lastInsertRowid);
    res.status(201).json(omitirSenha(novo));
  } catch (err) {
    if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return res.status(409).json({ erro: 'E-mail já cadastrado' });
    }
    throw err;
  }
});

function validarExperiencia(exp) {
  const erros = {};

  if (!exp || typeof exp !== 'object') return { _: 'Experiência inválida' };
  if (!exp.empresa) erros.empresa = 'Empresa é obrigatória';
  if (!exp.cargo) erros.cargo = 'Cargo é obrigatório';

  const anoInicio = Number(exp.anoInicio);
  if (exp.anoInicio === undefined || exp.anoInicio === null || exp.anoInicio === '' || isNaN(anoInicio) || anoInicio < 1990) {
    erros.anoInicio = 'Ano de início deve ser um número a partir de 1990';
  }

  if (exp.anoFim !== undefined && exp.anoFim !== null && exp.anoFim !== '' && isNaN(Number(exp.anoFim))) {
    erros.anoFim = 'Ano de fim deve ser um número';
  }

  return Object.keys(erros).length ? erros : null;
}

function validarCurriculo(body) {
  const detalhes = {};

  if (!body.empresa) detalhes.empresa = 'Empresa é obrigatória';

  if (!Array.isArray(body.experiencias) || body.experiencias.length === 0) {
    detalhes.experiencias = 'Inclua ao menos uma experiência';
  } else {
    body.experiencias.forEach((exp, i) => {
      const errosExp = validarExperiencia(exp);
      if (errosExp) detalhes[`experiencias[${i}]`] = errosExp;
    });
  }

  return Object.keys(detalhes).length ? detalhes : null;
}

function carregarExperiencias(curriculo) {
  const experiencias = db.prepare(
    'SELECT id, empresa, cargo, anoInicio, anoFim FROM experiencias WHERE curriculoId = ? ORDER BY id'
  ).all(curriculo.id);
  return { ...curriculo, experiencias };
}

app.get('/api/curriculos', (req, res) => {
  const curriculos = db.prepare('SELECT * FROM curriculos ORDER BY id').all().map(carregarExperiencias);
  res.json(curriculos);
});

app.get('/api/curriculos/:id', (req, res) => {
  const curriculo = db.prepare('SELECT * FROM curriculos WHERE id = ?').get(req.params.id);
  if (!curriculo) return res.status(404).json({ erro: 'Currículo não encontrado' });
  res.json(carregarExperiencias(curriculo));
});

app.post('/api/curriculos', (req, res) => {
  const detalhes = validarCurriculo(req.body);
  if (detalhes) return res.status(400).json({ erro: 'Dados inválidos', detalhes });

  const { empresa, experiencias } = req.body;

  const criarCurriculo = db.transaction(() => {
    const info = db.prepare('INSERT INTO curriculos (empresa) VALUES (?)').run(empresa);
    const curriculoId = info.lastInsertRowid;

    const inserirExperiencia = db.prepare(`
      INSERT INTO experiencias (curriculoId, empresa, cargo, anoInicio, anoFim)
      VALUES (?, ?, ?, ?, ?)
    `);

    experiencias.forEach(exp => {
      const anoFim = exp.anoFim !== undefined && exp.anoFim !== null && exp.anoFim !== '' ? Number(exp.anoFim) : null;
      inserirExperiencia.run(curriculoId, exp.empresa, exp.cargo, Number(exp.anoInicio), anoFim);
    });

    return curriculoId;
  });

  const curriculoId = criarCurriculo();
  const novo = db.prepare('SELECT * FROM curriculos WHERE id = ?').get(curriculoId);
  res.status(201).json(carregarExperiencias(novo));
});

app.use((req, res) => {
  res.status(404).json({
    erro: `Rota não encontrada: ${req.method} ${req.originalUrl}`,
  });
});

app.listen(PORT, () => {
  console.log(`\n🚀 Backend Angular Conf 2026 — Atividades Práticas`);
  console.log(`   Rodando em: http://localhost:${PORT}`);
  console.log(`\n📦 Recursos disponíveis:`);
  console.log(`   Palestrantes  →  http://localhost:${PORT}/api/palestrantes`);
  console.log(`   Usuários      →  http://localhost:${PORT}/api/usuarios`);
  console.log(`   Currículos    →  http://localhost:${PORT}/api/curriculos`);
  console.log(`\n💾 Dados persistidos em data.sqlite\n`);
});
