# servidores/ — reconstrução de 13/12/2026

A pasta `servidores/` do repositório `iagochaves3-cell/site-portal` foi perdida quando o repositório foi apagado e recriado em 12/12/2026 (commit único `ecddc29`). Nenhuma cópia dela existia no Google Drive nem nas sessões do Claude. Esta pasta foi refeita a partir do que está publicado na Cloudflare (conta `sites-pediatria.workers.dev`), somente por leitura, em 13/12/2026.

Nada foi alterado na Cloudflare nem no GitHub.

## O que é exato e o que é aproximado

| Parte | Grau de fidelidade |
|---|---|
| `workers/<nome>/*.js` | **Exato.** É o código implantado em cada um dos 41 Workers, módulo por módulo. O SHA-256 de cada arquivo confere com o calculado do lado da Cloudflare. |
| `workers/<nome>/config.json` | **Exato, sem segredos.** Data de compatibilidade, flags, vínculos (D1, KV, serviços, Durable Object, Workers AI) e variáveis de texto (`REPO`, `REF`, `SITE_NOME` etc.). Os valores dos segredos não são exportáveis e não estão aqui. |
| `inventario.csv` | Resumo dos 41 Workers: módulo principal, tamanho, `REPO`, `REF`, data de compatibilidade, última modificação e vínculos. |
| `conta.json` | Subdomínio da conta; não há domínios personalizados. |
| `src-extraido/<worker>/src/...` | **Aproximado.** Trechos recortados dos pacotes gerados pelo esbuild, pelos comentários `// src/...`. Os nomes internos e os `import`/`export` foram reescritos pelo empacotador, e o último trecho de cada pacote carrega o fechamento do pacote. Serve para leitura e para reconstruir o código-fonte à mão, não para compilar direto. |

## O que não pôde ser recuperado

- O LEIA-ME original de `servidores/` e qualquer outra documentação que estava lá.
- O código-fonte original não empacotado (`servidores/src`), os arquivos de configuração de implantação (wrangler), os scripts de montagem e os testes.
- O histórico de commits e os ramos `claude/*`.
- Os valores dos segredos. Nomes usados: `AI_RATE_LIMIT_SALT`, `IA_CHAVE_INTERNA`, `OPENAI_API_KEY`, `SEGREDO_SESSAO`, `SENHA_DE_ACESSO`, `WHATSAPP_DATA_KEY`. Continuam configurados na Cloudflare; para reimplantar, é preciso defini-los de novo ou manter os existentes.

## Mapa dos 41 Workers

- **Proxy do GitHub, modelo A (14):** anamnese-pediatrica, catalogo-pediatrico, drogas-cardiopapers, emergencia-uti, emergencias-e-terapeutica, infoswb, infusao-bic, neonatologia, orientacoes-aos-pais, portal, preservar-codespaces, receitapediago, reidratacao, terapeuticas. Mesmo `worker.js`; cada um lê `raw.githubusercontent.com/<REPO>/<REF>`.
- **Proxy do GitHub, modelo B (11):** briefings-diarios, bulario, estudo-continuado, farmacologia-pediatrica, folha-de-parada, medicacoes-anvisa, medicacoes-pediatricas, pediatric-flow-cdss, scores-clinicos, soroterapia-pediatrica, ventilacao-mecanica. Igual ao A, com mais tipos de arquivo (xlsx, docx, gz) e outra ordem no tratamento de pastas.
- **Proxy próprio (2):** prescricao-pediatrica-segura e receita-ped.
- **Sites com servidor próprio (7):** abordagem-clinica, atlas-preservacao, dermatologia, guideliness, laboratorioeradiografia, prescricao-integral, revisao-pediatrica-continua. Módulo `principal.js` (igual nos sete: decide entre a chave da OpenAI do proprietário e a IA alternativa) + `worker.js` (adaptador + código original do site, empacotado).
- **Acesso (1):** acesso-sites. Sessão por senha do proprietário; usado pelos sete acima por ligação interna.
- **IA alternativa (1):** ia-sites. Workers AI + Durable Object `TrabalhoIA`.
- **Unificados (5, criados em 12/12/2026):** unificado-emergencia, unificado-especialidades, unificado-prescricao, unificado-protocolos, unificado-referencia. Leem o GitHub direto, sob `/<slug>/`, sem depender dos Workers originais.

Os 23 Workers que apontam para `main/sites/<pasta>` do site-portal têm a pasta correspondente no repositório recriado (`ecddc29`), conferido em 13/12/2026.

## Origem

Leitura feita pela API da Cloudflare em 13/12/2026, por volta de 17h15 UTC. Workers modificados por último entre 12/11/2026 e 12/12/2026.
