# Sistema da Empresa — Frontend Web

Repositório exclusivo da interface **Frontend** do Sistema da Empresa (desacoplado da API).

## Estrutura Atual
- `index.html`: Interface atual em HTML/CSS/JS puro.
- `server.js`: Servidor estático Node/Express que injeta dinamicamente a URL da API via `/config.js`.
- `config.js`: Configuração padrão para desenvolvimento local.

## Deploy no Railway
1. Crie um repositório separado no GitHub e envie os arquivos desta pasta.
2. No Railway, clique em **New → GitHub Repo** e selecione este repositório do Frontend.
3. Em **Variables**, adicione:
   - `API_URL` = `https://url-do-seu-backend.up.railway.app` *(sem barra no final)*
4. Em **Settings → Networking**, clique em **Generate Domain** para gerar o link público do sistema.

## Migração Futura para Angular
Como o frontend já está isolado neste repositório e se comunica com o backend exclusivamente via HTTP (`API_URL`), quando você migrar para **Angular**, basta substituir o projeto desta pasta pela aplicação Angular e apontar `environment.prod.ts` para a mesma URL do backend.
