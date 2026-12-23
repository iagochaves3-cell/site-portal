/* IVAC Aparência v4.5 — Fusão Galeria v5 (431 identidades) + Duet final (adaptações visuais nativas).
   Somente camada visual: não altera HTML, textos, campos, IDs, scripts de cálculo nem a ordem das caixas.
   Biblioteca: coleção vigente do Canva (231 referências públicas + 4 designs da conta, 23/12/2026); a Galeria v5 (431) deixou de ser vigente. As paletas do Novo Tema continuam cores, não designs.
   Instalação: <script defer src="/ivac-aparencia.js"></script> (ou substitua o conteúdo de novo-design.js). */
(() => {
  "use strict";
  if (window.__ivacAparencia) return;
  const VERSAO = 2;
  const MODELOS = [ // Coleção vigente (23/12/2026): catálogo público do Canva (231) + 4 designs da conta do titular. Aditiva; a Galeria v5 (431) deixou de ser vigente.
    ["canva-EAFEuS1yl-Y", "Site de Portfólio Fotografia Experimental Claro Preto Cinza", "Canva · websites · editorial", "f0eeebfcfcfb26241c5d57466f633effffffc4c2bd", "19171326231defeeebc6c1b3cdc0981111114e4d49", 5, 3, 70, 14, 2, 0, 0, 0, 0],
    ["canva-EAG9xI4gKI0", "Site de Hotel com Estilo Elegante e Minimalista em Marrom Bege e Azul-Claro", "Canva · websites · botanico", "f3f1e8fdfcfb2b2817645e4071683cffffffc7c5ba", "1c1a10292619efefebc6c3b3cdc498111111514f47", 6, 11, 70, 16, 0, 0, 0, 0, 0],
    ["canva-EAFEt8wmXb8", "Site de Portfólio Design Gráfico - Design Minimalista Clássico Escuro Preto e Branco", "Canva · websites · editorial", "f3ece7fdfcfb2d20166450407d5231ffffffc7bfb9", "1c1510292019efedebc6bcb3d4af91111111514b47", 5, 3, 70, 18, 2, 0, 0, 0, 0],
    ["canva-EAFDG9w71vg", "Site de Lançamento de Beleza Fotográfico Creme e Marrom", "Canva · websites · editorial", "f2efe9fdfcfb2a24196458406f5f3effffffc6c2bb", "1b1810292419efeeebc6c0b3cdbc98111111504e47", 5, 3, 70, 14, 2, 0, 0, 0, 0],
    ["canva-EAG9Ae6i-Ks", "Site de Portfólio com Estilo Moderno em Bege Cáqui e Preto", "Canva · websites · editorial", "e9eef2fbfcfd1923294055643e5c6fffffffbbc1c6", "10171b192329ebeeefb3bfc698b8cd111111474d50", 5, 3, 70, 16, 2, 0, 0, 0, 0],
    ["canva-EAFEu5vfa4o", "Site de fotografia em Geral Curadoria Editorial Bege Marrom", "Canva · websites · editorial", "f2eee8fdfcfb2b22186454406f5a3effffffc6c1ba", "1c1610292219efedebc6beb3cdb698111111514c47", 5, 3, 70, 18, 2, 0, 0, 0, 0],
    ["canva-EAFEpMHKe8M", "Site de Portfólio Fotografia Minimalista Moderno Neutro Quente Bege Dourado Marrom", "Canva · websites · editorial", "f3f0e7fdfcfb2923196456406f5d3effffffc7c3ba", "1c1910292519efeeebc6bfb3cdba98111111514e47", 5, 3, 70, 14, 2, 0, 0, 0, 0],
    ["canva-EAG9CByZBjU", "Site de Tecnologia em Estilo Verde Neon Verde Escuro Preto e Branco", "Canva · websites · tecnologia", "e7f0f3fbfcfd16262d4059642e6780ffffffb9c4c7", "10181c192429ebeeefb3c0c68ec1d7111111474e51", 13, 8, 70, 16, 4, 0, 0, 0, 0],
    ["canva-EAGX32c2oqI", "Site de Portfólio Criativo Estilo Luxo Minimalista em Creme Verde Marrom", "Canva · websites · editorial", "f1efe9fcfcfb27231b6156426f5d3effffffc5c2bc", "1a181128251aefeeebc6bfb3cdb9981111114f4e48", 5, 3, 70, 18, 2, 0, 0, 0, 0],
    ["canva-EAG4ZNKJf0E", "Site de Promoção de Produtos/Serviços Estilo Equilíbrio Suave em Bege Marrom", "Canva · websites · neutro", "f3ece7fdfcfb2d20166450407d5231ffffffc7bfb9", "1c1510292019efedebc6bcb3d4af91111111514b47", 1, 2, 70, 14, 0, 0, 0, 0, 0],
    ["canva-EAFEvHqnbPo", "Site Empresarial Aplicativo de Tecnologia Ousado Roxo e Azul-escuro", "Canva · websites · tecnologia", "e8eff3fbfcfd17252c4058643c6172ffffffbac3c7", "10181c192429ebeeefb3c0c698bdcd111111474e51", 13, 8, 70, 16, 4, 0, 0, 0, 0],
    ["canva-EAG8oog7yJg", "Site de Tecnologia com Estilo Gradiente Moderno em Roxo Rosa e Preto", "Canva · websites · tecnologia", "e7f1f3fbfcfd16282d405d64336d7affffffb9c5c7", "10191c192629ebeeefb3c3c693c6d2111111474e51", 13, 8, 70, 18, 4, 0, 0, 0, 0],
    ["canva-EAFEuKDLlbI", "Site de Portfólio Modelagem Experimental Neutro Quente Amarelo Pastel Laranja Vivo Bege", "Canva · websites · editorial", "f0efeafcfcfb26241c5e58456f633effffffc4c2bd", "19171226241cefeeebc6c1b3cdc0981111114e4d48", 5, 3, 70, 14, 2, 0, 0, 0, 0],
    ["canva-EAGYZuMk9FY", "Site Bege e Vermelho de Empresa de Mentoria Estilo Minimalista", "Canva · websites · profissional", "e9eff2fbfcfd1924294058643e5f6fffffffbbc2c6", "10171b192429ebeeefb3c0c698bbcd111111474d50", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAFEuwTXVJU", "Site de Casamento Convite de Casamento Floral Claro Marrom Bege", "Canva · websites · botanico", "f2f1e8fdfcfb2a29186462406f6d3effffffc6c5ba", "1b1b10292819efefebc6c5b3cdcb98111111505047", 6, 11, 70, 18, 0, 0, 0, 0, 0],
    ["canva-EAGYZsEMtq4", "Site Bege de Arquiteto Estilo Moderno Minimalista", "Canva · websites · arquitetura", "e9f0f1fbfcfc1a2628405d633e666fffffffbbc4c5", "11191a1a2628ebefefb3c3c698c3cd111111484e4f", 0, 7, 70, 14, 2, 0, 0, 0, 0],
    ["canva-EAFEu9LZtfE", "Site Pessoal Marketing Blocos Coloridos Verde-escuro Roxo", "Canva · websites · profissional", "ebefeffbfcfc1c252648585c3e676fffffffbdc3c3", "1317181d2425ebefefb3c3c698c5cd111111494d4e", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAFC615MOxE", "Site para Link na Bio Tecnologia e Jogos Escuro Simples Azul-escuro", "Canva · websites · tecnologia", "e7ecf3fbfcfd17212b4052643d5770ffffffb9bfc7", "10151c192029ebedefb3bdc698b3cd111111474b51", 13, 8, 70, 18, 4, 0, 0, 0, 0],
    ["canva-EAFhAwwQZbM", "Site para Link na Bio Fitness Simples Escuro Verde-escuro", "Canva · websites · energia", "f3efe7fdfcfb2d2516645740846529ffffffc7c3b9", "1c1810292419efeeebc6c0b3dbbf8a111111514e47", 3, 9, 70, 14, 4, 0, 0, 0, 0],
    ["canva-EAG86Fl7uic", "Site de Serviço de Comida e Restaurante com Estilo de Blocos Coloridos em Amarelo", "Canva · websites · neutro", "f3f0e7fdfcfb2923196456406f5d3effffffc7c3ba", "1c1910292519efeeebc6bfb3cdba98111111514e47", 1, 2, 70, 16, 0, 0, 0, 0, 0],
    ["canva-EAFDC9XPBgs", "Site Produto Beleza Lançamento Marrom", "Canva · websites · editorial", "f3ede7fdfcfb2c2116645140745539ffffffc7c0b9", "1c1510292119efedebc6bcb3cdb198111111514b47", 5, 3, 70, 18, 2, 0, 0, 0, 0],
    ["canva-EAFhCjRV3pU", "Site para link na bio imobiliária simples e claro em verde-claro", "Canva · websites · neutro", "f1efe9fcfcfb29251a645c406f643effffffc5c3bb", "1b181129251aefeeebc6c2b3cdc198111111504e48", 1, 2, 70, 14, 0, 0, 0, 0, 0],
    ["canva-EAFEvKMavy0", "Site de Casamento Convite de Casamento Aquarela Abstrata em Verde Pastel", "Canva · websites · botanico", "f2f2e9fdfdfb1c2621455e523e6f57ffffffc3c5bd", "1b1b10292919ebefedb3c6bd98cdb21111114f5047", 6, 11, 70, 16, 0, 0, 0, 0, 0],
    ["canva-EAFhAyD_cGg", "Site de Academia Fitness Neons Dinâmicos Preto Branco Vermelho", "Canva · websites · energia", "e7eff3fbfcfd16242d40566430617effffffb9c2c7", "10171c192329ebeeefb3bfc690bbd5111111474d51", 3, 9, 70, 18, 4, 0, 0, 0, 0],
    ["canva-EAG85cJ25aE", "Site de Beleza com Estilo Minimalista e Elegante em Rosa-Claro e Rosa-Escuro", "Canva · websites · editorial", "f0eeebfcfcfb26241c5d57466f633effffffc4c2bd", "19171326231defeeebc6c1b3cdc0981111114e4d49", 5, 3, 70, 14, 2, 0, 0, 0, 0],
    ["canva-EAFQ5QUVA0I", "Site de Comunicação Interna Redondo e Amigável Vermelho Laranja Roxo", "Canva · websites · neutro", "efeeebfcfcfb26231c5c56486f613effffffc3c1bd", "18171325231defeeebc6c1b3cdbe981111114e4d49", 1, 2, 70, 16, 0, 0, 0, 0, 0],
    ["canva-EAFEu1BTb0s", "Site Pessoal Blogueiro Simples e Elegante Bege-Claro", "Canva · websites · neutro", "f3ede7fdfcfb2d2116645140785635ffffffc7c0b9", "1c1610292119efedebc6bcb3d0b295111111514c47", 1, 2, 70, 18, 0, 0, 0, 0, 0],
    ["canva-EAG9Sd5nfOo", "Site de Portfólio com Estilo Minimalista em Preto Branco e Cinza", "Canva · websites · editorial", "f3ece7fdfcfb2d20166450407d5231ffffffc7bfb9", "1c1510292019efedebc6bcb3d4af91111111514b47", 5, 3, 70, 14, 2, 0, 0, 0, 0],
    ["canva-EAFEuRObWGA", "Site de Portfólio Design Gráfico - Design Minimalista Clássico Neutro Quente Marrom-escuro", "Canva · websites · editorial", "f2efe9fdfcfb2a24196458406f5f3effffffc6c2bb", "1b1810292419efeeebc6c0b3cdbc98111111504e47", 5, 3, 70, 16, 2, 0, 0, 0, 0],
    ["canva-EAFhCNX0gk0", "Site de Fitness Estilo Gradiente Marrom-escuro Rosa-neon", "Canva · websites · energia", "ebefeffbfcfc1c252648585c3e676fffffffbdc3c3", "1317181d2425ebefefb3c3c698c5cd111111494d4e", 3, 9, 70, 18, 4, 0, 0, 0, 0],
    ["canva-EAFEut7Ggo8", "Site de Portfólio Design de Interiores Arquitetura Minimalista Moderno Claro Preto Branco", "Canva · websites · arquitetura", "ecefeefcfcfc1c2625495a573e6f67ffffffbec3c2", "1418171e2423ebefefb3c6c398cdc51111114a4e4d", 0, 7, 70, 14, 2, 0, 0, 0, 0],
    ["canva-EAFC9_Yfhxs", "Website Serviço de Contabilidade Fotográfico Preto e Branco", "Canva · websites · editorial", "e9eef2fbfcfd1923294055643e5c6fffffffbbc1c6", "10171b192329ebeeefb3bfc698b8cd111111474d50", 5, 3, 70, 16, 2, 0, 0, 0, 0],
    ["canva-EAG8oiGjigQ", "Site de Contabilidade com Estilo Corporativo Moderno em Preto e Branco", "Canva · websites · profissional", "ebf0ecfbfcfc1c242647575c3e646fffffffbdc3c0", "1219141c261febeeefb3c2c698c1cd111111484e4b", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAFEuAfx1Ic", "Site de Portfólio Modelagem Experimental Escuro Branco Preto", "Canva · websites · editorial", "f2eee8fdfcfb2b22186454406f5a3effffffc6c1ba", "1c1610292219efedebc6beb3cdb698111111514c47", 5, 3, 70, 14, 2, 0, 0, 0, 0],
    ["canva-EAG3-S-cZMQ", "Site de Estilo de Vida em Estilo Reality Warp em Verde Preto e Amarelo", "Canva · websites · neutro", "f3ede7fdfcfb2d21166451407b5532ffffffc7c0b9", "1c1510292119efedebc6bcb3d3b192111111514b47", 1, 2, 70, 16, 0, 0, 0, 0, 0],
    ["canva-EAFQ5qiI8x0", "Site de Loja de Cosméticos Blocos Coloridos Rosa Creme", "Canva · websites · neutro", "f3ece7fdfcfb2d20166450407d5231ffffffc7bfb9", "1c1510292019efedebc6bcb3d4af91111111514b47", 1, 2, 70, 18, 0, 0, 0, 0, 0],
    ["canva-EAFEt2VzjBc", "Site de Portfólio Ilustração - Design Minimalista Clássico Claro Preto Branco", "Canva · websites · editorial", "f3f0e7fdfcfb2923196456406f5d3effffffc7c3ba", "1c1910292519efeeebc6bfb3cdba98111111514e47", 5, 3, 70, 14, 2, 0, 0, 0, 0],
    ["canva-EAFDBQ6q-K4", "Site de Serviço Fitness Fotográfico Amarelo Vivo e Preto", "Canva · websites · energia", "f3ebe7fdfbfb2d1e16644c40884825ffffffc7beb9", "1c1410291f19efedebc6bab3dea687111111514a47", 3, 9, 70, 16, 4, 0, 0, 0, 0],
    ["canva-EAFEvEw1it0", "Site de Casamento Íntimo Floral Verde Vermelho-claro", "Canva · websites · botanico", "f3f0e7fdfcfb2924196458406f5f3effffffc7c3ba", "1c1810292519efeeebc6c0b3cdbc98111111514e47", 6, 11, 70, 18, 0, 0, 0, 0, 0],
    ["canva-EAFC8Z2pdLY", "Site de Comércio Varejista Tecnologia e Gaming Gradiente Verde-azulado Branco Preto", "Canva · websites · tecnologia", "e8f2f2fbfdfd18222a4054643e5a6fffffffbac4c6", "101c1b192928ebedefb3bec698b6cd111111475050", 13, 8, 70, 14, 4, 0, 0, 0, 0],
    ["canva-EAG9ABYXNBs", "Site de Hotel em Estilo Verde Escuro Rosa Claro e Bege", "Canva · websites · botanico", "f3efe7fdfcfb2d2416645640755f39ffffffc7c2b9", "1c1810292419efeeebc6bfb3cdb998111111514e47", 6, 11, 70, 16, 0, 0, 0, 0, 0],
    ["canva-EAGgB2_0xXA", "Site de Portfólio Pessoal com Estilo Minimalista Profissional em Negrito em Bege Preto e C", "Canva · websites · editorial", "f1efe9fcfcfb27231b6156426f5d3effffffc5c2bc", "1a181128251aefeeebc6bfb3cdb9981111114f4e48", 5, 3, 70, 18, 2, 0, 0, 0, 0],
    ["canva-EAFDHBvtBEo", "Site de Portfólio de Fotografia Preto", "Canva · websites · editorial", "f0efeafcfcfb26241c5e58456f633effffffc4c2bd", "19171226241cefeeebc6c1b3cdc0981111114e4d48", 5, 3, 70, 14, 2, 0, 0, 0, 0],
    ["canva-EAFEqMZ7i4w", "Site de Portfólio de Arte Tradicional Experimental Escuro Preto Azul Marfim", "Canva · websites · editorial", "f3ede7fdfcfb2c2116645140745539ffffffc7c0b9", "1c1510292119efedebc6bcb3cdb198111111514b47", 5, 3, 70, 16, 2, 0, 0, 0, 0],
    ["canva-EAFEo3G1uH8", "Site de Portfólio Desenho industrial - Branding Clássico Minimalista Branco Cinza Preto Cl", "Canva · websites · editorial", "f0eeebfcfcfb26241c5d57466f633effffffc4c2bd", "19171326231defeeebc6c1b3cdc0981111114e4d49", 5, 3, 70, 18, 2, 0, 0, 0, 0],
    ["canva-EAG8u5Y_fFI", "Site de Gastronomia e Restaurantes no Estilo Preto e Bege", "Canva · websites · neutro", "f3f0e7fdfcfb2923196456406f5d3effffffc7c3ba", "1c1910292519efeeebc6bfb3cdba98111111514e47", 1, 2, 70, 14, 0, 0, 0, 0, 0],
    ["canva-EAGrT0NzYAM", "White Beige and Brown Simple Minimalist Clean Final Project Presentation", "Canva · presentations · neutro", "f1efe9fcfcfb29251a645c406f643effffffc5c3bb", "1b181129251aefeeebc6c2b3cdc198111111504e48", 1, 2, 70, 16, 0, 0, 0, 0, 0],
    ["canva-EAFe6sQFEPU", "Cream Neutral Minimalist New Business Pitch Deck Presentation", "Canva · presentations · profissional", "e8eff3fbfcfd17252b4058643c5f71ffffffbac3c7", "10181c192429ebeeefb3c0c698bbcd111111474e51", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAG73U7UHDc", "Blue and White Modern Business Proposal Presentation", "Canva · presentations · profissional", "f0f0eafcfcfb1c2625465d5a3e6f6affffffc1c4bf", "19191227261cebefefb3c6c498cdc71111114e4e49", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAGumw_v_CU", "Blue and Beige Simple Project Proposal Presentation", "Canva · presentations · profissional", "f3efe7fdfcfb2d2516645740846529ffffffc7c3b9", "1c1810292419efeeebc6c0b3dbbf8a111111514e47", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAG2HqgKuIM", "Dark Blue Gradient Modern Professional Presentation", "Canva · presentations · profissional", "f1f0eafcfcfb26251c5d5a466f693effffffc4c3bd", "1a191227261befefebc6c4b3cdc7981111114f4e48", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAF6TC7QopA", "White Blue Simple Modern Enhancing Sales Strategy Presentation", "Canva · presentations · neutro", "efeeebfcfcfb26231c5c56486f613effffffc3c1bd", "18171325231defeeebc6c1b3cdbe981111114e4d49", 1, 2, 70, 14, 0, 0, 0, 0, 0],
    ["canva-EAGmiGsTRI8", "Almost White and Black Simple Professional Personal Portfolio Presentation", "Canva · presentations · editorial", "f3ece7fdfcfb2d20166450407d5231ffffffc7bfb9", "1c1510292019efedebc6bcb3d4af91111111514b47", 5, 3, 70, 16, 2, 0, 0, 0, 0],
    ["canva-EAEg2INswW8", "Black and Orange Dark Simple and Straightforward Gym Business Meeting Visual Charts Presen", "Canva · presentations · energia", "f3efe7fdfcfb2d2516645740846529ffffffc7c3b9", "1c1810292419efeeebc6c0b3dbbf8a111111514e47", 3, 9, 70, 18, 4, 0, 0, 0, 0],
    ["canva-EAEa8veDXKM", "Burnt Orange and White Bold Simple Presentation", "Canva · presentations · energia", "e7eff3fbfcfd16242d40566430617effffffb9c2c7", "10171c192329ebeeefb3bfc690bbd5111111474d51", 3, 9, 70, 14, 4, 0, 0, 0, 0],
    ["canva-EAHUh_rP8q4", "Blue and White Simple Minimalist Project Proposal Presentation", "Canva · presentations · profissional", "f0efeafcfcfb26241c5e58456f633effffffc4c2bd", "19171226241cefeeebc6c1b3cdc0981111114e4d48", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHQV9o2fCc", "Pink and White Elegant About Me Presentation", "Canva · presentations · neutro", "f3ede7fdfcfb2d2116645140785635ffffffc7c0b9", "1c1610292119efedebc6bcb3d0b295111111514c47", 1, 2, 70, 18, 0, 0, 0, 0, 0],
    ["canva-EAFbWcD5qZQ", "Blue & white company profile presentation", "Canva · presentations · neutro", "f3ede7fdfcfb2d21166451407b5532ffffffc7c0b9", "1c1510292119efedebc6bcb3d3b192111111514b47", 1, 2, 70, 14, 0, 0, 0, 0, 0],
    ["canva-EAGoF9l7UEc", "Colorful Stain Watercolor Presentation", "Canva · presentations · botanico", "f3f0e7fdfcfb2d2416645640765e37ffffffc7c3b9", "1c1910292519efeeebc6bfb3cfb996111111514e47", 6, 11, 70, 16, 0, 0, 0, 0, 0],
    ["canva-EAGRuV6y09E", "Pink Colorful Pastel Cute Playful Project Presentation", "Canva · presentations · pediatrico", "f3ebe7fdfbfb2d1c16644a4080452dffffffc7bdb9", "1c1310291e19efecebc6b9b3d7a38e111111514947", 10, 10, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAGKjjGyKmU", "Pink Maroon Minimalist Aesthetic Simple Presentation", "Canva · presentations · neutro", "f3ece7fdfcfb2d20166450407d5231ffffffc7bfb9", "1c1510292019efedebc6bcb3d4af91111111514b47", 1, 2, 70, 14, 0, 0, 0, 0, 0],
    ["canva-EAG6hr2poeY", "Black and White Minimalist Pitch Deck Presentation", "Canva · presentations · profissional", "e9eef2fbfcfd1923294055643e5c6fffffffbbc1c6", "10171b192329ebeeefb3bfc698b8cd111111474d50", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAGhSq2-EZk", "Green Beige Vintage Classic Presentation", "Canva · presentations · botanico", "f3ede7fdfcfb2d21166451407b5532ffffffc7c0b9", "1c1510292119efedebc6bcb3d3b192111111514b47", 6, 11, 70, 18, 0, 0, 0, 0, 0],
    ["canva-EAErRgcKJWw", "Peach and Green Organic Shapes Meditation Workshop Webinar Keynote Presentation", "Canva · presentations · abstrato", "f3ede7fdfcfb2d21166451407b5532ffffffc7c0b9", "1c1510292119efedebc6bcb3d3b192111111514b47", 7, 1, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAEbaJYzSRo", "White Light Simple Presentation", "Canva · presentations · neutro", "f3f0e7fdfcfb2923196456406f5d3effffffc7c3ba", "1c1910292519efeeebc6bfb3cdba98111111514e47", 1, 2, 70, 16, 0, 0, 0, 0, 0],
    ["canva-EAGdog94Z9s", "Grey Bold Minimalist Project Proposal Presentation", "Canva · presentations · energia", "ebefeffbfcfc1c252648585c3e676fffffffbdc3c3", "1317181d2425ebefefb3c3c698c5cd111111494d4e", 3, 9, 70, 18, 4, 0, 0, 0, 0],
    ["canva-EAGXCioBudA", "Modern Minimalist Design Studio Creative Brief Presentation", "Canva · presentations · neutro", "f1efe9fcfcfb29251a645c406f643effffffc5c3bb", "1b181129251aefeeebc6c2b3cdc198111111504e48", 1, 2, 70, 14, 0, 0, 0, 0, 0],
    ["canva-EAEbn-WaPUM", "Black Dark Simple Presentation", "Canva · presentations · neutro", "efeeebfcfcfb26231c5c56486f613effffffc3c1bd", "18171325231defeeebc6c1b3cdbe981111114e4d49", 1, 2, 70, 16, 0, 0, 0, 0, 0],
    ["canva-EAGxtAIvkGA", "Red and Pink Bold Pitch Deck Presentation", "Canva · presentations · energia", "f3ebe7fdfbfb2d1e16644c40884825ffffffc7beb9", "1c1410291f19efedebc6bab3dea687111111514a47", 3, 9, 70, 18, 4, 0, 0, 0, 0],
    ["canva-EAGliTXiui4", "Black and White Simple Minimalist Pitch Deck Marketing Presentation", "Canva · presentations · profissional", "e9eff2fbfcfd1924294058643e5f6fffffffbbc2c6", "10171b192429ebeeefb3c0c698bbcd111111474d50", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAGqwpf_JeA", "White Blue and Grey Modern Startup Pitch Deck Presentation", "Canva · presentations · tecnologia", "e7eff3fbfcfd16242d40566430617effffffb9c2c7", "10171c192329ebeeefb3bfc690bbd5111111474d51", 13, 8, 70, 16, 4, 0, 0, 0, 0],
    ["canva-EAFDFO9krR4", "Green Monochromatic Simple The Minimalist Presentation Template", "Canva · presentations · neutro", "f3ede7fdfcfb2d2116645140785635ffffffc7c0b9", "1c1610292119efedebc6bcb3d0b295111111514c47", 1, 2, 70, 18, 0, 0, 0, 0, 0],
    ["canva-EAHBzO_jqHI", "Pink and Purple Gradient Modern Creative Presentation", "Canva · presentations · abstrato", "e8eff2fbfcfd19262a405b643e636fffffffbac3c6", "10181c192529ebeeefb3c2c698c0cd111111474e51", 7, 1, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAGrLDwPJo0", "Black and Gray Minimalist Creative Portfolio Presentation", "Canva · presentations · editorial", "f2efe9fdfcfb2a24196458406f5f3effffffc6c2bb", "1b1810292419efeeebc6c0b3cdbc98111111504e47", 5, 3, 70, 16, 2, 0, 0, 0, 0],
    ["canva-EAGzadbxooM", "White Red and Black Simple Professional Minimalist Pitch Deck Company Presentation", "Canva · presentations · profissional", "ebefeffbfcfc1c252648585c3e676fffffffbdc3c3", "1317181d2425ebefefb3c3c698c5cd111111494d4e", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAFIcQySh5E", "Minimalist Beige Cream Brand Proposal Presentation", "Canva · presentations · profissional", "ebf0ecfbfcfc1c242647575c3e646fffffffbdc3c0", "1219141c261febeeefb3c2c698c1cd111111484e4b", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHO-5qKEHs", "Pink and White Minimalist Skincare Presentation", "Canva · presentations · editorial", "e9eef2fbfcfd1923294055643e5c6fffffffbbc1c6", "10171b192329ebeeefb3bfc698b8cd111111474d50", 5, 3, 70, 16, 2, 0, 0, 0, 0],
    ["canva-EAG2M81r-jM", "Green and Yellow Typographic Aesthetic Nature Presentation", "Canva · presentations · botanico", "f3f1e8fdfcfb2b2817645e4071683cffffffc7c5ba", "1c1a10292619efefebc6c3b3cdc498111111514f47", 6, 11, 70, 18, 0, 0, 0, 0, 0],
    ["canva-EAG5GVWF93c", "Gray and Black Modern Project History Presentation", "Canva · presentations · neutro", "f3ede7fdfcfb2d21166451407b5532ffffffc7c0b9", "1c1510292119efedebc6bcb3d3b192111111514b47", 1, 2, 70, 14, 0, 0, 0, 0, 0],
    ["canva-EAG7GPoaWrc", "Pink Minimalist Proposal Presentation", "Canva · presentations · profissional", "e8eff3fbfcfd17252b4058643c5f71ffffffbac3c7", "10181c192429ebeeefb3c0c698bbcd111111474e51", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHM_fHyi6M", "Red and White Typographic Creative Portfolio Presentation", "Canva · presentations · editorial", "f2eee8fdfcfb2b22186454406f5a3effffffc6c1ba", "1c1610292219efedebc6beb3cdb698111111514c47", 5, 3, 70, 18, 2, 0, 0, 0, 0],
    ["canva-EAG2aMIdur8", "Green and White Modern Simple Startup Pitch Deck Business Presentation", "Canva · presentations · tecnologia", "eff1e9fcfcfb1a24284158633e606fffffffc0c4bf", "181a1124281aebeeefb3c0c698bdcd1111114d4f48", 13, 8, 70, 14, 4, 0, 0, 0, 0],
    ["canva-EAHPhuZ8zRE", "Blue Pastel Watercolor Aesthetic Presentation", "Canva · presentations · botanico", "f2f1e8fdfcfb2a29186462406f6d3effffffc6c5ba", "1b1b10292819efefebc6c5b3cdcb98111111505047", 6, 11, 70, 16, 0, 0, 0, 0, 0],
    ["canva-EAFaYPfKRPU", "Beige and Black Minimalist Project Deck Presentation", "Canva · presentations · neutro", "f3ece7fdfcfb2d20166450407d5231ffffffc7bfb9", "1c1510292019efedebc6bcb3d4af91111111514b47", 1, 2, 70, 18, 0, 0, 0, 0, 0],
    ["canva-EAHMAY4A1vg", "Soft Color Psychology Slide Presentation Project Proposal", "Canva · presentations · profissional", "f0f0eafcfcfb1c2625465d5a3e6f6affffffc1c4bf", "19191227261cebefefb3c6c498cdc71111114e4e49", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHXfOTdKQc", "Blue and White Modern Winter Presentation", "Canva · presentations · neutro", "f3f0e7fdfcfb2923196456406f5d3effffffc7c3ba", "1c1910292519efeeebc6bfb3cdba98111111514e47", 1, 2, 70, 16, 0, 0, 0, 0, 0],
    ["canva-EAEbaPNU42E", "Purple White Simple Geometric Presentation", "Canva · presentations · abstrato", "f3ede7fdfcfb2d20166450407b5332ffffffc7c0b9", "1c1510292019efedebc6bcb3d3af92111111514b47", 7, 1, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAHKXlQWWlg", "Sage Green and Cream Minimalist Professional Simple Project Presentation", "Canva · presentations · profissional", "f3efe7fdfcfb2d2516645740846529ffffffc7c3b9", "1c1810292419efeeebc6c0b3dbbf8a111111514e47", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAE5yFLqOTw", "Orange White Diagonal Blocks Basic Simple Presentation", "Canva · presentations · energia", "f3efe7fdfcfb2d2516645740846529ffffffc7c3b9", "1c1810292419efeeebc6c0b3dbbf8a111111514e47", 3, 9, 70, 16, 4, 0, 0, 0, 0],
    ["canva-EAEbaOdBPTo", "Orange White Simple Gradient Presentation", "Canva · presentations · abstrato", "e7eff3fbfcfd16242d40566430617effffffb9c2c7", "10171c192329ebeeefb3bfc690bbd5111111474d51", 7, 1, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAEbaPnVVNg", "Cream Green Light Simple Presentation", "Canva · presentations · neutro", "f1efe9fcfcfb29251a645c406f643effffffc5c3bb", "1b181129251aefeeebc6c2b3cdc198111111504e48", 1, 2, 70, 14, 0, 0, 0, 0, 0],
    ["canva-EAHO2qLxyec", "Red Beige Vintage History Presentation", "Canva · presentations · botanico", "f2f2e9fdfdfb1c2621455e523e6f57ffffffc3c5bd", "1b1b10292919ebefedb3c6bd98cdb21111114f5047", 6, 11, 70, 16, 0, 0, 0, 0, 0],
    ["canva-EAHB7BSC8TM", "Brown and Beige Vintage Watercolor Creative Portfolio Presentation", "Canva · presentations · botanico", "f3f0e7fdfcfb2924196458406f5f3effffffc7c3ba", "1c1810292519efeeebc6c0b3cdbc98111111514e47", 6, 11, 70, 18, 0, 0, 0, 0, 0],
    ["canva-EAGYN97RYWQ", "Red and Beige Bold Modern Professional Business Pitch Deck Presentation", "Canva · presentations · energia", "e7eff3fbfcfd16242d40566430617effffffb9c2c7", "10171c192329ebeeefb3bfc690bbd5111111474d51", 3, 9, 70, 14, 4, 0, 0, 0, 0],
    ["canva-EAGYZ2ZUPGk", "Site Bege Marrom e Verde Neon de Empresa de Arquitetura Estilo Moderno Minimalista", "Canva · sites-interiores · arquitetura", "f1eee9fcfcfb2922196454406f5a3effffffc5c1bb", "1b1611292219efedebc6beb3cdb698111111504c48", 0, 7, 70, 16, 2, 0, 0, 0, 0],
    ["canva-EAFEun46z1Q", "Site de Portfólio Design de Interiores Arquitetura Minimalista Moderno Claro Marfim Preto", "Canva · sites-interiores · arquitetura", "efeeebfcfcfb26231c5c56486f613effffffc3c1bd", "18171325231defeeebc6c1b3cdbe981111114e4d49", 0, 7, 70, 18, 2, 0, 0, 0, 0],
    ["canva-EAFC994u6Tc", "Site Varejo Interiores Fotográfico Amarelo e Creme", "Canva · sites-interiores · arquitetura", "f3ede7fdfcfb2d20166450407b5332ffffffc7c0b9", "1c1510292019efedebc6bcb3d3af92111111514b47", 0, 7, 70, 14, 2, 0, 0, 0, 0],
    ["canva-EAGYZvnZXWI", "Site de Empresa de Decoração Estilo Minimalista", "Canva · sites-interiores · arquitetura", "f1f0eafcfcfb26251c5d5a466f693effffffc4c3bd", "1a191227261befefebc6c4b3cdc7981111114f4e48", 0, 7, 70, 16, 2, 0, 0, 0, 0],
    ["canva-EAFQ5IAjLaY", "Site de Empresa Corporativo Elegante Preto Laranja Branco", "Canva · sites-interiores · arquitetura", "ebefeffbfcfc1c252648585c3e676fffffffbdc3c3", "1317181d2425ebefefb3c3c698c5cd111111494d4e", 0, 7, 70, 18, 2, 0, 0, 0, 0],
    ["canva-EAGYZclU04o", "Site Bege Preto e Verde de Loja de Decoração Estilo Minimalista", "Canva · sites-interiores · arquitetura", "e9f0f1fbfcfc1a2628405d633e666fffffffbbc4c5", "11191a1a2628ebefefb3c3c698c3cd111111484e4f", 0, 7, 70, 14, 2, 0, 0, 0, 0],
    ["canva-EAGYZ-JgFcU", "Site Verde e Marrom de Empresa de Design de Interiores Estilo Moderno Elegante", "Canva · sites-interiores · arquitetura", "ecefeefcfcfc1c2625495a573e6f67ffffffbec3c2", "1418171e2423ebefefb3c6c398cdc51111114a4e4d", 0, 7, 70, 16, 2, 0, 0, 0, 0],
    ["canva-EAFEucCvZck", "Site de Portfólio Fotografia Minimalista Clássico Neutro Quente Laranja-pastel Preto", "Canva · sites-interiores · arquitetura", "f1eee9fcfcfb2922196454406f5a3effffffc5c1bb", "1b1611292219efedebc6beb3cdb698111111504c48", 0, 7, 70, 18, 2, 0, 0, 0, 0],
    ["canva-EAFEt3jbfX0", "Site de Portfólio Design de Interiores / Arquitetura Minimalista Clássico Escuro Marfim Pr", "Canva · sites-interiores · arquitetura", "efeeebfcfcfb26231c5c56486f613effffffc3c1bd", "18171325231defeeebc6c1b3cdbe981111114e4d49", 0, 7, 70, 14, 2, 0, 0, 0, 0],
    ["canva-EAGYZ05ZCuc", "Site Verde e Bege de Arquiteto Estilo Moderno Minimalista", "Canva · sites-interiores · arquitetura", "f3ede7fdfcfb2d20166450407b5332ffffffc7c0b9", "1c1510292019efedebc6bcb3d3af92111111514b47", 0, 7, 70, 16, 2, 0, 0, 0, 0],
    ["canva-EAFEuuv_Xw8", "Site de Portfólio Ilustração Design Minimalista Moderno Colorido Preto Verde-oliva", "Canva · sites-interiores · arquitetura", "f1f0eafcfcfb26251c5d5a466f693effffffc4c3bd", "1a191227261befefebc6c4b3cdc7981111114f4e48", 0, 7, 70, 18, 2, 0, 0, 0, 0],
    ["canva-EAFQ0R1WNuY", "Site de Empresa Corporativo Elegante Azul-escuro Branco Marrom-claro", "Canva · sites-interiores · arquitetura", "ebefeffbfcfc1c252648585c3e676fffffffbdc3c3", "1317181d2425ebefefb3c3c698c5cd111111494d4e", 0, 7, 70, 14, 2, 0, 0, 0, 0],
    ["canva-EAGYZ6By7qE", "Site Cinza e Preto de Empresa de Arquitetura Estilo Moderno Elegante", "Canva · sites-interiores · arquitetura", "e9f0f1fbfcfc1a2628405d633e666fffffffbbc4c5", "11191a1a2628ebefefb3c3c698c3cd111111484e4f", 0, 7, 70, 16, 2, 0, 0, 0, 0],
    ["canva-EAFC9zhRaXU", "Site Serviço Imobiliária Escuro Simples Claro Branco e Cinza", "Canva · sites-interiores · arquitetura", "ecefeefcfcfc1c2625495a573e6f67ffffffbec3c2", "1418171e2423ebefefb3c6c398cdc51111114a4e4d", 0, 7, 70, 18, 2, 0, 0, 0, 0],
    ["canva-EAGYZyL_m2A", "Site Verde Claro Azul e Bege de Designer de Interiores Estilo Moderno Elegante", "Canva · sites-interiores · arquitetura", "f1eee9fcfcfb2922196454406f5a3effffffc5c1bb", "1b1611292219efedebc6beb3cdb698111111504c48", 0, 7, 70, 14, 2, 0, 0, 0, 0],
    ["canva-EAGYZhXKXwA", "Site Vermelho Marrom e Cinza de Designer de Interiores Estilo Moderno Elegante", "Canva · sites-interiores · arquitetura", "efeeebfcfcfb26231c5c56486f613effffffc3c1bd", "18171325231defeeebc6c1b3cdbe981111114e4d49", 0, 7, 70, 16, 2, 0, 0, 0, 0],
    ["canva-EAG4aYRjZN4", "Site de Landing Page para Produto ou Serviço com Estilo Gentle Bloom em Rosa Pastel", "Canva · sites-interiores · arquitetura", "f3ede7fdfcfb2d20166450407b5332ffffffc7c0b9", "1c1510292019efedebc6bcb3d3af92111111514b47", 0, 7, 70, 18, 2, 0, 0, 0, 0],
    ["canva-EAFEucZ-iU0", "Site de Portfólio Arquitetura Design de Interiores Minimalista Moderno Escuro Branco Preto", "Canva · sites-interiores · arquitetura", "f1f0eafcfcfb26251c5d5a466f693effffffc4c3bd", "1a191227261befefebc6c4b3cdc7981111114f4e48", 0, 7, 70, 14, 2, 0, 0, 0, 0],
    ["canva-EAG6RXZDIAg", "Orange and Brown Playful Family Bonds Presentation", "Canva · kids · pediatrico", "f3ece7fdfcfb2d2016645040845129ffffffc7bfb9", "1c1510292019efedebc6bcb3dbae8a111111514b47", 10, 10, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAHO4WYFNOs", "Cream and Brown Illustrated All About Me Presentation", "Canva · kids · pediatrico", "f3f1e7fdfcfb2d2816645d407b6a20ffffffc7c5b9", "1c1910292619efeeebc6c2b3dfce86111111514e47", 10, 10, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAHEM263r-M", "Green Illustrated Doodle Children's Education Presentation", "Canva · kids · pediatrico", "eaf1effbfcfc1c2725445f5c3e6f6affffffbdc5c3", "111a181b2825ebefefb3c6c498cdc7111111484f4e", 10, 10, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAG4WhRk9K4", "Red and Brown Illustrated Kids Presentation", "Canva · kids · pediatrico", "f3eae7fdfbfb2d1b16644740803f2dffffffc7bcb9", "1c1210291d19efecebc6b7b3d79e8e111111514847", 10, 10, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAFtpChcBOs", "Pink and Light Blue Playful Creative Project Presentation", "Canva · kids · pediatrico", "f3eee7fdfcfb2d2316645540886025ffffffc7c1b9", "1c1710292319efeeebc6beb3debb87111111514d47", 10, 10, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAG2cAU-0SI", "Colorful Playful Illustrated Creativity Children Presentation", "Canva · kids · pediatrico", "f3f0e7fdfcfb2d1c16644a40784936ffffffc7c1b9", "1c1810292419efecebc6b9b3d0a695111111514d47", 10, 10, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAGNJQLSiDg", "Blue and Beige Illustration Parenting Development Presentation", "Canva · kids · pediatrico", "f3eae7fdfbfb2d1b16644840873d26ffffffc7bcb9", "1c1210291d19efecebc6b8b3dd9c88111111514847", 10, 10, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAGOc816vZc", "Orange Brown Cute Illustrative Bingo Game Presentation", "Canva · kids · pediatrico", "f3ebe7fdfbfb2d1c16644a4080452dffffffc7bdb9", "1c1310291e19efecebc6b9b3d7a38e111111514947", 10, 10, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAHOJ43EeD8", "Green Illustrated Cartoon Playful Animals Theme Group Project Presentation", "Canva · kids · pediatrico", "f3ece7fdfcfb2d2016645040845129ffffffc7bfb9", "1c1510292019efedebc6bcb3dbae8a111111514b47", 10, 10, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAHB1NmjlPU", "Blue and Green Playful Illustrated School Playground Group Project Presentation", "Canva · kids · pediatrico", "f3f1e7fdfcfb2d2816645d407b6a20ffffffc7c5b9", "1c1910292619efeeebc6c2b3dfce86111111514e47", 10, 10, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAGmlAntFuw", "Yellow and Colorful Cute Illustrative Teenage Dreams Seminar Presentation", "Canva · kids · pediatrico", "eaf1effbfcfc1c2725445f5c3e6f6affffffbdc5c3", "111a181b2825ebefefb3c6c498cdc7111111484f4e", 10, 10, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAG_VwFsv4o", "Brown and Green Illustrated Playful Cute Animals Group Project Presentation", "Canva · kids · pediatrico", "f3eae7fdfbfb2d1b16644740803f2dffffffc7bcb9", "1c1210291d19efecebc6b7b3d79e8e111111514847", 10, 10, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAGxJaohX6c", "Pink Cute Ilustration Word Quiz Presentation", "Canva · kids · pediatrico", "f3eee7fdfcfb2d2316645540886025ffffffc7c1b9", "1c1710292319efeeebc6beb3debb87111111514d47", 10, 10, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAG4dPcIL8c", "Pink and Green Playful Kids Presentation", "Canva · kids · pediatrico", "f3f0e7fdfcfb2d1c16644a40784936ffffffc7c1b9", "1c1810292419efecebc6b9b3d0a695111111514d47", 10, 10, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAG2nU2up44", "Pink Orange and Green Playful Children's Education Presentation", "Canva · kids · pediatrico", "f3eae7fdfbfb2d1b16644840873d26ffffffc7bcb9", "1c1210291d19efecebc6b8b3dd9c88111111514847", 10, 10, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAG_ctiTj5A", "Pink Blue and Green Illustrated Child Psychology Presentation", "Canva · kids · pediatrico", "f3ebe7fdfbfb2d1c16644a4080452dffffffc7bdb9", "1c1310291e19efecebc6b9b3d7a38e111111514947", 10, 10, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAHEOTTO3mg", "Green Illustrated 5 Good Habits for Kids Presentation", "Canva · kids · pediatrico", "f3ece7fdfcfb2d2016645040845129ffffffc7bfb9", "1c1510292019efedebc6bcb3dbae8a111111514b47", 10, 10, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAGXljx8UX8", "Blue Pastel Cute Illustrative Creative Group Presentation", "Canva · kids · pediatrico", "f3f1e7fdfcfb2d2816645d407b6a20ffffffc7c5b9", "1c1910292619efeeebc6c2b3dfce86111111514e47", 10, 10, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAD8SgFX-Qo", "Colorful Soft Hand-Drawn and Playful Children's Toys Marketing Presentation", "Canva · kids · pediatrico", "eaf1effbfcfc1c2725445f5c3e6f6affffffbdc5c3", "111a181b2825ebefefb3c6c498cdc7111111484f4e", 10, 10, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAHKuoKbUfE", "Presentation School Objects in Cute Style Yellow Green", "Canva · kids · pediatrico", "f3eae7fdfbfb2d1b16644740803f2dffffffc7bcb9", "1c1210291d19efecebc6b7b3d79e8e111111514847", 10, 10, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAGwrJz6EyU", "Soft Beige Pink and Orange Cute Illustration Group Project Presentation", "Canva · kids · pediatrico", "f3eee7fdfcfb2d2316645540886025ffffffc7c1b9", "1c1710292319efeeebc6beb3debb87111111514d47", 10, 10, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAG31MaplM4", "Yellow Purple and Blue Playful Playtime Presentation", "Canva · kids · pediatrico", "f3f0e7fdfcfb2d1c16644a40784936ffffffc7c1b9", "1c1810292419efecebc6b9b3d0a695111111514d47", 10, 10, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAG3y_Q6AEY", "Blue Modern Healthcare Technology Presentation", "Canva · medical · medico-tec", "e7f0f3fbfcfd16262d4059642e6780ffffffb9c4c7", "10181c192429ebeeefb3c0c68ec1d7111111474e51", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHPa2NaLoU", "Pink Red Modern Medical Care Presentation", "Canva · medical · medico-geral", "eaf1effbfcfc1c2725445f5c3e6f6affffffbdc5c3", "111a181b2825ebefefb3c6c498cdc7111111484f4e", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHFsGqVuzg", "White Black and Blue Modern Medical Healthcare Presentation", "Canva · medical · medico-geral", "e8eff2fbfcfd19262a405b643e636fffffffbac3c6", "10181c192529ebeeefb3c2c698c0cd111111474e51", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHSr2ma8Y4", "White Blue Minimalist Modern Pharmacy Project Presentation", "Canva · medical · medico-geral", "f3ede7fdfcfb2d21166451407b5532ffffffc7c0b9", "1c1510292119efedebc6bcb3d3b192111111514b47", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHIOoGmhYs", "Blue and White Modern Health and Wellness Presentation", "Canva · medical · medico-geral", "e9f0f1fbfcfc1a2628405d633e666fffffffbbc4c5", "11191a1a2628ebefefb3c3c698c3cd111111484e4f", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAG-Ya27mZM", "Green and White Modern Medical Clinical Care Presentation", "Canva · medical · medico-geral", "f1efe9fcfcfb29251a645c406f643effffffc5c3bb", "1b181129251aefeeebc6c2b3cdc198111111504e48", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHBtxKWoTI", "Blue and Red Medical Healthcare Presentation", "Canva · medical · medico-geral", "f1f0eafcfcfb26251c5d5a466f693effffffc4c3bd", "1a191227261befefebc6c4b3cdc7981111114f4e48", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHA0MX1AGs", "White Green and Black Modern Medical Healthcare Presentation", "Canva · medical · medico-geral", "f2f2e9fdfdfb1c2621455e523e6f57ffffffc3c5bd", "1b1b10292919ebefedb3c6bd98cdb21111114f5047", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHJ6sDn53Q", "Red Yellow Clean Professional Kidneys Responsibility Presentation", "Canva · medical · medico-geral", "e8f2f2fbfdfd18222a4054643e5a6fffffffbac4c6", "101c1b192928ebedefb3bec698b6cd111111475050", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAG0lKykxds", "White Playful cartoon Pediatric Project Presentation", "Canva · medical · pediatrico", "f3eae7fdfbfb2d1b16644840873d26ffffffc7bcb9", "1c1210291d19efecebc6b8b3dd9c88111111514847", 10, 10, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAG_sUsS6B0", "Pink and Blue Illustrated Healthcare Presentation", "Canva · medical · medico-geral", "eaf1effbfcfc1c2725445f5c3e6f6affffffbdc5c3", "111a181b2825ebefefb3c6c498cdc7111111484f4e", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAG8OPUL_pc", "Purple and White Modern Medical Healthcare Presentation", "Canva · medical · medico-geral", "e8eff2fbfcfd19262a405b643e636fffffffbac3c6", "10181c192529ebeeefb3c2c698c0cd111111474e51", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHOh7QcD6Q", "Blue and White Simple Illustrated Diabetes Prevention and Care Presentation", "Canva · medical · medico-geral", "f3ede7fdfcfb2d21166451407b5532ffffffc7c0b9", "1c1510292119efedebc6bcb3d3b192111111514b47", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHZFrTctfU", "Light Green Blue and White Modern Pharmacy Pharmacology Presentation", "Canva · medical · medico-geral", "e9f0f1fbfcfc1a2628405d633e666fffffffbbc4c5", "11191a1a2628ebefefb3c3c698c3cd111111484e4f", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHGzvU35Pg", "Pink and Red Medical Illustrated Project Presentation", "Canva · medical · medico-geral", "f1efe9fcfcfb29251a645c406f643effffffc5c3bb", "1b181129251aefeeebc6c2b3cdc198111111504e48", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHFBXgWcD0", "Pink Blue and White Illustrated Medical Group Presentation", "Canva · medical · medico-geral", "f1f0eafcfcfb26251c5d5a466f693effffffc4c3bd", "1a191227261befefebc6c4b3cdc7981111114f4e48", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAG4XPEFk9U", "Pink Yellow Playful Human Reproductive Illustration Presentation", "Canva · medical · pediatrico", "f3ebe7fdfbfb2d1c16644a4080452dffffffc7bdb9", "1c1310291e19efecebc6b9b3d7a38e111111514947", 10, 10, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAG9bm4f5oM", "Pink and Blue Playful Medical Project Presentation", "Canva · medical · pediatrico", "f3ece7fdfcfb2d2016645040845129ffffffc7bfb9", "1c1510292019efedebc6bcb3dbae8a111111514b47", 10, 10, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAG0Elu351A", "Blue and White Simple Physical Therapy Presentation", "Canva · medical · medico-geral", "f2f2e9fdfdfb1c2621455e523e6f57ffffffc3c5bd", "1b1b10292919ebefedb3c6bd98cdb21111114f5047", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAG1TeLjzNM", "Green and Blue Illustrated Microbiology Presentation", "Canva · medical · medico-geral", "e8f2f2fbfdfd18222a4054643e5a6fffffffbac4c6", "101c1b192928ebedefb3bec698b6cd111111475050", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHFnrhUlbs", "Red and Pink Illustrated Human Anatomy Presentation", "Canva · medical · medico-geral", "eaf1effbfcfc1c2725445f5c3e6f6affffffbdc5c3", "111a181b2825ebefefb3c6c498cdc7111111484f4e", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAGpC0Bne6Y", "Blue and Gray Modern Medical Presentation", "Canva · medical · medico-geral", "e8eff2fbfcfd19262a405b643e636fffffffbac3c6", "10181c192529ebeeefb3c2c698c0cd111111474e51", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAGEF6qCAQM", "Blue Illustrative Innovation in Medicine Presentation", "Canva · medical · medico-tec", "e7ecf3fbfcfd17212b4052643d5770ffffffb9bfc7", "10151c192029ebedefb3bdc698b3cd111111474b51", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHLwuT-Le4", "Blue White Modern Medical Healthcare Presentation", "Canva · medical · medico-geral", "f3ede7fdfcfb2d21166451407b5532ffffffc7c0b9", "1c1510292119efedebc6bcb3d3b192111111514b47", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHQWti_TKY", "Grey Blue Modern Minimalist Medical Case Report Presentation", "Canva · medical · medico-caso", "e8eff2fbfcfd19262a405b643e636fffffffbac3c6", "10181c192529ebeeefb3c2c698c0cd111111474e51", 12, 13, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHNX5Zday4", "Navy White Modern Professional Clinical Case Presentation", "Canva · medical · medico-caso", "e9f0f1fbfcfc1a2628405d633e666fffffffbbc4c5", "11191a1a2628ebefefb3c3c698c3cd111111484e4f", 12, 13, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHNzhgR3xQ", "Blue Orange Gradient Modern Medical Case Review Presentation", "Canva · medical · medico-caso", "f1f0eafcfcfb26251c5d5a466f693effffffc4c3bd", "1a191227261befefebc6c4b3cdc7981111114f4e48", 12, 13, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAG1quLtr8c", "Pink and Blue Playful Modren Pediatrics Project Presentation", "Canva · medical · pediatrico", "f3f1e7fdfcfb2d2816645d407b6a20ffffffc7c5b9", "1c1910292619efeeebc6c2b3dfce86111111514e47", 10, 10, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAHBjzYCDb4", "White and Pink Modern Medical Healthcare Presentation", "Canva · medical · medico-geral", "e9f0f1fbfcfc1a2628405d633e666fffffffbbc4c5", "11191a1a2628ebefefb3c3c698c3cd111111484e4f", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAG-kuQYIdQ", "Red Blue Childish Illustrated Modern University Medicine Health Project Presentation", "Canva · medical · pediatrico", "eaf1effbfcfc1c2725445f5c3e6f6affffffbdc5c3", "111a181b2825ebefefb3c6c498cdc7111111484f4e", 10, 10, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAEbaOSGN8E", "White Brown Accent Simple Corporate Serifs Presentation", "Canva · professional · profissional", "f1f0eafcfcfb26251c5d5a466f693effffffc4c3bd", "1a191227261befefebc6c4b3cdc7981111114f4e48", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAGxt8d4_AA", "Red and White Marketing Plan Presentation", "Canva · professional · profissional", "f0efeafcfcfb26241c5e58456f633effffffc4c2bd", "19171226241cefeeebc6c1b3cdc0981111114e4d48", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHCS1vska0", "Green Blue and Navy Modern Customer Journey Presentation", "Canva · professional · profissional", "e9eef2fbfcfd1923294055643e5c6fffffffbbc1c6", "10171b192329ebeeefb3bfc698b8cd111111474d50", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAGpSLtdM9Q", "Black and White Minimalist Creative Portfolio Presentation", "Canva · professional · editorial", "f3f0e7fdfcfb2923196456406f5d3effffffc7c3ba", "1c1910292519efeeebc6bfb3cdba98111111514e47", 5, 3, 70, 18, 2, 0, 0, 0, 0],
    ["canva-EAHEZWO235A", "Orange White Black Minimal Business Executive Vision Board Presentation", "Canva · professional · profissional", "e9eff2fbfcfd1924294058643e5f6fffffffbbc2c6", "10171b192429ebeeefb3c0c698bbcd111111474d50", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHFJi4zj-U", "Black White Minimalist World Government Presentation", "Canva · professional · profissional", "ebefeffbfcfc1c252648585c3e676fffffffbdc3c3", "1317181d2425ebefefb3c3c698c5cd111111494d4e", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAGwxQbWtbE", "Blue and Beige Modern Social Media Marketing Presentation", "Canva · professional · profissional", "ebf0ecfbfcfc1c242647575c3e646fffffffbdc3c0", "1219141c261febeeefb3c2c698c1cd111111484e4b", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHMuu_eo2A", "Blue Gray Professional Data Analysis Presentation", "Canva · professional · profissional", "e8eff3fbfcfd17252b4058643c5f71ffffffbac3c7", "10181c192429ebeeefb3c0c698bbcd111111474e51", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAG9PLAS6nY", "Orange and Black Modern Pitch Deck Presentation", "Canva · professional · profissional", "f0f0eafcfcfb1c2625465d5a3e6f6affffffc1c4bf", "19191227261cebefefb3c6c498cdc71111114e4e49", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAG3_j3iDkY", "Red Dynamic Graphic Designer Portfolio Presentation", "Canva · professional · energia", "ebefeffbfcfc1c252648585c3e676fffffffbdc3c3", "1317181d2425ebefefb3c3c698c5cd111111494d4e", 3, 9, 70, 18, 4, 0, 0, 0, 0],
    ["canva-EAGWdbQfNGQ", "Green Vintage Ripped Paper Presentation", "Canva · professional · botanico", "f3efe7fdfcfb2d2416645640755f39ffffffc7c2b9", "1c1810292419efeeebc6bfb3cdb998111111514e47", 6, 11, 70, 14, 0, 0, 0, 0, 0],
    ["canva-EAHAb1UO-xg", "White and Black Modern Startup Pitch Deck Presentation", "Canva · professional · tecnologia", "e7f0f3fbfcfd16262d4059642e6780ffffffb9c4c7", "10181c192429ebeeefb3c0c68ec1d7111111474e51", 13, 8, 70, 16, 4, 0, 0, 0, 0],
    ["canva-EAHIKEtFhd0", "Black White and Orange Modern Academic Presentation", "Canva · professional · profissional", "f3efe7fdfcfb2d2516645740846529ffffffc7c3b9", "1c1810292419efeeebc6c0b3dbbf8a111111514e47", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAG6iFbgj_g", "Red and White Modern Thesis Defense Presentation", "Canva · professional · profissional", "f1f0eafcfcfb26251c5d5a466f693effffffc4c3bd", "1a191227261befefebc6c4b3cdc7981111114f4e48", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAGaTICR3zY", "Blue and Purple Gradient Pitch Deck Presentation", "Canva · professional · profissional", "f0efeafcfcfb26241c5e58456f633effffffc4c2bd", "19171226241cefeeebc6c1b3cdc0981111114e4d48", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAGz2y9B5s0", "Teal and Pink Minimalist Pitch Deck Presentation", "Canva · professional · profissional", "e9eef2fbfcfd1923294055643e5c6fffffffbbc1c6", "10171b192329ebeeefb3bfc698b8cd111111474d50", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAG1aAC166g", "Green and Blue Illustrated Smart Cities Presentation", "Canva · architecture · arquitetura", "ebefeffbfcfc1c252648585c3e676fffffffbdc3c3", "1317181d2425ebefefb3c3c698c5cd111111494d4e", 0, 7, 70, 14, 2, 0, 0, 0, 0],
    ["canva-EAG28oW8kOk", "Grey Elegant House Presentation", "Canva · architecture · neutro", "efeeebfcfcfb26231c5c56486f613effffffc3c1bd", "18171325231defeeebc6c1b3cdbe981111114e4d49", 1, 2, 70, 16, 0, 0, 0, 0, 0],
    ["canva-EAHMQCxn7uA", "Gray Blue Modern Urban Presentation", "Canva · architecture · arquitetura", "e9f0f1fbfcfc1a2628405d633e666fffffffbbc4c5", "11191a1a2628ebefefb3c3c698c3cd111111484e4f", 0, 7, 70, 18, 2, 0, 0, 0, 0],
    ["canva-EAG7ogqlk70", "Brown Traditional Interior Architecture Presentation", "Canva · architecture · arquitetura", "ecefeefcfcfc1c2625495a573e6f67ffffffbec3c2", "1418171e2423ebefefb3c6c398cdc51111114a4e4d", 0, 7, 70, 14, 2, 0, 0, 0, 0],
    ["canva-EAG5huzgfkw", "Monochrome Modern Construction Industry Presentation", "Canva · architecture · arquitetura", "f1eee9fcfcfb2922196454406f5a3effffffc5c1bb", "1b1611292219efedebc6beb3cdb698111111504c48", 0, 7, 70, 16, 2, 0, 0, 0, 0],
    ["canva-EAG4WGX_tJk", "Grey Modern Architecture Presentation", "Canva · architecture · arquitetura", "efeeebfcfcfb26231c5c56486f613effffffc3c1bd", "18171325231defeeebc6c1b3cdbe981111114e4d49", 0, 7, 70, 18, 2, 0, 0, 0, 0],
    ["canva-EAHFs-xNacY", "Maroon and White Traditional Vietnam Presentation", "Canva · architecture · neutro", "f3ede7fdfcfb2d2116645140785635ffffffc7c0b9", "1c1610292119efedebc6bcb3d0b295111111514c47", 1, 2, 70, 14, 0, 0, 0, 0, 0],
    ["canva-EAG_nB9xNxA", "Blue White and Green Modern Italy Presentation", "Canva · architecture · neutro", "f3ede7fdfcfb2d21166451407b5532ffffffc7c0b9", "1c1510292119efedebc6bcb3d3b192111111514b47", 1, 2, 70, 16, 0, 0, 0, 0, 0],
    ["canva-EAHKUDA0oRw", "Brown Beige Modern Interior Design Presentation", "Canva · architecture · arquitetura", "f3ede7fdfcfb2d20166450407b5332ffffffc7c0b9", "1c1510292019efedebc6bcb3d3af92111111514b47", 0, 7, 70, 18, 2, 0, 0, 0, 0],
    ["canva-EAHCM-KyBSY", "Blue Modern Malaysia Travel Presentation", "Canva · architecture · neutro", "f3ece7fdfcfb2d20166450407d5231ffffffc7bfb9", "1c1510292019efedebc6bcb3d4af91111111514b47", 1, 2, 70, 14, 0, 0, 0, 0, 0],
    ["canva-EAGo919tRHI", "Black and White Minimalist Modern Architecture Portfolio Presentation", "Canva · architecture · arquitetura", "f1f0eafcfcfb26251c5d5a466f693effffffc4c3bd", "1a191227261befefebc6c4b3cdc7981111114f4e48", 0, 7, 70, 16, 2, 0, 0, 0, 0],
    ["canva-EAHBTufZVf8", "Brown and Beige Elegant Clean Hotel Presentation", "Canva · architecture · botanico", "f3f0e7fdfcfb2d2416645640765e37ffffffc7c3b9", "1c1910292519efeeebc6bfb3cfb996111111514e47", 6, 11, 70, 18, 0, 0, 0, 0, 0],
    ["canva-EAHPw1n16EI", "Beige and Brown Vintage Victorian Era Historical Project Presentation", "Canva · architecture · botanico", "f3ede7fdfcfb2d21166451407b5532ffffffc7c0b9", "1c1510292119efedebc6bcb3d3b192111111514b47", 6, 11, 70, 14, 0, 0, 0, 0, 0],
    ["canva-EAGepHQnXVw", "Dark Brown and Beige Minimalist Architecture Portfolio Presentation", "Canva · architecture · arquitetura", "ebefeffbfcfc1c252648585c3e676fffffffbdc3c3", "1317181d2425ebefefb3c3c698c5cd111111494d4e", 0, 7, 70, 16, 2, 0, 0, 0, 0],
    ["canva-EAG2YiyhFg0", "Green Blue and White Modern Project History Presentation", "Canva · architecture · neutro", "f3f0e7fdfcfb2923196456406f5d3effffffc7c3ba", "1c1910292519efeeebc6bfb3cdba98111111514e47", 1, 2, 70, 18, 0, 0, 0, 0, 0],
    ["canva-EAHFr-YDQAk", "Red and White Modern Indonesia Presentation", "Canva · architecture · neutro", "f1efe9fcfcfb29251a645c406f643effffffc5c3bb", "1b181129251aefeeebc6c2b3cdc198111111504e48", 1, 2, 70, 14, 0, 0, 0, 0, 0],
    ["canva-EAHCyNtGuIU", "Black Brown and Beige Classic History Project Presentation", "Canva · architecture · neutro", "efeeebfcfcfb26231c5c56486f613effffffc3c1bd", "18171325231defeeebc6c1b3cdbe981111114e4d49", 1, 2, 70, 16, 0, 0, 0, 0, 0],
    ["canva-EAG7TTEojLY", "Red Vintage Rustic Minimalist Project History Presentation", "Canva · architecture · botanico", "f3f1e8fdfcfb2b2817645e4071683cffffffc7c5ba", "1c1a10292619efefebc6c3b3cdc498111111514f47", 6, 11, 70, 18, 0, 0, 0, 0, 0],
    ["canva-EAG-66pCu_Q", "Red and White Bold Vietnam Presentation", "Canva · architecture · energia", "f3ebe7fdfbfb2d1e16644c40884825ffffffc7beb9", "1c1410291f19efedebc6bab3dea687111111514a47", 3, 9, 70, 14, 4, 0, 0, 0, 0],
    ["canva-EAHJvxm_VdM", "Maroon Classic Rome History Presentation", "Canva · architecture · neutro", "f3ede7fdfcfb2d2116645140785635ffffffc7c0b9", "1c1610292119efedebc6bcb3d0b295111111514c47", 1, 2, 70, 16, 0, 0, 0, 0, 0],
    ["canva-EAHQW_5LjFo", "Brown Traditional Library Presentation", "Canva · architecture · neutro", "f3ede7fdfcfb2d21166451407b5532ffffffc7c0b9", "1c1510292119efedebc6bcb3d3b192111111514b47", 1, 2, 70, 18, 0, 0, 0, 0, 0],
    ["canva-EAFuR0vqXxc", "Timeline Visual Charts Presentation in Pink Black White Simple Style", "Canva · architecture · neutro", "f3ece7fdfcfb2d20166450407d5231ffffffc7bfb9", "1c1510292019efedebc6bcb3d4af91111111514b47", 1, 2, 70, 14, 0, 0, 0, 0, 0],
    ["canva-EAHJt7lipRU", "Beige Red and Black Traditional Heritage Presentation", "Canva · architecture · neutro", "f3f0e7fdfcfb2923196456406f5d3effffffc7c3ba", "1c1910292519efeeebc6bfb3cdba98111111514e47", 1, 2, 70, 16, 0, 0, 0, 0, 0],
    ["canva-EAG_nK_mbr4", "Red and White Modern Japan Presentation", "Canva · architecture · neutro", "f1efe9fcfcfb29251a645c406f643effffffc5c3bb", "1b181129251aefeeebc6c2b3cdc198111111504e48", 1, 2, 70, 18, 0, 0, 0, 0, 0],
    ["canva-EAFu8yh3BAk", "Simple Presentation in Pink Lilac Pastel Blobs Basic Style", "Canva · abstract · abstrato", "eff1e9fcfcfb1a24284158633e606fffffffc0c4bf", "181a1124281aebeeefb3c0c698bdcd1111114d4f48", 7, 1, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAE2PBlJhkY", "Pink Green and Blue Organic Abstract Career Plans Planner Presentation", "Canva · abstract · abstrato", "f2f2e9fdfdfb1c2621455e523e6f57ffffffc3c5bd", "1b1b10292919ebefedb3c6bd98cdb21111114f5047", 7, 1, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAGy8DcjdRw", "Yellow Green and Red Playful Quiz Presentation", "Canva · abstract · pediatrico", "f3eae7fdfbfb2d1b16644740803f2dffffffc7bcb9", "1c1210291d19efecebc6b7b3d79e8e111111514847", 10, 10, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAGUEsxKBwM", "Blue Grey Abstract Group Project Presentation", "Canva · abstract · abstrato", "e8f2f2fbfdfd18222a4054643e5a6fffffffbac4c6", "101c1b192928ebedefb3bec698b6cd111111475050", 7, 1, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAHU_YwwaVU", "Red Collage Retro Photo Album Presentation", "Canva · abstract · abstrato", "f3ebe7fdfbfb2d1e16644c40884825ffffffc7beb9", "1c1410291f19efedebc6bab3dea687111111514a47", 7, 1, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAHB86_jf7w", "Colorful Mixed Media Y2K Graphic Designer Creative Portfolio Presentation", "Canva · abstract · editorial", "f1efe9fcfcfb27231b6156426f5d3effffffc5c2bc", "1a181128251aefeeebc6bfb3cdb9981111114f4e48", 5, 3, 70, 18, 2, 0, 0, 0, 0],
    ["canva-EAFA1znlCsM", "Beige Pastel Orange Pastel Purple Professional Gradients College Thesis Education Presenta", "Canva · abstract · profissional", "e9eff2fbfcfd1924294058643e5f6fffffffbbc2c6", "10171b192429ebeeefb3c0c698bbcd111111474d50", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAG8J_wRnZI", "Peach Modern Business Proposal Presentation", "Canva · abstract · profissional", "ebefeffbfcfc1c252648585c3e676fffffffbdc3c3", "1317181d2425ebefefb3c3c698c5cd111111494d4e", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAFMWy6ykUU", "Neon Green Bright Red Trendy Retro Infomercial Creative Presentation", "Canva · abstract · energia", "f3efe7fdfcfb2d2516645740846529ffffffc7c3b9", "1c1810292419efeeebc6c0b3dbbf8a111111514e47", 3, 9, 70, 18, 4, 0, 0, 0, 0],
    ["canva-EAGb_gkuH8A", "Blue and Yellow Illustrative Trivia Quiz Presentation", "Canva · abstract · abstrato", "f3ede7fdfcfb2c2116645140745539ffffffc7c0b9", "1c1510292119efedebc6bcb3cdb198111111514b47", 7, 1, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAG6MbbgE64", "Red Aesthetic Watercolor Presentation", "Canva · abstract · botanico", "f2f1e8fdfcfb2a29186462406f6d3effffffc6c5ba", "1b1b10292819efefebc6c5b3cdcb98111111505047", 6, 11, 70, 16, 0, 0, 0, 0, 0],
    ["canva-EAHAOeg6yKA", "Green Soft Minimalist Group Project Presentation", "Canva · abstract · abstrato", "f3ede7fdfcfb2d21166451407b5532ffffffc7c0b9", "1c1510292119efedebc6bcb3d3b192111111514b47", 7, 1, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAE2b6GGBI0", "Pink and Green Classroom Abstract Organic Lesson Presentation", "Canva · abstract · abstrato", "e8eff2fbfcfd19262a405b643e636fffffffbac3c6", "10181c192529ebeeefb3c2c698c0cd111111474e51", 7, 1, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAG7QKBVxSM", "Red Black Grunge Abstract Presentation", "Canva · abstract · abstrato", "f3ede7fdfcfb2d20166450407b5332ffffffc7c0b9", "1c1510292019efedebc6bcb3d3af92111111514b47", 7, 1, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAGyxE1sfeI", "Blue Futuristic Group Project Presentation", "Canva · abstract · tecnologia", "e8eff3fbfcfd17252c4058643c6172ffffffbac3c7", "10181c192429ebeeefb3c0c698bdcd111111474e51", 13, 8, 70, 18, 4, 0, 0, 0, 0],
    ["canva-EAG3J_M-f10", "White Blue Modern Minimalist Project Presentation", "Canva · abstract · abstrato", "e7eff3fbfcfd16242d40566430617effffffb9c2c7", "10171c192329ebeeefb3bfc690bbd5111111474d51", 7, 1, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAG6E9_qlU4", "Blue Minimalist Abstract Academic Thesis Defense Presentation", "Canva · abstract · abstrato", "eff1e9fcfcfb1a24284158633e606fffffffc0c4bf", "181a1124281aebeeefb3c0c698bdcd1111114d4f48", 7, 1, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAHJktcBTEM", "Blue Minimalist Modern Abstract Presentation", "Canva · abstract · abstrato", "f2f2e9fdfdfb1c2621455e523e6f57ffffffc3c5bd", "1b1b10292919ebefedb3c6bd98cdb21111114f5047", 7, 1, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAHB1zPnZ3w", "White Grey Minimalist Project Presentation", "Canva · abstract · abstrato", "e8f2f2fbfdfd18222a4054643e5a6fffffffbac4c6", "101c1b192928ebedefb3bec698b6cd111111475050", 7, 1, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAG0wf5N_OE", "Beige and Brown Modern Project Proposal Presentation", "Canva · abstract · profissional", "ebf0ecfbfcfc1c242647575c3e646fffffffbdc3c0", "1219141c261febeeefb3c2c698c1cd111111484e4b", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAG5wxOz6IE", "Green Aesthetic Project Presentation", "Canva · abstract · abstrato", "f3ebe7fdfbfb2d1e16644c40884825ffffffc7beb9", "1c1410291f19efedebc6bab3dea687111111514a47", 7, 1, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAFCIe0t_g0", "Conference Research Education Presentation", "Canva · abstract · abstrato", "f3ede7fdfcfb2c2116645140745539ffffffc7c0b9", "1c1510292119efedebc6bcb3cdb198111111514b47", 7, 1, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAE3W8yWtp0", "Colorful Gradients Basic Simple Presentation", "Canva · abstract · abstrato", "f3ede7fdfcfb2d21166451407b5532ffffffc7c0b9", "1c1510292119efedebc6bcb3d3b192111111514b47", 7, 1, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAG2GMSIZxc", "Beige Brown Aesthetic Simple Project Presentation", "Canva · abstract · abstrato", "e8eff2fbfcfd19262a405b643e636fffffffbac3c6", "10181c192529ebeeefb3c2c698c0cd111111474e51", 7, 1, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAGV81I9H9o", "Blue Abstract Fun Group Project Presentation", "Canva · abstract · abstrato", "f3ede7fdfcfb2d20166450407b5332ffffffc7c0b9", "1c1510292019efedebc6bcb3d3af92111111514b47", 7, 1, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAGpNSpsbDo", "Sage and White Modern Aesthetic Group Project Presentation", "Canva · abstract · abstrato", "e7eff3fbfcfd16242d40566430617effffffb9c2c7", "10171c192329ebeeefb3bfc690bbd5111111474d51", 7, 1, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAGHyOYBwsc", "Peach and Brown Abstract Presentation", "Canva · abstract · abstrato", "eff1e9fcfcfb1a24284158633e606fffffffc0c4bf", "181a1124281aebeeefb3c0c698bdcd1111114d4f48", 7, 1, 70, 18, 3, 0, 0, 0, 0],
    ["canva-soberania", "Centro de Comando", "Canva da conta · Projeto Canva Soberania", "eef3f9ffffff0f1b2d4656702563ebffffffc5d1e0", "0b162613233aeef3f9a9b8cc6ea0ff0b16262a3f5c", 2, 1, 70, 16, 4, 0, 0, 0, 0],
    ["canva-notebook", "Notebook Unificado", "Canva da conta · index-oficial-25-notebooks-fullwidth", "ffffffffffff0a0a0a3d3d3d1d4ed8ffffffd4d4d4", "000000000000ffffffc8c8c86d9bff0000003a3a3a", 0, 7, 72, 18, 0, 0, 0, 0, 0],
    ["canva-dossie", "Dossiê Técnico", "Canva da conta · 04_folha-de-parada_Dossie_Integral", "ece8e3ffffff1e2635535c6b76232fffffffd9d1ca", "161113211a1df3ecead7c8c5e8909b1611134a3b3f", 3, 9, 68, 16, 0, 0, 0, 0, 0],
    ["canva-planilha", "Planilha de Dados", "Canva da conta · Orquestrador SiteGPT + GitHub – Dados do Canva Code", "f8f9faffffff2021244f53581a73e8ffffffdadce0", "1b1c1f232428e8eaeda9adb38ab4f81b1c1f3c4043", 5, 13, 76, 10, 0, 0, 0, 0, 0]];
  const SUPERFICIES = [ // raio, sombra, traço
    [0,"none","plain"],[4,"none","frame"],[10,"0 2px 7px","frame"],[3,"none","top"],[4,"0 1px 4px","side"],
    [0,"none","rules"],[8,"none","double"],[14,"0 2px 4px,0 10px 25px","frame"],[6,"none","bottom"],[18,"none","frame"],
    [22,"0 3px 10px","frame"],[0,"none","rules"],[3,"none","frame"],[12,"0 0 18px","frame"]]; // 10 bolha, 11 filete, 12 neobrutal, 13 brilho
  const RITMOS = [ // fonte de títulos, peso, espaçamento entre letras (em)
    ["system-ui,-apple-system,'Segoe UI',Roboto,sans-serif",650,-.02],["system-ui,-apple-system,'Segoe UI',Roboto,sans-serif",720,-.015],
    ["system-ui,-apple-system,'Segoe UI',Roboto,sans-serif",560,.01],["Georgia,'Times New Roman',serif",600,-.01],
    ["Georgia,'Times New Roman',serif",700,-.02],["Cambria,Georgia,serif",650,0],["Verdana,Geneva,sans-serif",650,-.02],
    ["Arial,Helvetica,sans-serif",760,-.02],["ui-monospace,'SFMono-Regular',Menlo,Consolas,monospace",630,-.02],["Arial,Helvetica,sans-serif",760,.015],
    ["'Trebuchet MS','Segoe UI',system-ui,sans-serif",800,0],["'Palatino Linotype',Palatino,'Book Antiqua',Georgia,serif",500,.04],["'Comic Sans MS','Comic Neue','Chalkboard SE','Trebuchet MS',sans-serif",800,.01],["Calibri,Carlito,'Segoe UI',Arial,sans-serif",700,0]]; // 10 lúdico, 11 elegante, 12 gibi, 13 planilha
  // Novo tema: cores sólidas (as 20 do Bentinho + 16 novas) e metalizados/degradês. Cada item: [nome, [paradas], tipo]
  const TEMAS = [["Rubi",["#ec2039"]],["Azul",["#1661f4"]],["Esmeralda",["#009554"]],["Violeta",["#8536ed"]],["Cobre",["#e9630b"]],["Turquesa",["#009990"]],["Rosa",["#df227b"]],["Índigo",["#4c47da"]],["Oliva",["#7c9224"]],["Ameixa",["#b42bc7"]],["Petróleo",["#007ca3"]],["Grafite",["#777777"]],["Âmbar",["#da9600"]],["Confete",["#5025b0"]],["Tropical",["#007e73"]],["Pop",["#dc1970"]],["Festival",["#004eb1"]],["Marinho",["#263e62"]],["Bosque",["#164d48"]],["Ardósia",["#505871"]],
    ["Vinho",["#7b1e3a"]],["Coral",["#e2574c"]],["Lavanda",["#7c6bd6"]],["Menta",["#1f9d7a"]],["Céu",["#1f86d1"]],["Areia",["#a07a42"]],["Terracota",["#b5532f"]],["Oceano",["#0b5c8a"]],["Floresta",["#2e6b3a"]],["Cereja",["#c2185b"]],["Mostarda",["#b8860b"]],["Pêssego",["#e07a4f"]],["Berinjela",["#5b2a6e"]],["Aço",["#4a6378"]],["Chocolate",["#6b4226"]],["Noite",["#1c2a48"]],
    ["Dourado",["#7a5a12","#c9a227","#f3dc85","#b08a1e"],"metal"],["Ouro velho",["#5e4510","#a8842d","#d8bf6a","#8c6c1f"],"metal"],["Prateado",["#6f7781","#b9c0c7","#f1f3f5","#949ca5"],"metal"],["Platina",["#7f8b95","#cfd6dc","#f7f9fa","#a9b3bb"],"metal"],["Bronze",["#5a361a","#a5692f","#d9a066","#84522a"],"metal"],["Rose gold",["#8f4f4f","#cf9a95","#f3d1c7","#b0716c"],"metal"],["Cobre polido",["#6e2e13","#bc5f2c","#e59a6b","#93451f"],"metal"],["Champanhe",["#9c7f50","#e3cda0","#fbf1db","#c2a574"],"metal"],["Titânio",["#36414c","#667684","#a9b6c2","#4b5967"],"metal"],["Grafite metálico",["#1d2126","#474d55","#7b828b","#2a2f35"],"metal"],["Pérola",["#b9b3c7","#ece7f1","#fbfafd","#d6dfe6"],"metal"],["Aurora",["#5b4ac4","#2fa3bd","#7fd8a6","#e8b75a"],"degrade"],["Pôr do sol",["#8e2a55","#d9534f","#f29e4c","#f7d26a"],"degrade"],["Oceano profundo",["#0b2545","#13315c","#1d6fa3","#5fb3d9"],"degrade"],["Esmeralda e jade",["#0b4f3c","#13805f","#3fb88a","#a7e3c4"],"degrade"],["Lilás e rosa",["#5d3a9b","#9b59b6","#d980b8","#f6c1d9"],"degrade"]];
  const CHAVE = "ivac.aparencia.visual.v1:" + location.hostname + "";
  const byId = new Map(MODELOS.map(m => [m[0], m]));
  const ordenados = [...MODELOS]; // ordem canônica da Galeria v5

  /* ---------- cor e contraste (WCAG 2.1) ---------- */
  const rgb = h => [1,3,5].map(i => parseInt(h.slice(i,i+2),16)/255);
  const hex = c => "#" + c.map(v => Math.round(Math.max(0,Math.min(1,v))*255).toString(16).padStart(2,"0")).join("");
  const lin = v => v <= .04045 ? v/12.92 : ((v+.055)/1.055)**2.4;
  const lum = h => { const [r,g,b] = rgb(h).map(lin); return .2126*r+.7152*g+.0722*b; };
  const razao = (a,b) => { const x=lum(a), y=lum(b); return (Math.max(x,y)+.05)/(Math.min(x,y)+.05); };
  const mix = (a,b,t) => hex(rgb(a).map((v,i) => v*(1-t)+rgb(b)[i]*t));
  function ajusta(fg, bg, alvo=4.5) { // aproxima fg do preto ou do branco até atingir o contraste
    if (razao(fg,bg) >= alvo) return fg;
    const destino = razao("#000000",bg) >= razao("#ffffff",bg) ? "#000000" : "#ffffff";
    for (let t=.05; t<=1.001; t+=.05) { const c = mix(fg,destino,t); if (razao(c,bg) >= alvo) return c; }
    return destino;
  }
  function paraHsl(h){const [r,g,b]=rgb(h),mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let hh=0,ss=0;if(mx!==mn){const d=mx-mn;ss=l>.5?d/(2-mx-mn):d/(mx+mn);hh=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;hh/=6}return [hh,ss,l];}
  function deHsl([hh,ss,l]){if(!ss)return hex([l,l,l]);const q=l<.5?l*(1+ss):l+ss-l*ss,p=2*l-q,f=t=>{t=(t+1)%1;return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p};return hex([f(hh+1/3),f(hh),f(hh-1/3)]);}
  const AJ0 = { contraste:0, brilho:0, saturacao:0, tons:"neutro" };
  function ajustaCor(c, a, escuro) { // brilho, saturação e tons da tela, sem tocar nos alertas clínicos
    let [hh,ss,l] = paraHsl(c);
    ss = Math.max(0, Math.min(1, ss * (1 + .35*a.saturacao)));
    l = Math.max(0, Math.min(1, l + .045*a.brilho));
    let out = deHsl([hh,ss,l]);
    if (a.tons==="quente") out = mix(out,"#ff9a3c",.10); else if (a.tons==="frio") out = mix(out,"#3c8dff",.10);
    else if (a.tons==="sepia") { const g = paraHsl(out)[2]; out = mix(deHsl([.09,.35,g]), out, .25); }
    else if (a.tons==="cinza") { const g = lum(out) > .18 ? paraHsl(out)[2] : paraHsl(out)[2]; out = deHsl([0,0,g]); }
    return out;
  }
  const minimo = (fg, fundos) => Math.min(...fundos.map(b => razao(fg,b)));
  function ajustaVarios(fg, fundos, alvo=4.5) { // texto legível sobre todas as cores de um degradê
    if (minimo(fg,fundos) >= alvo) return fg;
    for (const destino of ["#000000","#ffffff"]) for (let t=.05; t<=1.001; t+=.05) { const c = mix(fg,destino,t); if (minimo(c,fundos) >= alvo) return c; }
    return minimo("#000000",fundos) >= minimo("#ffffff",fundos) ? "#000000" : "#ffffff";
  }
  function garanteParadas(paradas, texto, alvo=4.5) { // escurece/clareia o degradê até o texto passar em todas as paradas
    const oposto = lum(texto) > .18 ? "#000000" : "#ffffff";
    for (let t=0; t<=1.001; t+=.05) { const p = paradas.map(c => mix(c,oposto,t)); if (minimo(texto,p) >= alvo) return p; }
    return paradas.map(() => oposto);
  }
  const textoPara = paradas => minimo("#ffffff",paradas) >= minimo("#111111",paradas) ? "#ffffff" : "#111111";
  const sobre = c => razao("#ffffff",c) >= razao("#111111",c) ? "#ffffff" : "#111111";
  const descompacta = s => { const k=["bg","surface","ink","muted","accent","onAccent","line"], o={}; k.forEach((n,i)=>o[n]="#"+s.slice(i*6,i*6+6)); return o; };

  /* ---------- estado salvo no navegador ---------- */
  let estado = { v:VERSAO, design:null, baralho:[], tema:null, personal:null, modo:"auto", estilo:"solido", vidro:0, ajustes:null };
  try { const s = JSON.parse(localStorage.getItem(CHAVE)||"null"); if (s && s.v===VERSAO) estado = Object.assign(estado, s); } catch {}
  const CICLO_GALERIA = "canva-colecao-235-v1";
  function normalizaEstado() {
    if (estado.design && !byId.has(estado.design)) estado.design = null;
    if (estado.cicloGaleria !== CICLO_GALERIA || !Array.isArray(estado.baralho) || estado.baralho.some(id=>!byId.has(id)) || new Set(estado.baralho).size !== estado.baralho.length) estado.baralho = [];
    estado.cicloGaleria = CICLO_GALERIA;
  }
  normalizaEstado();
  const salva = () => { try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch {} };
  // Original = actual site appearance, not an extra Gallery design. Day/night starts from its own scheme.
  const esquemaOriginal = getComputedStyle(document.documentElement).colorScheme;
  const escuroOriginal = /^dark(?:\s|$)/.test(esquemaOriginal) || (!esquemaOriginal.includes("light") && matchMedia("(prefers-color-scheme: dark)").matches);
  const escuroAgora = () => estado.modo==="escuro" || (estado.modo==="auto" && (estado.design ? matchMedia("(prefers-color-scheme: dark)").matches : escuroOriginal));

  /* ---------- montagem dos tokens finais ---------- */
  const NEUTRO = ["base-neutra","Base neutra","", "f5f7f9ffffff17222e4a5866245b78ffffff9aa6b1", "11181effffff".replace("ffffff","1a232b")+"eef3f7b6c3ce8acbe7111111536170",1,1,72,16,0];
  function tokens() {
    const pessoal = estado.personal, temaSel = estado.tema!=null ? TEMAS[estado.tema] : null;
    const m = byId.get(estado.design) || ((temaSel||pessoal||estado.modo!=="auto"||estado.vidro||estado.ajustes) ? NEUTRO : null);
    if (!m) return null;
    const escuro = escuroAgora();
    const t = descompacta(escuro ? m[4] : m[3]);
    let paradas = pessoal?.principal ? [pessoal.principal].concat(pessoal.segunda && pessoal.estilo!=="solido" ? [pessoal.segunda] : []) : (temaSel ? temaSel[1] : null);
    const estilo = pessoal ? (pessoal.estilo||"solido") : (temaSel ? (temaSel[2]||"solido") : (estado.estilo||"solido"));
    if (paradas && estilo==="metal" && paradas.length===2) paradas = [mix(paradas[0],"#000000",.25), paradas[0], mix(paradas[1],"#ffffff",.55), paradas[1]];
    const principal = paradas ? (estilo==="solido" ? paradas[0] : paradas[Math.min(1,paradas.length-1)]) : null;
    if (pessoal?.fundo) { // fundo escolhido pelo usuário
      const f = pessoal.fundo, tintaEscura = razao("#000000",f) >= razao("#ffffff",f);
      t.ink = tintaEscura ? "#141b22" : "#f2f5f8";
      t.bg = ajusta(f, t.ink, 7);
      t.surface = tintaEscura ? mix(t.bg,"#ffffff",.6) : mix(t.bg,"#000000",.22);
    } else if (principal) {
      t.bg = mix(t.bg, principal, escuro ? .10 : .05); t.surface = mix(t.surface, principal, escuro ? .07 : .025);
    }
    const aj = Object.assign({}, AJ0, estado.ajustes||{});
    for (const k of ["bg","surface","accent"]) t[k] = ajustaCor(t[k], aj, escuro);
    if (paradas) paradas = paradas.map(c => ajustaCor(c, aj, escuro));
    if (aj.contraste>0) { const f = aj.contraste*.25; t.bg = mix(t.bg, escuro?"#000000":"#ffffff", f); t.surface = mix(t.surface, escuro?"#000000":"#ffffff", f*.8); }
    const alvoTexto = aj.contraste>=2 ? 12 : aj.contraste===1 ? 9 : 7, alvoSuave = aj.contraste>0 ? 7 : 4.5, alvoLinha = aj.contraste>0 ? 4.5 : 3;
    // fundo da página em degradê (suave) e cartões em vidro (transparência)
    const vidro = Math.max(0, Math.min(.7, (pessoal ? pessoal.vidro : (estado.vidro || m[13])) || 0));
    let fundoPag = paradas && estilo!=="solido" ? paradas.map(c => mix(t.bg, c, escuro ? (estilo==="forte"?.22:.12) : (estilo==="forte"?.16:.08))) : [t.bg];
    let superficies = fundoPag.map(b => mix(t.surface, b, vidro));
    const todos = () => [...fundoPag, ...superficies];
    t.ink = ajustaVarios(t.ink, todos(), alvoTexto);
    if (minimo(t.ink, todos()) < alvoTexto) { // nenhuma cor de texto serve: o fundo cede até o texto ficar legível
      t.ink = minimo("#000000",todos()) >= minimo("#ffffff",todos()) ? "#0b0f14" : "#f7f9fb";
      const oposto = lum(t.ink) > .18 ? "#000000" : "#ffffff";
      for (let k=0; k<40 && minimo(t.ink, todos()) < alvoTexto; k++) {
        fundoPag = fundoPag.map(c => mix(c, oposto, .06)); t.bg = mix(t.bg, oposto, .06); t.surface = mix(t.surface, oposto, .06);
        superficies = fundoPag.map(b => mix(t.surface, b, vidro));
      }
    }
    t.accent = ajustaVarios(principal ? ajustaCor(principal, aj, escuro) : t.accent, todos(), aj.contraste>0 ? 7 : 4.5);
    t.onAccent = sobre(t.accent);
    t.accentBg = ajusta(t.accent, t.onAccent); // fundo do botão principal sempre legível com o texto dele
    t.muted = ajustaVarios(mix(t.ink, t.bg, aj.contraste>0 ? .15 : .3), todos(), alvoSuave);
    t.line = ajustaVarios(mix(t.ink, t.bg, aj.contraste>0 ? .45 : .65), fundoPag, alvoLinha);
    t.raised = mix(t.surface, t.ink, escuro ? .08 : .04);
    // degradê do cabeçalho e dos botões principais (metalizado ou não), com texto legível em todas as paradas
    let grad = null;
    if (paradas && estilo!=="solido") {
      const txt = textoPara(paradas);
      const p = garanteParadas(paradas, txt);
      grad = { paradas: p, texto: txt, brilho: estilo==="metal" };
    }
    return { m, t, escuro, estilo, vidro, fundoPag, grad, alvoTexto, alvoSuave, superficies };
  }
  function corParadas(cores,n,a,b) {
    if(n===1)return [cores[0]||a];
    const c=cores.length>1?cores:[a,b];
    return Array.from({length:n},(_,i)=>{const q=i*(c.length-1)/(n-1),j=Math.min(c.length-2,Math.floor(q));return mix(c[j],c[j+1],q-j);});
  }
  function fixaForma(r) {
    let f=estado.formaVisual;
    if(!f || f.id!==estado.design || !Number.isInteger(f.fundo) || f.fundo<1 || f.fundo>12 || !Number.isInteger(f.grad) || f.grad<0 || f.grad>12) {
      f={id:estado.design,fundo:r.fundoPag.length,grad:r.grad?.paradas.length||0,brilho:!!r.grad?.brilho,vidro:r.vidro,motivo:null};estado.formaVisual=f;
    }
    r.vidro=f.vidro; r.fundoPag=corParadas(r.fundoPag,f.fundo,r.t.bg,r.t.surface);
    if(f.grad){const paradas=corParadas(r.grad?.paradas||[],f.grad,r.t.accentBg,mix(r.t.accentBg,r.t.surface,.3)),texto=textoPara(paradas);r.grad={paradas:garanteParadas(paradas,texto),texto,brilho:f.brilho};}else r.grad=null;
    r.forma=f;return r;
  }

  /* ---------- folha de estilo: só propriedades visuais ----------
     Nunca usa display, visibility, opacity, position, order, overflow, height, content ou font-size,
     para que nenhuma caixa, campo ou informação some ou mude de lugar. Alertas clínicos mantêm suas cores. */
  const folha = new CSSStyleSheet();
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, folha];
  const ALERTA = '[role="alert"],[role="alertdialog"],[role="note"],[aria-live="assertive"],.alert,.alerta,.warning,.warn,.aviso,.danger,.perigo,.critical,.critico,.risk,.risco,.notice,.safe,.clinical-note,.warning-box,[data-severity],[data-ivac-manter],.print-only';
  const FORA = `:not(${ALERTA}):not(:is(${ALERTA}) *)`;
  const CARTOES = `:is(.card,.cartao,.panel,.painel,.metric,.tile,.box,.caixa,.module,.modulo,.result,.resultado,.subpanel,.detail-card,.decision-card,.ecard,.topic,.article-head,.launch,.patient,.workbook,.tableview,.metrics,fieldset,details,dialog,[data-slot="card"],main section>article)${FORA}`;
  const CABECALHO = `:is(body>header,header[role="banner"],.mast,.masthead,.topbar,.site-header,.cabecalho,.app-header,body>nav)${FORA}`;

  /* ---------- padrões de fundo, estilos de componentes e animações (modelos novos) ----------
     Toda cor nova é conferida contra texto, texto suave e destaque; se não passar, a intensidade cai até passar (ou some). */
  const passa = (r, fundo) => minimo(r.t.ink,[fundo]) >= r.alvoTexto && minimo(r.t.muted,[fundo]) >= r.alvoSuave && minimo(r.t.accent,[fundo]) >= 4.5;
  const tinta = (r, base, cor, ks) => { for (const k of ks) { const c = mix(base, cor, k); if (passa(r, c)) return c; } return null; };
  const MOTIVOS = [null,
    (a,b) => `radial-gradient(circle at 20% 30%,${a} 0 3px,transparent 3.5px),radial-gradient(circle at 70% 65%,${b} 0 2.5px,transparent 3px),radial-gradient(circle at 45% 85%,${a} 0 2px,transparent 2.5px)`,
    (a) => `conic-gradient(from 45deg,${a} 25%,transparent 0 50%,${a} 0 75%,transparent 0)`,
    (a) => `radial-gradient(circle at 50% 100%,transparent 13px,${a} 14px 16px,transparent 17px)`,
    (a) => `linear-gradient(${a} 1px,transparent 1px),linear-gradient(90deg,${a} 1px,transparent 1px)`,
    (a) => `repeating-linear-gradient(135deg,${a} 0 10px,transparent 10px 26px)`,
    (a) => `linear-gradient(135deg,${a} 25%,transparent 25%),linear-gradient(225deg,${a} 25%,transparent 25%)`,
    (a) => `repeating-linear-gradient(0deg,${a} 0 1px,transparent 1px 28px)`,
    (a) => `linear-gradient(45deg,${a} 25%,transparent 25% 75%,${a} 75%),linear-gradient(45deg,${a} 25%,transparent 25% 75%,${a} 75%)`,
    (a) => `radial-gradient(${a} 1.3px,transparent 1.8px)`,
    (a) => `conic-gradient(${a} 25%,transparent 0 50%,${a} 0 75%,transparent 0)`,
    (a,b) => `linear-gradient(90deg,transparent 52px,${b} 52px 54px,transparent 54px),repeating-linear-gradient(180deg,transparent 0 27px,${a} 27px 28px)`];
  const TAMANHO = [null,"90px 90px","44px 44px","40px 20px","24px 24px","auto","36px 36px","auto","32px 32px","12px 12px","16px 16px","auto"];
  const POSICAO = [null,"0 0","0 0","0 0","0 0","0 0","0 0","0 0","0 0,16px 16px","0 0","0 0","0 0"];
  function motivoCss(r) {
    const n = r.m[10]|0; if (!n || !MOTIVOS[n] || r.forma?.motivo===false) return {css:"", ok:false};
    // a mancha do padrão precisa manter o contraste em todos os fundos da página
    const ks = [.16,.13,.10,.08,.06,.04];
    let a = null;
    for (const k of ks) { const cs = r.fundoPag.map(f => mix(f, r.t.accent, k)); if (cs.every(c => passa(r,c))) { a = k; break; } }
    if (a == null) { if(r.forma?.motivo===true) a=.04; else return {css:"", ok:false}; }
    const cor1 = `color-mix(in srgb, ${r.t.accent} ${Math.round(a*100)}%, transparent)`, cor2 = `color-mix(in srgb, ${r.t.ink} ${Math.round(a*60)}%, transparent)`;
    const manchas = r.fundoPag.flatMap(f => [mix(f, r.t.accent, a), mix(f, r.t.ink, a*.6)]);
    if (!manchas.every(c => passa(r,c)) && r.forma?.motivo!==true) return {css:"", ok:false};
    r.manchas = manchas;
    const base = r.fundoPag.length>1 ? `,linear-gradient(160deg,${r.fundoPag.map((c,i)=>`${c} ${Math.round(i*100/(r.fundoPag.length-1))}%`).join(",")})` : "";
    const camadas = MOTIVOS[n](cor1, cor2);
    const nCam = camadas.split(/,(?![^(]*\))/).length;
    const tam = Array(nCam).fill(TAMANHO[n]).join(",") + (base ? ",auto" : "");
    return {css:`:root[data-ivac-design] body{background-color:${r.t.bg};background-image:${camadas}${base};background-size:${tam};background-attachment:fixed}`, ok:true};
  }
  function peleCss(r) {
    const {t, m} = r, p = m[11]|0, E = `:root[data-ivac-design]`;
    const card = `${E} ${CARTOES}`, bot = `${E} :is(button,.button,[type="button"],[type="submit"],.pill,.tab,[role="tab"])${FORA}`;
    const zebra = tinta(r, t.surface, t.ink, [.06,.045,.03]), realce = tinta(r, t.surface, t.accent, [.14,.10,.07,.04]);
    r.extrasFundos = [zebra, realce].filter(Boolean);
    const linhas = `${zebra?`${E} :is(tbody tr:nth-child(even),ul li:nth-child(even),ol li:nth-child(even))${FORA}{background-color:${zebra}}`:""}
${realce?`${E} :is(tbody tr,ul li,ol li)${FORA}:hover{background-color:${realce};box-shadow:inset 3px 0 ${t.accent}}`:""}`;
    return ["",
      /*1 quadrinho*/ `${card}{border:3px solid ${t.ink};box-shadow:5px 5px 0 ${t.ink}}
${bot}{border:2px solid ${t.ink};box-shadow:3px 3px 0 ${t.ink}}
${E} ${CABECALHO}{border-block-end:4px solid ${t.ink}}`,
      /*2 game*/ `${card}{border:2px solid ${t.accent};box-shadow:0 0 0 1px ${t.accent},0 0 16px color-mix(in srgb,${t.accent} 45%,transparent)}
${bot}{box-shadow:0 0 10px color-mix(in srgb,${t.accent} 55%,transparent);border-color:${t.accent}}`,
      /*3 caixas de seleção*/ `${E} :is(main ul,main ol)${FORA}>li{list-style:none;padding-inline-start:1.6em;background-image:linear-gradient(${t.surface},${t.surface}),linear-gradient(${t.accent},${t.accent});background-size:.56em .56em,.82em .82em;background-position:.13em .58em,0 .45em;background-repeat:no-repeat}
${E} :is(input[type="checkbox"],input[type="radio"]){accent-color:${t.accent};inline-size:1.15em;block-size:1.15em}`,
      /*4 linhas selecionáveis*/ linhas,
      /*5 planilha*/ `${card}{border-radius:2px;box-shadow:none;border:1px solid ${t.line}}
${E} :is(table,th,td)${FORA}{border:1px solid ${t.line};border-radius:0}
${E} :is(td,th,input,output,.valor,.result,.resultado)${FORA}{font-variant-numeric:tabular-nums}
${linhas}`,
      /*6 neobrutal*/ `${card}{border:2px solid ${t.ink};border-radius:4px;box-shadow:6px 6px 0 ${t.ink}}
${bot}{border:2px solid ${t.ink};box-shadow:3px 3px 0 ${t.ink};border-radius:4px}`,
      /*7 elegante*/ `${card}{box-shadow:inset 0 0 0 1px ${t.line},inset 0 0 0 4px ${t.surface},inset 0 0 0 5px ${t.line};border-radius:2px}
${E} :is(h1,h2)${FORA}{border-block-end:1px solid ${t.accent};padding-block-end:.2em}`,
      /*8 bolha*/ `${bot}{border-radius:999px}
${card}{border-radius:22px}
${E} :is(input:not([type="checkbox"],[type="radio"],[type="range"]),select,textarea)${FORA}{border-radius:14px}`][p] || "";
  }
  function extras(r) { const mo = motivoCss(r); r.temMotivo = mo.ok; if(r.forma && r.forma.motivo===null){r.forma.motivo=mo.ok;salva();} return mo.css + "\n" + peleCss(r); }
  /* Movimento só em títulos de cabeçalho, sublinhado dos títulos, botões principais e no padrão de fundo.
     Nunca em doses, cálculos, alertas, tabelas ou campos. Pausável e desligado se o aparelho pedir menos movimento. */
  function animacoes(r) {
    const n = r.m[12]|0; if (!n || estado.pausado) return "";
    const E = `:root[data-ivac-design]`, a = r.t.accent;
    const regras = ["",
      r.temMotivo ? `${E} body{animation:ivac-deriva 60s linear infinite}` : "",
      `${E} :is(h1,h2)${FORA}{background-image:linear-gradient(${a},${a});background-repeat:no-repeat;background-position:0 100%;animation:ivac-sublinha 5s ease-in-out infinite alternate}`,
      `${E} ${CABECALHO} h1${FORA}{animation:ivac-letreiro 9s linear infinite alternate}`,
      r.temMotivo ? `${E} body{animation:ivac-flutua 26s ease-in-out infinite alternate}` : `${E} :is(h1,h2)${FORA}{background-image:linear-gradient(${a},${a});background-repeat:no-repeat;background-position:0 100%;animation:ivac-sublinha 7s ease-in-out infinite alternate}`,
      `${E} :is(.primary,.btn-primary,[type="submit"])${FORA}{animation:ivac-pulso 2.4s ease-out infinite}`,
      `${E} ${CABECALHO}{border-block-end-style:solid;border-block-end-width:4px;animation:ivac-faixa 3s ease-in-out infinite alternate}`][n] || "";
    if (!regras) return "";
    return `
@media screen and (forced-colors:none) and (prefers-reduced-motion:no-preference){
@keyframes ivac-deriva{to{background-position:240px 240px}}
@keyframes ivac-flutua{0%{background-position:0 0}100%{background-position:60px -90px}}
@keyframes ivac-sublinha{0%{background-size:0% 3px}100%{background-size:100% 3px}}
@keyframes ivac-letreiro{0%{translate:0 0}100%{translate:min(8vw,72px) 0}}
@keyframes ivac-pulso{0%{box-shadow:0 0 0 0 color-mix(in srgb,${a} 45%,transparent)}100%{box-shadow:0 0 0 10px transparent}}
@keyframes ivac-faixa{0%{border-block-end-color:${a}}100%{border-block-end-color:${r.t.line}}}
${regras}
}`;
  }
  // Original: preserve every existing image, gradient geometry, spacing and typography.
  // Map tones monotonically into an explicit day/night palette, keeping original hue/accents (never invert/filter page).
  let chavesOriginais=[], atualizandoOriginal=false, filaOriginal=null;
  const seletorOriginal='body,header,main,nav,section,article,aside,footer,button,input,select,textarea,label,summary,h1,h2,h3,h4,h5,p,span,strong,small,a,td,th,.card,.panel,[class*="card"],[class*="panel"],.hero,.tab-nav';
  const exprCor=/url\((?:"[^"\n]*"|'[^'\n]*'|[^)]*)\)|rgba?\([^)]*\)|#[\da-f]{8}\b|#[\da-f]{6}\b|#[\da-f]{3}\b/gi;
  function corLida(v) {
    if(v[0]==="#"){let h=v.slice(1);if(h.length===3)h=[...h].map(x=>x+x).join("");return ["#"+h.slice(0,6),h.length===8?parseInt(h.slice(6),16)/255:1];}
    const a=v.match(/[\d.]+%?/g);if(!a||a.length<3)return null;
    return [hex(a.slice(0,3).map(x=>x.endsWith("%")?parseFloat(x)/100:parseFloat(x)/255)),a[3]==null?1:(a[3].endsWith("%")?parseFloat(a[3])/100:parseFloat(a[3]))];
  }
  function tomOriginal(v,r,role) {
    const c=corLida(v);if(!c||c[1]===0)return v;
    const [h,s,l]=paraHsl(c[0]), escuro=r.escuro;let out;
    if(role==="texto") {
      out=s>.28&&l>.18&&l<.93?deHsl([h,s,escuro?.72:.29]):r.t.ink;
    }else if(role==="borda") out=r.t.line;
    else {
      // Monotonic tonal ranges preserve highlight/shadow orientation; saturated accents keep their hue.
      const accent=s>.45&&l>.23&&l<.82;
      const l2=accent?(escuro?.23+l*.25:.46+l*.25):(escuro?.035+l*.22:.76+l*.22);
      out=deHsl([h,Math.min(s,accent?.8:.52),l2]);
      if(estado.tema!=null||estado.personal)out=mix(out,r.t.surface,accent?.08:.15);
    }
    if(c[1]===1)return out;const rgbv=rgb(out).map(x=>Math.round(x*255));return `rgba(${rgbv.join(",")},${c[1]})`;
  }
  function pintaOriginal(valor,r,role="fundo") {return valor.replace(exprCor,v=>v.startsWith("url(")?v:tomOriginal(v,r,role));}
  function limpaOriginal(){for(const el of chavesOriginais)el.removeAttribute("data-ivac-paleta-chave");chavesOriginais=[];document.documentElement.removeAttribute("data-ivac-paleta-original");}
  function aplicaOriginal(r) {
    if(atualizandoOriginal)return;atualizandoOriginal=true;
    try {
      const raiz=document.documentElement;limpaOriginal();raiz.removeAttribute("data-ivac-design");raiz.style.removeProperty("color-scheme");folha.replaceSync("");
      const E='html:root[data-ivac-paleta-original]:not([data-ivac-design])',regras=[];let i=0;
      const els=[document.body,...document.body.querySelectorAll(seletorOriginal)];
      for(const el of new Set(els)){
        if(!el || el.closest(ALERTA) || el.closest('.clinical-alert,.alert-card,.risk-pill,.offlabel-pill,.age-conflict,.age-unresolved') || el.closest('ivac-aparencia') || !el.getClientRects().length || /^(SVG|PATH|IMG|SCRIPT|STYLE)$/.test(el.tagName))continue;
        const cs=getComputedStyle(el),key=String(i++);el.setAttribute("data-ivac-paleta-chave",key);chavesOriginais.push(el);
        const props=[];const text=pintaOriginal(cs.color,r,"texto");props.push(`color:${text}!important`);if(el.matches("input,textarea,select") || cs.webkitTextFillColor===cs.color)props.push(`-webkit-text-fill-color:${text}!important`);
        if(cs.backgroundColor!=="rgba(0, 0, 0, 0)"&&cs.backgroundColor!=="transparent")props.push(`background-color:${pintaOriginal(cs.backgroundColor,r)}!important`);
        if(cs.backgroundImage!=="none")props.push(`background-image:${pintaOriginal(cs.backgroundImage,r)}!important`);
        for(const side of ["top","right","bottom","left"]){const c=cs.getPropertyValue(`border-${side}-color`);if(parseFloat(cs.getPropertyValue(`border-${side}-width`))>0)props.push(`border-${side}-color:${pintaOriginal(c,r,"borda")}!important`);}
        regras.push(`${E} [data-ivac-paleta-chave="${key}"][data-ivac-paleta-chave]{${props.join(";")}}`);if(el.matches("input,textarea"))regras.push(`${E} [data-ivac-paleta-chave="${key}"][data-ivac-paleta-chave]::placeholder{color:${text}!important;-webkit-text-fill-color:${text}!important;opacity:1!important}`);
      }
      raiz.dataset.ivacPaletaOriginal=r.escuro?"escuro":"claro";raiz.style.colorScheme=r.escuro?"dark":"light";
      folha.replaceSync(`@media screen and (forced-colors:none){${E}{--ivac-bg:${r.t.bg};--ivac-superficie:${r.t.surface};--ivac-texto:${r.t.ink};--ivac-sobre-destaque:${r.t.onAccent}}${regras.join("\n")}}`);avisa(null,r.escuro);
    }finally{atualizandoOriginal=false;}
  }
  const legivelInputs=new CSSStyleSheet();legivelInputs.replaceSync(`@media screen and (forced-colors:none){:root :is(input,textarea,select){-webkit-text-fill-color:currentColor!important}:root :is(input,textarea)::placeholder{color:currentColor!important;-webkit-text-fill-color:currentColor!important;opacity:1!important}:root input[type="date"]::-webkit-datetime-edit,:root input[type="date"]::-webkit-datetime-edit-text,:root input[type="date"]::-webkit-datetime-edit-month-field,:root input[type="date"]::-webkit-datetime-edit-day-field,:root input[type="date"]::-webkit-datetime-edit-year-field{color:currentColor!important;-webkit-text-fill-color:currentColor!important;opacity:1!important}:root input[type="date"]::-webkit-calendar-picker-indicator{opacity:1!important}}`);document.adoptedStyleSheets=[...document.adoptedStyleSheets,legivelInputs];
  if(document.body)new MutationObserver(ms=>{if(!document.documentElement.hasAttribute("data-ivac-paleta-original")||atualizandoOriginal)return;if(ms.some(m=>[...m.addedNodes].some(n=>n.nodeType===1&&!n.closest('ivac-aparencia')&&!/^(SCRIPT|STYLE|I)$/.test(n.tagName)))){clearTimeout(filaOriginal);filaOriginal=setTimeout(()=>{if(!estado.design){const r=tokens();if(r)aplicaOriginal(r)}},250);}}).observe(document.body,{childList:true,subtree:true});
  let ultimo = null;
  function aplica() {
    let r = tokens(); ultimo = r;
    const raiz = document.documentElement;
    if (!r) { limpaOriginal();folha.replaceSync(""); raiz.removeAttribute("data-ivac-design"); raiz.style.removeProperty("color-scheme"); avisa(); return; }
    if(!estado.design){aplicaOriginal(r);return;}
    limpaOriginal();r=fixaForma(r);
    const { m, t, escuro, vidro, fundoPag, grad, alvoTexto, alvoSuave, superficies } = r;
    const [raio, sombra, traco] = SUPERFICIES[m[5]];
    const [fonte, peso, letras] = RITMOS[m[6]];
    const g = m[9], esp = m[8];
    const contorno = `color-mix(in srgb, ${t.ink} 24%, transparent)`;
    const marca = {plain:"none",frame:`inset 0 0 0 1px ${contorno}`,double:`inset 0 0 0 1px ${contorno},inset 0 0 0 4px ${t.surface},inset 0 0 0 5px ${contorno}`,
      top:`inset 0 3px ${t.accent}`,side:`inset 4px 0 ${t.accent}`,rules:`inset 0 1px ${contorno},inset 0 -1px ${contorno}`,bottom:`inset 0 -3px ${t.accent}`}[traco];
    const elev = sombra==="none" ? "" : sombra.split(",").map(s => `${s} color-mix(in srgb, ${t.ink} ${escuro?30:12}%, transparent)`).join(",");
    const sombraFinal = [marca==="none"?"":marca, elev].filter(Boolean).join(",") || "none";
    const cab = [ // 6 estilos de cabeçalho, conforme a geometria do modelo
      `background:${t.surface};color:${t.ink};border-block-end:1px solid ${t.line}`,
      `background:${t.accentBg};color:${t.onAccent};border-block-end:0`,
      `background:${t.bg};color:${t.ink};border-block-end:3px solid ${t.accent}`,
      `background:linear-gradient(120deg,${t.surface},${mix(t.surface,t.accent,.18)});color:${ajusta(t.ink,mix(t.surface,t.accent,.18))};border-block-end:1px solid ${t.line}`,
      `background:${mix(t.bg,t.ink,escuro?.08:.9)};color:${escuro?t.ink:t.bg};border-block-end:0`,
      `background:${t.surface};color:${t.ink};border-block-end:1px solid ${t.line};box-shadow:0 1px 0 ${t.line},0 6px 18px color-mix(in srgb,${t.ink} 8%,transparent)`][g];
    const vazio = [10,17,24,12,27,33][g];
    const lin = (ps, ang=135) => ps.length===1 ? ps[0] : `linear-gradient(${ang}deg,${ps.map((c,i)=>`${c} ${Math.round(i*100/(ps.length-1))}%`).join(",")})`;
    const brilho = grad?.brilho ? `linear-gradient(180deg,rgba(255,255,255,.28),rgba(255,255,255,0) 45%,rgba(0,0,0,.10)),` : "";
    const fundoSite = fundoPag.length>1 ? `background:${t.bg} ${lin(fundoPag,160)} fixed` : `background:${t.bg} none`;
    const vid = vidro>0 ? `background:color-mix(in srgb, ${t.surface} ${Math.round((1-vidro)*100)}%, transparent) none;backdrop-filter:blur(${Math.round(6+vidro*14)}px) saturate(1.15);-webkit-backdrop-filter:blur(${Math.round(6+vidro*14)}px) saturate(1.15)` : `background:${t.surface} none`;
    const cabGrad = grad ? `background:${brilho}${lin(grad.paradas,115)};color:${grad.texto};border-block-end:1px solid ${t.line}` : null;
    const botGrad = grad ? `background:${brilho}${lin(grad.paradas,135)};color:${grad.texto};border-color:${grad.paradas[0]}` : null;
    raiz.dataset.ivacDesign = m[0];
    raiz.style.setProperty("color-scheme", escuro ? "dark" : "light");
    folha.replaceSync(`@media screen and (forced-colors:none){
:root[data-ivac-design]{
 --ivac-bg:${t.bg};--ivac-superficie:${t.surface};--ivac-elevado:${t.raised};--ivac-texto:${t.ink};--ivac-texto-suave:${t.muted};
 --ivac-destaque:${t.accent};--ivac-sobre-destaque:${t.onAccent};--ivac-linha:${t.line};--ivac-raio:${raio}px;--ivac-sombra:${sombraFinal};
 --ivac-fonte-titulo:${fonte};--ivac-peso-titulo:${peso};--ivac-letras:${letras}em;--ivac-espaco:${esp}px;
 /* nomes já usados pelos SiteGPTs passam a apontar para o modelo */
 --ink:${t.ink};--text:${t.ink};--fg:${t.ink};--foreground:${t.ink};--color-text:${t.ink};
 --muted:${t.muted};--text-muted:${t.muted};--foregroundMuted:${t.muted};
 --base:${t.bg};--bg:${t.bg};--background:${t.bg};--page:${t.bg};
 --panel:${t.surface};--surface:${t.surface};--card:${t.surface};--paper:${t.surface};
 --raised:${t.raised};--surface-2:${t.raised};--surfaceMuted:${t.raised};
 --edge:${t.line};--border:${t.line};--line:${t.line};--soft:${t.line};
 --accent:${t.accent};--primary:${t.accent};--brand:${t.accent};--link:${t.accent};--primaryForeground:${t.onAccent};
 --r:${raio}px;--radius:${raio}px}
:root[data-ivac-design] body{${fundoSite};color:${t.ink}}
:root[data-ivac-design] ${CABECALHO}{${cabGrad || cab + ';background-image:' + (g===3?'':'none')}}
:root[data-ivac-design] ${CABECALHO} :is(a,h1,h2,p,span,small,strong)${FORA}{color:inherit}
:root[data-ivac-design] ${CARTOES}{${vid};color:${t.ink};border-color:${t.line};border-radius:${raio}px;box-shadow:${sombraFinal}}
:root[data-ivac-design] :is(.grid,.cards,.blocks,.catalog-grid,.module-grid,.metrics,.pair,.collection)${FORA}{gap:${esp}px}
:root[data-ivac-design] :is(.panel,.card,.painel,.cartao,fieldset)${FORA}{padding-block:${vazio}px}
:root[data-ivac-design] :is(h1,h2,h3)${FORA}{font-family:${fonte};font-weight:${peso};letter-spacing:${letras}em;color:inherit}
:root[data-ivac-design] :is(p,li,dd,small,.caption,.eyebrow,.subbrand)${FORA}{color:var(--ivac-texto-suave)}
:root[data-ivac-design] a${FORA}{color:${t.accent}}
:root[data-ivac-design] :is(button,.button,[type="button"],[type="reset"],.pill,.tab,[role="tab"])${FORA}{background:${t.raised} none;color:${t.ink};border-color:${t.line};border-radius:${Math.max(raio,4)}px}
:root[data-ivac-design] :is(.primary,.btn-primary,[type="submit"],[aria-pressed="true"],[aria-selected="true"],.active,.ativo)${FORA}{${botGrad || `background:${t.accentBg} none;color:${t.onAccent};border-color:${t.accentBg}`}}
:root[data-ivac-design] :is(input:not([type="checkbox"],[type="radio"],[type="range"],[type="color"]),select,textarea)${FORA}{background:${escuro?mix(t.bg,"#000000",.2):"#ffffff"};color:${t.ink};border-color:${t.line};border-radius:${Math.max(raio-2,3)}px}
:root[data-ivac-design] :is(input[type="checkbox"],input[type="radio"],input[type="range"],progress){accent-color:${t.accent}}
:root[data-ivac-design] :is(table,th,td)${FORA}{border-color:${t.line}}
:root[data-ivac-design] th${FORA}{background:${t.raised};color:${t.ink}}
:root[data-ivac-design] :is(hr,footer,.foot)${FORA}{border-color:${t.line}}
:root[data-ivac-design] :focus-visible{outline:3px solid ${t.accent};outline-offset:2px}
:root[data-ivac-design] ::selection{background:${t.accentBg};color:${t.onAccent}}
${extras(r)}
}${animacoes(r)}`);
    avisa(m, escuro);
  }

  /* ---------- controles no topo, à direita ---------- */
  let host, sombraDom, btDesign, btTema, btModo, status, painelD, painelT, lista, busca;
  function avisa(m, escuro) {
    if (!btDesign) return;
    btDesign.title = "Novo design · " + (byId.get(estado.design)?.[1] || "Original do site") + " · clique: sorteia só o design · segure ou clique com o botão direito: escolher na lista";
    btModo.title = "Claro/escuro · agora: " + (escuroAgora() ? "escuro" : "claro") + (estado.modo==="auto" ? " (do aparelho)" : "");
    btModo.setAttribute("aria-label", "Alternar claro/escuro. Agora: " + (escuroAgora() ? "escuro" : "claro"));
    status.textContent = estado.design ? "Design: " + byId.get(estado.design)[1] + (escuro ? ", modo escuro" : ", modo claro") : "Aparência original do site" + (estado.modo!=="auto" ? (escuro ? ", modo escuro" : ", modo claro") : "");
    window.dispatchEvent(new CustomEvent("ivac-aparencia", { detail: { design: estado.design, tema: estado.tema, modo: estado.modo } }));
  }
  // Sorteio uniforme sem reposição: as três ações aleatórias compartilham a fila persistida de 431 IDs.
  const aleatorio = n => { try { const a = new Uint32Array(1), limite = Math.floor(4294967296/n)*n; do { crypto.getRandomValues(a); } while (a[0]>=limite); return a[0] % n; } catch { return Math.floor(Math.random() * n); } };
  function proximoDesign() {
    normalizaEstado();
    const novoCiclo = estado.baralho.length===0;
    if (novoCiclo) estado.baralho = MODELOS.map(m=>m[0]);
    let i;
    if (novoCiclo && estado.design && estado.baralho.includes(estado.design)) {
      // Evita repetição imediata na fronteira de dois ciclos sem retirar o modelo do novo ciclo.
      const anterior = estado.baralho.indexOf(estado.design);
      i = aleatorio(estado.baralho.length-1); if (i>=anterior) i++;
    } else i = aleatorio(estado.baralho.length);
    return estado.baralho.splice(i,1)[0];
  }
  function sorteia() { estado.design = proximoDesign(); salva(); aplica(); }
  // Combinação dos três (design + cores + claro/escuro), cada um sorteado de modo uniforme e independente.
  function sorteiaTudo() {
    estado.design = proximoDesign();
    const t = aleatorio(TEMAS.length + 1); estado.tema = t === TEMAS.length ? null : t; // a opção extra é "cores do próprio design"
    estado.personal = null; estado.modo = aleatorio(2) ? "escuro" : "claro";
    salva(); aplica(); window.dispatchEvent(new CustomEvent("ivac-aparencia-sorteio"));
  }
  const escolhe = id => { if (id!==null && !byId.has(id)) return; normalizaEstado(); if (id!==null) estado.baralho = (estado.baralho.length ? estado.baralho : MODELOS.map(m=>m[0])).filter(restante => restante!==id); estado.design = id; salva(); aplica(); preencheLista(); };
  function preencheLista() {
    if (!lista) return; const q = (busca.value||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
    lista.replaceChildren(...ordenados.filter(m => !q || (m[1]+" "+m[2]).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().includes(q)).map(m => {
      const li = document.createElement("li"), b = document.createElement("button"), t = descompacta(escuroAgora()?m[4]:m[3]);
      b.type="button"; b.setAttribute("aria-pressed", String(m[0]===estado.design));
      b.innerHTML = `<i style="background:linear-gradient(90deg,${t.bg} 0 34%,${t.surface} 34% 67%,${t.accent} 67%)" aria-hidden="true"></i><span></span><small></small>`;
      b.querySelector("span").textContent = m[1]; b.querySelector("small").textContent = m[2];
      b.addEventListener("click", () => escolhe(m[0])); li.append(b); return li; }));
  }
  function monta() {
    if (host || !document.body) return;
    host = document.createElement("ivac-aparencia");
    host.setAttribute("data-ivac-manter","");
    const alvo = document.querySelector("[data-ivac-aparencia-slot]");
    if (alvo) alvo.append(host); else document.body.prepend(host);
    if (!alvo) {
      // Sites do acervo com a barra fixa "Voltar" (#pp-barra): os botões ficam dentro da barra, à direita,
      // e a barra ganha espaço à direita para nada dela ficar por baixo dos botões.
      const encaixa = () => {
        const barra = document.getElementById("pp-barra");
        if (!barra || !host) return;
        const rb = barra.getBoundingClientRect(), rh = host.getBoundingClientRect();
        if (!rb.height || rb.height > 200 || !rh.width) return;
        host.style.setProperty("inset-block-start", Math.max(0, Math.round(rb.top + (rb.height - rh.height) / 2)) + "px");
        host.style.setProperty("inset-inline-end", "10px");
        let st = document.getElementById("ivac-encaixe-pp-barra");
        if (!st) { st = document.createElement("style"); st.id = "ivac-encaixe-pp-barra"; document.head.append(st); }
        const css = "#pp-barra{padding-inline-end:" + Math.ceil(rh.width + 20) + "px !important}#pp-barra .pp-logo,#pp-barra .pp-nome{min-width:0;overflow:hidden}";
        if (st.textContent !== css) st.textContent = css;
      };
      encaixa(); setTimeout(encaixa, 400); setTimeout(encaixa, 1500);
      addEventListener("load", encaixa); addEventListener("resize", encaixa);
    }
    sombraDom = host.attachShadow({ mode: "open" });
    sombraDom.innerHTML = `<style>
:host{all:initial;position:fixed;inset-block-start:6px;inset-inline-end:6px;z-index:2147483646;font:600 12px/1 system-ui,-apple-system,'Segoe UI',sans-serif}
.barra{display:inline-flex;gap:2px;padding:2px;border-radius:999px;background:rgba(20,32,43,.55);color:#fff;opacity:.38;transition:opacity .2s;backdrop-filter:blur(4px)}
:host(:hover) .barra,.barra:focus-within,:host([aberto]) .barra{opacity:1}
@media (hover:none){.barra{opacity:.5}}
.barra>button{inline-size:32px;block-size:32px;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:transparent;color:inherit;cursor:pointer}
.barra>button svg{inline-size:17px;block-size:17px}
.barra>button:hover{background:rgba(255,255,255,.22)}.barra>button:focus-visible{outline:2px solid #fff;outline-offset:0}
@media (pointer:coarse){.barra>button{inline-size:40px;block-size:40px}}
@media (prefers-reduced-motion:reduce){.barra{transition:none}}
[popover]{position:fixed;margin:46px 6px auto auto;inline-size:min(360px,calc(100vw - 16px));max-block-size:min(70vh,560px);overflow:auto;border:1px solid #7d8797;border-radius:12px;background:#fff;color:#14202b;padding:12px;font:14px/1.4 system-ui,sans-serif;box-shadow:0 12px 32px #0004}
[popover] h2{font-size:15px;margin:0 0 8px}
[popover] .acoes{display:flex;gap:6px;flex-wrap:wrap;margin-block-end:8px}
[popover] button,[popover] input{font:inherit;color:inherit}
[popover] .acoes button,.fechar{border:1px solid #7d8797;border-radius:8px;background:#f1f4f7;min-block-size:36px;padding:0 10px;cursor:pointer}
[popover] input[type=search]{inline-size:100%;box-sizing:border-box;min-block-size:38px;border:1px solid #7d8797;border-radius:8px;padding:0 10px;margin-block-end:8px}
ul{list-style:none;margin:0;padding:0;display:grid;gap:4px}
li button{display:grid;grid-template-columns:44px 1fr;column-gap:8px;inline-size:100%;text-align:start;border:1px solid #c7cfd7;border-radius:8px;background:#fff;padding:6px;cursor:pointer}
li button[aria-pressed=true]{border:2px solid #245b78;background:#eef5fa}
li i{grid-row:span 2;block-size:30px;border-radius:5px;border:1px solid #0003}
li small{color:#4a5866}
.cores{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-block:6px 10px}[popover] h3{font-size:13px;margin:8px 0 0}select{font:inherit;min-block-size:34px;border:1px solid #7d8797;border-radius:6px;background:#fff;color:#14202b}input[type=range]{inline-size:140px}
.cores button{block-size:36px;border-radius:8px;border:2px solid #0002;cursor:pointer}
.cores button[aria-pressed=true]{outline:3px solid #14202b;outline-offset:1px}
fieldset{border:1px solid #c7cfd7;border-radius:8px;margin:8px 0 0;padding:8px}
label{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-block:6px}
input[type=color]{inline-size:56px;block-size:36px;border:1px solid #7d8797;border-radius:6px;padding:2px;background:#fff}
.nota{font-size:12px;color:#4a5866;margin:6px 0 0}
.status{position:absolute;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%)}
@media print{:host{display:none!important}}
@media(max-width:380px){.barra>button{padding:0 7px}}
</style>
<div class="barra" role="toolbar" aria-label="Aparência do site">
 <button type="button" class="design" aria-label="Novo design" aria-haspopup="dialog"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="5" rx="1"/><rect x="13" y="10" width="8" height="11" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/></svg></button>
 <button type="button" class="tema" aria-label="Novo tema: escolher ou personalizar cores" aria-haspopup="dialog" title="Novo tema: paletas e cores personalizadas"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5S14 15 15.5 15H18a3 3 0 0 0 3-3c0-5-4-9-9-9z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10.5" cy="7" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/></svg></button>
 <button type="button" class="modo" aria-label="Alternar claro/escuro"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg></button>
 <button type="button" class="original" aria-label="Voltar ao original" title="Restaurar a aparência original do site (design, cores e modo)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v5h5"/></svg></button>
</div>
<div popover id="pd" role="dialog" aria-label="Escolher design">
 <h2>Escolher entre ${MODELOS.length} designs</h2>
 <div class="acoes"><button type="button" class="sorteio">Sortear tudo (design, cores e claro/escuro)</button><button type="button" class="sodesign">Sortear só o design</button><button type="button" class="orig">Restaurar original</button><button type="button" class="pausa" aria-pressed="false">Pausar animações</button><button type="button" class="fechar">Fechar</button></div>
 <input type="search" placeholder="Buscar por nome ou categoria" aria-label="Buscar design"><ul></ul>
</div>
<div popover id="pt" role="dialog" aria-label="Escolher tema de cores">
 <h2>Novo tema · cores</h2>
 <div class="acoes"><button type="button" class="semtema">Cores do design</button><button type="button" class="fechar">Fechar</button></div>
 <div class="cores" role="group" aria-label="Paletas prontas"></div>
 <div class="acoes"><button type="button" class="surpresa">Surpresa: visual aleatório</button><button type="button" class="desfazer">Voltar ao anterior</button></div>
 <h3>Cores sólidas</h3><div class="cores solidas" role="group" aria-label="Cores sólidas"></div>
 <h3>Metalizados e degradês</h3><div class="cores metais" role="group" aria-label="Metalizados e degradês"></div>
 <fieldset><legend>Personalizar</legend>
  <label>Cor principal <input type="color" class="cp" value="#245b78"></label>
  <label>Segunda cor (degradê) <input type="color" class="cs" value="#c9a227"></label>
  <label>Cor de fundo <input type="color" class="cf" value="#f5f7f9"></label>
  <label>Estilo <select class="ce"><option value="solido">Sólido</option><option value="suave">Degradê suave</option><option value="forte">Degradê forte</option><option value="metal">Metalizado (brilho)</option></select></label>
  <label>Transparência dos cartões <input type="range" class="cv" min="0" max="70" step="5" value="0" aria-valuetext="opaco"></label>
  <div class="acoes"><button type="button" class="aplicar">Aplicar minhas cores</button><button type="button" class="limpar">Limpar personalização</button></div>
 </fieldset>
 <fieldset><legend>Ajustes da tela</legend>
  <label>Contraste <select class="aj-contraste"><option value="0">Normal</option><option value="1">Alto</option><option value="2">Máximo</option></select></label>
  <label>Brilho <input type="range" class="aj-brilho" min="-2" max="2" step="1" value="0"></label>
  <label>Saturação <input type="range" class="aj-saturacao" min="-2" max="2" step="1" value="0"></label>
  <label>Tons <select class="aj-tons"><option value="neutro">Neutros</option><option value="quente">Quentes</option><option value="frio">Frios</option><option value="sepia">Sépia</option><option value="cinza">Escala de cinza</option></select></label>
  <p class="nota">Texto, botões e linhas recalculam o contraste a cada mudança. Alertas clínicos mantêm as cores próprias.</p>
 </fieldset>
</div>
<span class="status" role="status"></span>`;
    const $ = s => sombraDom.querySelector(s);
    btDesign = $(".design"); btTema = $(".tema"); btModo = $(".modo"); status = $(".status");
    painelD = $("#pd"); painelT = $("#pt"); lista = $("#pd ul"); busca = $("#pd input");
    const abre = p => { try { p.showPopover(); } catch {} };
    const abreLista = () => { preencheLista(); abre(painelD); busca.focus(); };
    let segura=0, abriu=false;
    btDesign.addEventListener("pointerdown", () => { abriu=false; segura=setTimeout(() => { abriu=true; abreLista(); }, 550); });
    for (const ev of ["pointerup","pointercancel","pointerleave"]) btDesign.addEventListener(ev, () => clearTimeout(segura));
    btDesign.addEventListener("contextmenu", e => { e.preventDefault(); abreLista(); });
    btDesign.addEventListener("click", e => { if (abriu) { abriu=false; return; } if (e.shiftKey||e.altKey) { abreLista(); return; } sorteia(); preencheLista(); });
    for (const p of [painelD, painelT]) p.addEventListener("toggle", e => host.toggleAttribute("aberto", e.newState==="open"));
    btDesign.addEventListener("keydown", e => { if (e.key==="ArrowDown") { e.preventDefault(); preencheLista(); abre(painelD); busca.focus(); } if (e.key==="Home") { e.preventDefault(); escolhe(null); } });
    $(".sorteio").addEventListener("click", () => { sorteiaTudo(); preencheLista(); });
    $(".sodesign").addEventListener("click", () => { sorteia(); preencheLista(); });
    $(".orig").addEventListener("click", () => { window.__ivacAparencia.restaurar(); preencheLista(); });
    busca.addEventListener("input", preencheLista);
    sombraDom.querySelectorAll(".fechar").forEach(b => b.addEventListener("click", () => { try { b.closest("[popover]").hidePopover(); } catch {} }));
    let historico = [];
    const guarda = () => { historico.push(JSON.stringify(estado)); if (historico.length>20) historico.shift(); };
    window.addEventListener("ivac-aparencia-sorteio", () => marcaTemas());
    const marcaTemas = () => sombraDom.querySelectorAll(".cores button").forEach(x => x.setAttribute("aria-pressed", String(+x.dataset.i===estado.tema && !estado.personal)));
    const leAjustes = () => { const a = estado.ajustes||AJ0; $(".aj-contraste").value=a.contraste; $(".aj-brilho").value=a.brilho; $(".aj-saturacao").value=a.saturacao; $(".aj-tons").value=a.tons; };
    const lePessoal = () => { const p = estado.personal; if (!p) return; if (p.principal) $(".cp").value=p.principal; if (p.segunda) $(".cs").value=p.segunda; if (p.fundo) $(".cf").value=p.fundo; $(".ce").value=p.estilo||"solido"; $(".cv").value=Math.round((p.vidro||0)*100); };
    const amostra = ps => ps.length===1 ? ps[0] : `linear-gradient(135deg,${ps.join(",")})`;
    TEMAS.forEach(([nome, ps, tipo], i) => { const b = document.createElement("button"); b.type="button"; b.dataset.i=i; b.style.background=amostra(ps); b.title=nome; b.setAttribute("aria-label",(tipo==="metal"?"Metalizado ":tipo==="degrade"?"Degradê ":"Cor ")+nome);
      b.addEventListener("click", () => { guarda(); estado.tema=i; estado.personal=null; salva(); aplica(); marcaTemas(); });
      $(tipo ? ".metais" : ".solidas").append(b); });
    marcaTemas();
    btTema.addEventListener("click", () => { leAjustes(); lePessoal(); abre(painelT); });
    $(".semtema").addEventListener("click", () => { guarda(); estado.tema=null; estado.personal=null; salva(); aplica(); marcaTemas(); });
    $(".cv").addEventListener("input", e => e.target.setAttribute("aria-valuetext", e.target.value==="0" ? "opaco" : e.target.value+"% transparente"));
    $(".aplicar").addEventListener("click", () => { guarda(); estado.personal = { principal: $(".cp").value, segunda: $(".cs").value, fundo: $(".cf").value, estilo: $(".ce").value, vidro: +$(".cv").value/100 }; estado.tema=null; salva(); aplica(); marcaTemas(); });
    $(".limpar").addEventListener("click", () => { guarda(); estado.personal=null; salva(); aplica(); });
    for (const k of ["contraste","brilho","saturacao","tons"]) $(".aj-"+k).addEventListener("change", e => {
      guarda(); estado.ajustes = Object.assign({}, AJ0, estado.ajustes||{}, { [k]: k==="tons" ? e.target.value : +e.target.value });
      if (JSON.stringify(estado.ajustes)===JSON.stringify(AJ0)) estado.ajustes=null; salva(); aplica(); });
    const sorteio = (lista) => lista[Math.floor(Math.random()*lista.length)];
    const corAleatoria = (sMin,sMax,lMin,lMax) => deHsl([Math.random(), sMin+Math.random()*(sMax-sMin), lMin+Math.random()*(lMax-lMin)]);
    $(".surpresa").addEventListener("click", () => { // visual totalmente aleatório: exótico, despojado ou profissional
      guarda();
      const perfil = sorteio(["exotico","despojado","profissional"]);
      const cfg = { exotico:{s:[.65,1],estilos:["forte","metal","suave"],vidro:[.2,.6],tons:["neutro","quente","frio"],sat:[0,2]},
                    despojado:{s:[.45,.85],estilos:["suave","forte","solido"],vidro:[0,.4],tons:["neutro","quente"],sat:[0,1]},
                    profissional:{s:[.15,.5],estilos:["solido","solido","suave","metal"],vidro:[0,.2],tons:["neutro","frio"],sat:[-1,0]} }[perfil];
      estado.design = proximoDesign();
      estado.modo = Math.random()<.45 ? "escuro" : "claro";
      if (Math.random()<.4) { estado.tema = Math.floor(Math.random()*TEMAS.length); estado.personal=null; }
      else { estado.tema=null; const p1 = corAleatoria(cfg.s[0],cfg.s[1],.3,.55);
        estado.personal = { principal:p1, segunda: perfil==="profissional" ? mix(p1,"#ffffff",.35) : corAleatoria(cfg.s[0],cfg.s[1],.45,.7),
          fundo: estado.modo==="escuro" ? corAleatoria(0,.35,.05,.14) : corAleatoria(0,.3,.93,.99), estilo: sorteio(cfg.estilos), vidro: Math.round((cfg.vidro[0]+Math.random()*(cfg.vidro[1]-cfg.vidro[0]))*20)/20 }; }
      estado.ajustes = { contraste:0, brilho:0, saturacao: cfg.sat[0]+Math.floor(Math.random()*(cfg.sat[1]-cfg.sat[0]+1)), tons: sorteio(cfg.tons) };
      salva(); aplica(); marcaTemas(); leAjustes(); lePessoal(); preencheLista();
      status.textContent = "Visual surpresa " + {exotico:"exótico",despojado:"despojado",profissional:"profissional"}[perfil] + ": " + (byId.get(estado.design)?.[1]||"");
    });
    $(".desfazer").addEventListener("click", () => { const ant = historico.pop(); if (!ant) { status.textContent="Nada para desfazer"; return; } try { const restante=estado.baralho, ciclo=estado.cicloGaleria; Object.assign(estado, JSON.parse(ant)); estado.baralho=restante; estado.cicloGaleria=ciclo; normalizaEstado(); } catch {} salva(); aplica(); marcaTemas(); leAjustes(); lePessoal(); preencheLista(); });
    btModo.addEventListener("click", () => { estado.modo = escuroAgora() ? "claro" : "escuro"; salva(); aplica(); preencheLista(); });
    $(".original").addEventListener("click", () => { guarda(); window.__ivacAparencia.restaurar(); marcaTemas(); leAjustes(); preencheLista(); status.textContent="Aparência original do site restaurada"; });
    btModo.addEventListener("contextmenu", e => { e.preventDefault(); estado.modo="auto"; salva(); aplica(); });
    const btPausa = $(".pausa");
    const marcaPausa = () => { btPausa.setAttribute("aria-pressed", String(!!estado.pausado)); btPausa.textContent = estado.pausado ? "Retomar animações" : "Pausar animações"; };
    btPausa.addEventListener("click", () => { estado.pausado = !estado.pausado; salva(); aplica(); marcaPausa(); });
    marcaPausa();
    avisa(byId.get(estado.design), escuroAgora());
  }
  matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => { if (estado.modo==="auto") aplica(); });
  window.addEventListener("storage", e => { if (e.key===CHAVE) { try { Object.assign(estado, JSON.parse(e.newValue)); normalizaEstado(); } catch {} aplica(); } });

  window.__ivacAparencia = Object.freeze({ versao:VERSAO, total:MODELOS.length, modelos:MODELOS.map(m=>({id:m[0],nome:m[1],categoria:m[2]})),
    escolher:escolhe, sortear:sorteia, sortearTudo:sorteiaTudo, _teste:{ definir:e=>{ estado=Object.assign({v:VERSAO,design:null,baralho:[],tema:null,personal:null,modo:"auto",estilo:"solido",vidro:0,ajustes:null},e); aplica(); return ultimo; }, folha:()=>[...folha.cssRules||[]].length, temas:TEMAS }, restaurar:()=>{ normalizaEstado(); const restante=estado.baralho; estado={v:VERSAO,design:null,baralho:restante,cicloGaleria:CICLO_GALERIA,tema:null,personal:null,modo:"auto",estilo:"solido",vidro:0,ajustes:null}; salva(); aplica(); } });
  aplica();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", monta, { once:true }); else monta();
})();


/* IVAC Legibilidade v1 (20/12/2026) — rede de segurança de contraste para a Aparência v4.5.
   Só age com um design escolhido (:root[data-ivac-design]). Procura textos visíveis cujo contraste com o fundo
   real ficou abaixo de 4,5:1 e troca SÓ a cor do texto (cor do próprio design ou preto/branco, o que der mais contraste).
   Não mexe em alertas clínicos, campos, caixas, posições nem tamanhos. No botão "Original" tudo volta como era. */
(() => {
  "use strict";
  if (window.__ivacLegibilidade) return;
  const raiz = document.documentElement;
  const MARCA = "data-ivac-leg";
  const ALERTA = '[role="alert"],[role="alertdialog"],[aria-live="assertive"],.alert,.alerta,.warning,.warn,.aviso,.danger,.perigo,.risk,.risco,.critico,.critical,.notice,[data-severity],[data-ivac-alerta],.ivac-alerta,[data-ivac-aviso],[data-ivac-risco],[data-ivac-manter]';
  const PULA = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE", "SVG", "PATH", "CANVAS", "IFRAME", "IMG", "VIDEO", "AUDIO", "BR", "HR", "META", "LINK"]);
  const corRe = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)/g;
  const le = s => { corRe.lastIndex = 0; const m = corRe.exec(s || ""); if (!m) return null; let a = m[4] == null ? 1 : (m[4].endsWith("%") ? parseFloat(m[4]) / 100 : parseFloat(m[4])); return [+m[1], +m[2], +m[3], a]; };
  const todas = s => { const r = []; let m; corRe.lastIndex = 0; while ((m = corRe.exec(s || ""))) { let a = m[4] == null ? 1 : (m[4].endsWith("%") ? parseFloat(m[4]) / 100 : parseFloat(m[4])); r.push([+m[1], +m[2], +m[3], a]); } return r; };
  const lin = v => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); };
  const lum = c => .2126 * lin(c[0]) + .7152 * lin(c[1]) + .0722 * lin(c[2]);
  const contraste = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const mistura = (cima, baixo) => { const a = cima[3]; return [cima[0] * a + baixo[0] * (1 - a), cima[1] * a + baixo[1] * (1 - a), cima[2] * a + baixo[2] * (1 - a), 1]; };
  let cache = new WeakMap();
  function fundoDe(el) {
    const camadas = []; let n = el;
    while (n && n.nodeType === 1) {
      if (cache.has(n)) { let base = cache.get(n); for (let i = camadas.length - 1; i >= 0; i--) base = mistura(camadas[i], base); return base; }
      const cs = getComputedStyle(n);
      const img = cs.backgroundImage;
      if (img && img !== "none" && /gradient/.test(img)) {
        const cs2 = todas(img).filter(c => c[3] > 0);
        if (cs2.length) { const m = cs2.reduce((s, c) => [s[0] + c[0], s[1] + c[1], s[2] + c[2], s[3] + c[3]], [0, 0, 0, 0]).map(v => v / cs2.length); if (m[3] >= .5) { camadas.push([m[0], m[1], m[2], Math.min(1, m[3])]); if (m[3] >= .95) break; } }
      }
      const c = le(cs.backgroundColor);
      if (c && c[3] > 0) { camadas.push(c); if (c[3] >= .95) break; }
      n = n.parentElement;
    }
    let base = matchMedia("(prefers-color-scheme: dark)").matches && getComputedStyle(raiz).colorScheme.includes("dark") ? [18, 18, 18, 1] : [255, 255, 255, 1];
    for (let i = camadas.length - 1; i >= 0; i--) base = mistura(camadas[i], base);
    cache.set(el, base);
    return base;
  }
  function temTexto(el) {
    if (/^(INPUT|SELECT|TEXTAREA|BUTTON)$/.test(el.tagName)) return true;
    for (const f of el.childNodes) if (f.nodeType === 3 && f.nodeValue.trim()) return true;
    return false;
  }
  function corDoDesign(nome) { const v = getComputedStyle(raiz).getPropertyValue(nome).trim(); if (!v) return null; const t = document.createElement("i"); t.style.color = v; t.style.display = "none"; document.body.appendChild(t); const c = le(getComputedStyle(t).color); t.remove(); return c; }
  function restaura() {
    document.querySelectorAll("[" + MARCA + "]").forEach(el => {
      const ant = el.getAttribute(MARCA);
      if (ant === "-") el.style.removeProperty("color"); else el.style.setProperty("color", ant.split("|")[0], ant.split("|")[1] || "");
      el.removeAttribute(MARCA);
    });
  }
  let fila = null, rodando = false, corrigidos = 0;
  function varre() {
    if (!(raiz.hasAttribute("data-ivac-design")||raiz.hasAttribute("data-ivac-paleta-original")) || !document.body) return;
    rodando = true; cache = new WeakMap(); corrigidos = 0;
    const opcoes = [corDoDesign("--ivac-texto"), corDoDesign("--ivac-sobre-destaque"), [17, 17, 17, 1], [255, 255, 255, 1]].filter(Boolean);
    const els = Array.from(document.body.querySelectorAll("*"));
    let i = 0;
    const passo = () => {
      const fim = Math.min(els.length, i + 400);
      for (; i < fim; i++) {
        const el = els[i];
        if (PULA.has(el.tagName.toUpperCase()) || el.closest(ALERTA) || !temTexto(el)) continue;
        if (!el.getClientRects().length) continue;
        const cs = getComputedStyle(el);
        if (cs.visibility === "hidden" || parseFloat(cs.opacity) === 0) continue;
        const cor = le(cs.color); if (!cor) continue;
        const fundo = fundoDe(el);
        const texto = cor[3] < 1 ? mistura(cor, fundo) : cor;
        const grande = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.66 && parseInt(cs.fontWeight) >= 700);
        if (contraste(texto, fundo) >= (grande ? 3 : 4.5)) continue;
        let melhor = opcoes[0], mc = 0;
        for (const o of opcoes) { const k = contraste(o, fundo); if (k > mc + .01) { mc = k; melhor = o; } }
        if (!el.hasAttribute(MARCA)) { const v = el.style.getPropertyValue("color"); el.setAttribute(MARCA, v ? v + "|" + el.style.getPropertyPriority("color") : "-"); }
        el.style.setProperty("color", `rgb(${melhor[0] | 0},${melhor[1] | 0},${melhor[2] | 0})`, "important");
        corrigidos++;
      }
      if (i < els.length) setTimeout(passo, 0); else { rodando = false; raiz.setAttribute("data-ivac-leg-corrigidos", String(corrigidos)); }
    };
    passo();
  }
  function agenda(espera) {
    clearTimeout(fila);
    fila = setTimeout(() => { restaura(); raiz.removeAttribute("data-ivac-leg-corrigidos"); if ((raiz.hasAttribute("data-ivac-design")||raiz.hasAttribute("data-ivac-paleta-original"))) requestAnimationFrame(() => requestAnimationFrame(varre)); }, espera);
  }
  window.addEventListener("ivac-aparencia", () => agenda(60));
  new MutationObserver(m => { if (m.some(x => x.attributeName === "data-ivac-design" || x.attributeName === "data-ivac-paleta-original" || x.attributeName === "style" || x.attributeName === "class")) agenda(60); }).observe(raiz, { attributes: true, attributeFilter: ["data-ivac-design", "data-ivac-paleta-original", "class", "style"] });
  const iniciaCorpo = () => {
    new MutationObserver(m => { if (!rodando && (raiz.hasAttribute("data-ivac-design")||raiz.hasAttribute("data-ivac-paleta-original")) && m.some(x => x.type === "childList" && x.addedNodes.length)) agenda(400); }).observe(document.body, { childList: true, subtree: true });
    agenda(300);
  };
  if (document.body) iniciaCorpo(); else document.addEventListener("DOMContentLoaded", iniciaCorpo);
  window.__ivacLegibilidade = { versao: 1, varrer: () => agenda(0), corrigidos: () => corrigidos };
})();
