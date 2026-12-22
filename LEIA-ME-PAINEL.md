# Painel único dos SiteGPTs — branch `painel-unico`

Cópia, fora do ChatGPT, da versão atual de cada SiteGPT estático (pacotes "Exportação GPT — andamento por SiteGPT", Drive, 21/12/2026), com a Aparência v4.5.

- `painel/<slug>/`: o `dist` original do site, sem nenhuma mudança de conteúdo. Única alteração: as tags `<script src=".../novo-design.js">` e `novo-tema.js` saem e entra `<script defer src="/ivac-aparencia.js" data-ivac-aparencia="4.5">` antes de `</body>`.
- `painel/ivac-aparencia.js`: Aparência v4.5 (mesma cópia de `main/sites/*/ivac-aparencia.js`).
- `painel/origem.json`: versão, commit e endereço original de cada site.

Servido pelo Worker `painel-sitegpts` (Cloudflare, plano gratuito). Este branch não altera o `main` nem os Workers que já estão no ar.
