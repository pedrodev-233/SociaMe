# SociaMe frontend

Frontend React + Vite publicado no Vercel.

## Desenvolvimento local

```powershell
npm install
npm run dev
```

Sem `VITE_API_BASE_URL`, o Vite usa `/api` e o proxy local definido em `vite.config.js` encaminha para `http://localhost:8000`.

## Deploy no Vercel

1. Importe o repositório no Vercel.
2. Em **Root Directory**, selecione `SociaMe/frontend/frontend`.
3. Em **Framework Preset**, selecione **Vite**.
4. Em **Build Command**, use `npm run build`.
5. Em **Output Directory**, use `dist`.
6. Em **Environment Variables**, crie:

```text
VITE_API_BASE_URL=https://sociame.onrender.com
```

7. Faça o deploy.

O arquivo `vercel.json` mantém o `BrowserRouter` funcionando ao recarregar rotas como `/feed`, `/profile` e `/usuarios/:username`.

## Backend

O backend publicado é `https://sociame.onrender.com`. As rotas Django atuais estão na raiz, então a variável acima não deve terminar com `/api`.

Para autenticação por sessão funcionar entre Vercel e Render, o backend também precisa permitir o domínio do frontend no CORS e usar cookies compatíveis com cross-site. O projeto atual usa `SESSION_COOKIE_SAMESITE = 'Lax'`; cookies `Lax` não são enviados em requisições cross-site de `fetch` com `credentials: include`. Para produção cross-domain, revise o backend para usar `SameSite=None; Secure` e configure CORS/CSRF para o domínio do Vercel.

As fotos usam URLs `/media/...` retornadas pelo Django. O frontend converte essas URLs relativas para `https://sociame.onrender.com/media/...`. O backend precisa servir esse armazenamento em produção; o `config.urls` atual só serve mídia quando `DEBUG=True`.
