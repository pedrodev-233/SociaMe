# SociaMe frontend

Frontend React + Vite publicado no Vercel.

## Desenvolvimento local

```powershell
npm install
npm run dev
```

Sem `VITE_API_BASE_URL`, o Vite usa `/api` no desenvolvimento local e o proxy definido em `vite.config.js` encaminha para `http://localhost:8000`.

## Deploy no Vercel

1. Importe o repositório no Vercel.
2. Em **Root Directory**, selecione `SociaMe/frontend/frontend`.
3. Em **Framework Preset**, selecione **Vite**.
4. Em **Build Command**, use `npm run build`.
5. Em **Output Directory**, use `dist`.
6. Opcionalmente, em **Environment Variables**, crie uma variável para substituir o backend padrão:

```text
VITE_API_BASE_URL=https://sociame.onrender.com
```

O build de produção usa `https://sociame.onrender.com` automaticamente quando essa variável não existe. Configure a variável apenas quando quiser apontar o frontend para outro backend.

7. Faça o deploy.

O arquivo `vercel.json` mantém o `BrowserRouter` funcionando ao recarregar rotas como `/feed`, `/profile` e `/usuarios/:username`.

## Backend

O backend publicado é `https://sociame.onrender.com`. As rotas Django atuais estão na raiz, então a variável acima não deve terminar com `/api`.

Para autenticação por sessão funcionar entre Vercel e Render, o backend também precisa permitir o domínio do frontend no CORS e usar cookies compatíveis com cross-site. Quando `DEBUG=False`, o settings usa `SameSite=None; Secure` por padrão, mas variáveis de ambiente podem substituir esses valores. No Render, confirme que `SESSION_COOKIE_SAMESITE=None`, `SESSION_COOKIE_SECURE=True`, `CSRF_COOKIE_SAMESITE=None` e `CSRF_COOKIE_SECURE=True`. Cookies `Lax` não são enviados em requisições cross-site de `fetch` com `credentials: include`.

As fotos usam URLs `/media/...` retornadas pelo Django. O frontend converte essas URLs relativas para `https://sociame.onrender.com/media/...`. O backend precisa servir esse armazenamento em produção; o `config.urls` atual só serve mídia quando `DEBUG=True`.
