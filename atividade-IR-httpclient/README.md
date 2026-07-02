# Backend Angular Conf 2026 — Atividades Práticas

Backend de apoio em Express + SQLite (better-sqlite3) usado nas atividades práticas do curso. Expõe os recursos `palestrantes`, `usuarios` e `curriculos`.

## Como rodar

```bash
npm install
npm run dev    # com nodemon, recarrega ao salvar
# ou
npm start      # sem recarregamento
```

O servidor sobe em `http://localhost:3001`. Os dados são persistidos em `data.sqlite`, criado automaticamente (com seed de palestrantes) na primeira execução.

CORS já está liberado para qualquer origem, então funciona direto com uma app Angular em `http://localhost:4200`.

## Rotas

### Palestrantes — `/api/palestrantes`

| Método | Rota                    | Descrição                                                                                                                                                       |
| ------ | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GET    | `/api/palestrantes`     | Lista todos. Filtros opcionais via query string: `?trilha=`, `?nivel=`, `?dia=`, ou `?campo=&valor=` (campo: `id`, `nome`, `empresa`, `trilha`, `nivel`, `dia`) |
| GET    | `/api/palestrantes/:id` | Busca um palestrante pelo id                                                                                                                                    |
| POST   | `/api/palestrantes`     | Cria um palestrante                                                                                                                                             |
| PUT    | `/api/palestrantes/:id` | Substitui um palestrante (todos os campos obrigatórios)                                                                                                         |
| PATCH  | `/api/palestrantes/:id` | Atualiza parcialmente um palestrante                                                                                                                            |
| DELETE | `/api/palestrantes/:id` | Remove um palestrante                                                                                                                                           |

Campos: `nome`, `cargo`, `empresa`, `foto`, `bio`, `temaPalestra`, `trilha`, `nivel`, `dia`, `horario`.

### Usuários — `/api/usuarios`

| Método | Rota                | Descrição                                           |
| ------ | ------------------- | --------------------------------------------------- |
| GET    | `/api/usuarios`     | Lista os cadastros realizados (sem o campo `senha`) |
| GET    | `/api/usuarios/:id` | Busca um usuário pelo id (sem o campo `senha`)      |
| POST   | `/api/usuarios`     | Cria um cadastro                                    |

Body do POST:

```json
{
  "nomeCompleto": "Maria da Silva",
  "cpf": "123.456.789-00",
  "email": "maria@exemplo.com",
  "dataNascimento": "2000-01-15",
  "senha": "Senha123",
  "confirmarSenha": "Senha123",
  "perfil": "Aluno"
}
```

Validações no servidor: `nomeCompleto` (5-100 caracteres), `cpf` no formato `000.000.000-00`, `email` válido, `dataNascimento` válida, `senha` com no mínimo 8 caracteres + 1 letra maiúscula + 1 número, `confirmarSenha` igual a `senha`, `perfil` em `Aluno`, `Professor` ou `Administrador`. Em caso de erro, a resposta é `400` com `{ erro, detalhes: { campo: mensagem } }`. E-mail repetido retorna `409`.

### Currículos — `/api/curriculos`

| Método | Rota                  | Descrição                                                  |
| ------ | --------------------- | ---------------------------------------------------------- |
| GET    | `/api/curriculos`     | Lista os currículos, cada um com sua lista de experiências |
| GET    | `/api/curriculos/:id` | Busca um currículo pelo id, com a lista de experiências    |
| POST   | `/api/curriculos`     | Cria um currículo com suas experiências                    |

Body do POST:

```json
{
  "empresa": "Empresa Atual LTDA",
  "experiencias": [
    {
      "empresa": "Empresa Antiga",
      "cargo": "Dev Jr",
      "anoInicio": 2018,
      "anoFim": 2020
    },
    {
      "empresa": "Empresa Intermediária",
      "cargo": "Dev Pleno",
      "anoInicio": 2020
    }
  ]
}
```

