// Endereço próprio fundido no Painel Médico Unificado (26/12/2026, ordem do Iago).
// Só a abertura de página pelo endereço antigo é redirecionada. API, arquivos, entrada com senha e o acesso feito pelo painel seguem iguais.
// ?original=1 abre a página antiga. Para desfazer: voltar o módulo principal para principal.js.
import * as M from "./principal.js";
export * from "./principal.js";
const PAINEL="https://unificado-pediatria.sites-pediatria.workers.dev/laboratorioeradiografia";
const orig=M.default;
export default {...orig,async fetch(req,env,ctx){
  const u=new URL(req.url);
  if(u.hostname==="laboratorioeradiografia.sites-pediatria.workers.dev"&&(req.method==="GET"||req.method==="HEAD")&&!u.searchParams.has("original")&&!/^\/(api|signin|signout|callback|_next)/.test(u.pathname)){
    const d=req.headers.get("sec-fetch-dest"),pagina=d?d==="document":(u.pathname.endsWith("/")||/\.html$/.test(u.pathname));
    if(pagina)return new Response(null,{status:302,headers:{location:PAINEL+u.pathname+u.search,"cache-control":"no-store","vary":"sec-fetch-dest"}});
  }
  return orig.fetch(req,env,ctx);
}};
