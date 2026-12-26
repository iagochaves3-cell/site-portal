/* IVAC Aparência v4.5 — Fusão Galeria v5 (431 identidades) + Duet final (adaptações visuais nativas).
   Somente camada visual: não altera HTML, textos, campos, IDs, scripts de cálculo nem a ordem das caixas.
   Biblioteca: coleção vigente do Canva (231 referências públicas + 4 designs da conta, 23/12/2026); a Galeria v5 (431) deixou de ser vigente. As paletas do Novo Tema continuam cores, não designs.
   Instalação: <script defer src="/ivac-aparencia.js"></script> (ou substitua o conteúdo de novo-design.js). */
(() => {
  "use strict";
  if (window.__ivacAparencia) return;
  const VERSAO = 2;
  const MODELOS = [ // Piloto 23/12/2026 + bloco 2 de 24/12/2026 (564 estruturas novas): só referências médicas/saúde e apresentações profissionais do catálogo Canva vigente (36) + 4 designs da conta do titular. O catálogo completo segue no Drive (aditivo).
    ["canva-EAG3y_Q6AEY", "Blue Modern Healthcare Technology Presentation", "Canva · saúde", "e3f8fef7fdff111c215c6a6f2b7683ffffffb5c8cd", "0f1a1c1d282aeef1f2b9c8ca88d1dd111111475052", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHPa2NaLoU", "Pink Red Modern Medical Care Presentation", "Canva · saúde", "fce7e6fef8f82a1b1c6e5e5e2a1b1cffffffcebaba", "1a1112281f20f2eeeecab9bacd989b111111504849", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHSr2ma8Y4", "White Blue Minimalist Modern Pharmacy Project Presentation", "Canva · saúde", "ffffffffffff161f2d696e771f63c6ffffffccced1", "0f141c1d222aeeeff2b9c0ca7ba8ea111111474b52", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHIOoGmhYs", "Blue and White Modern Health and Wellness Presentation", "Canva · saúde", "ffffffffffff16262d646c703d768effffffcccfd1", "0f181c1d262aeef0f2b9c5ca90c0d5111111474e52", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAG-Ya27mZM", "Green and White Modern Medical Clinical Care Presentation", "Canva · saúde", "eff2f1fbfbfb1c292d5c6365636e6affffffc1c6c6", "111b171f2925eef2f0b9cac598cdbb11111148514d", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHBtxKWoTI", "Blue and Red Medical Healthcare Presentation", "Canva · saúde", "e3f3fff7fcff0e224056667b227094ffffffb4c5d5", "0f181c1d262aeef0f2b9c5ca7bc7ea111111474e52", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHJ6sDn53Q", "Red Yellow Clean Professional Kidneys Responsibility Presentation", "Canva · saúde", "fff6edfffcfa000001615d5b9a3839ffffffc7c0b9", "1c0f0f2a1d1df2eeeecab9b9d68f90111111524747", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAG0lKykxds", "White Playful cartoon Pediatric Project Presentation", "Canva · saúde", "fbfbf9fefefd1b1c1c6a6b6a7c6550ffffffcacac8", "1c160f2a241df2f0eecac2b9ecb179111111524c47", 2, 1, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAG_sUsS6B0", "Pink and Blue Illustrated Healthcare Presentation", "Canva · saúde", "ffe3e8fff7f9161c2d645e68606676ffffffccb7bf", "0f131c1d212aeeeff2b9beca8aa0db111111474a52", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHOh7QcD6Q", "Blue and White Simple Illustrated Diabetes Prevention and Care Presentation", "Canva · saúde", "e9f3f5f9fcfc261f2865656a4c6f7affffffbec4c8", "0f191c1d272aeef1f2b9c6ca92c4d3111111474f52", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHZFrTctfU", "Light Green Blue and White Modern Pharmacy Pharmacology Presentation", "Canva · saúde", "fcfcfafefefe0d55554e6f6f5b707cffffffc7d7d6", "0f171c1d252aeef0f2b9c4ca97bace111111474d52", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHGzvU35Pg", "Pink and Red Medical Illustrated Project Presentation", "Canva · saúde", "f8efeffdfbfb2d1616746363856061ffffffcbbfbf", "1c0f102a1d1ef2eeeecab9baec797c111111524748", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHFBXgWcD0", "Pink Blue and White Illustrated Medical Group Presentation", "Canva · saúde", "fefdfdfffefe2d161976686a86676cffffffd0cacb", "1c0f112a1d1ff2eeeecab9bce97c8d111111524748", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAG9bm4f5oM", "Pink and Blue Playful Medical Project Presentation", "Canva · saúde", "fff5ecfffcfa0c27335e696d497296ffffffcac8c3", "0f161c1d242aeef0f2b9c2ca98b4cd111111474c52", 2, 1, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAG0Elu351A", "Blue and White Simple Physical Therapy Presentation", "Canva · saúde", "eff2f8fbfbfd161d2d5e636e5f6982ffffffbfc3cb", "0f131c1d212aeeeff2b9beca8aa3db111111474a52", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAG1TeLjzNM", "Green and Blue Illustrated Microbiology Presentation", "Canva · saúde", "f5f5f5fcfcfc31313169696965725affffffcacaca", "151c0f232a1deff2eec1cab9afcd981111114c5247", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHFnrhUlbs", "Red and Pink Illustrated Human Anatomy Presentation", "Canva · saúde", "fef7f1fffdfb2d17167667647d6562ffffffd0c6c1", "1c100f2a1e1df2eeeecabbb9d6958f111111524847", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAGEF6qCAQM", "Blue Illustrative Innovation in Medicine Presentation", "Canva · saúde", "eef7fffafdff161f2d5e6670606b7bffffffbec7d1", "0f141c1d222aeeeff2b9c0ca86aadf111111474b52", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHQWti_TKY", "Grey Blue Modern Minimalist Medical Case Report Presentation", "Canva · saúde", "e5eefdf8fafe2928225f626331705dffffffbcc2cd", "0f1c181d2a26eef2f0b9cac595d0be11111147524e", 12, 13, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHNX5Zday4", "Navy White Modern Professional Clinical Case Presentation", "Canva · saúde", "fefff1fffffb0e23555e6b820e2b62ffffffc9cfcf", "0f141c1d222aeeeff2b9bfca79a1ec111111474b52", 12, 13, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHNzhgR3xQ", "Blue Orange Gradient Modern Medical Case Review Presentation", "Canva · saúde", "eff2f8fbfbfd161d2d5e636e486bb8ffffffbfc3cb", "0f131c1d212aeeeff2b9bfca91a6d4111111474a52", 12, 13, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAG1quLtr8c", "Pink and Blue Playful Modren Pediatrics Project Presentation", "Canva · saúde", "f8f7f3fdfdfc16242d61686c496d81ffffffc6c9c7", "0f171c1d252aeef0f2b9c4ca89bedc111111474d52", 2, 1, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAG73U7UHDc", "Blue and White Modern Business Proposal Presentation", "Canva · apresentação profissional", "f5f2eefcfbfa16262d60686a447486ffffffc4c5c4", "0f181c1d262aeef0f2b9c5ca92c1d3111111474e52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAGumw_v_CU", "Blue and Beige Simple Project Proposal Presentation", "Canva · apresentação profissional", "f7f5edfdfcfa16192d6768702e376effffffc6c5c3", "0f111c1d1f2aeeeef2b9bcca939cd2111111474852", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAG2HqgKuIM", "Dark Blue Gradient Modern Professional Presentation", "Canva · apresentação profissional", "eff3f8fbfcfd0000005b5c5e1f3d60ffffffbabec1", "010101101010eef0f2b9c1ca8bafda1111113c3d3d", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHUh_rP8q4", "Blue and White Simple Minimalist Project Proposal Presentation", "Canva · apresentação profissional", "ebf1f7f9fbfd161f2d5d646e1f63c6ffffffbcc3cb", "0f141c1d222aeeeff2b9c0ca7ba8ea111111474b52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAFbWcD5qZQ", "Blue & white company profile presentation", "Canva · apresentação profissional", "f8f8f7fdfdfd16202d61676e004aabffffffc6c8cb", "0f151c1d232aeeeff2b9c1ca79abec111111474c52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAGzadbxooM", "White Red and Black Simple Professional Minimalist Pitch Deck Company Presentation", "Canva · apresentação profissional", "faf9f9fefdfd0000005f5f5f776a68ffffffc3c2c2", "1c110f2a1f1df2eeeecabcb9d69b8f111111524847", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHKXlQWWlg", "Sage Green and Cream Minimalist Professional Simple Project Presentation", "Canva · apresentação profissional", "f5f0eafcfbf909090863615e646c59ffffffc1bdb8", "161b1124291ff0f2eec3cab9b5cd981111114c5148", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAEbaOSGN8E", "White Brown Accent Simple Corporate Serifs Presentation", "Canva · apresentação profissional", "ffffffffffff2b20177069647e6b5bffffffd0cecc", "1c150f2a231df2f0eecac1b9cdb198111111524c47", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHMuu_eo2A", "Blue Gray Professional Data Analysis Presentation", "Canva · apresentação profissional", "f5f6f8fcfcfd17202b60666d3a4f6cffffffc4c7cb", "0f151c1d232aeeeff2b9c0ca98aecd111111474c52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHIKEtFhd0", "Black White and Orange Modern Academic Presentation", "Canva · apresentação profissional", "f1f4f6fbfcfc25343b5c646825343bffffffc4cacd", "25343b324047eef0f2b9c5ca98bccd111111576369", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAG6iFbgj_g", "Red and White Modern Thesis Defense Presentation", "Canva · apresentação profissional", "f8eff1fdfbfb5d031689545e660a1cffffffd6bbc1", "1c0f122a1d20f2eeefcab9bdec7990111111524749", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAG3J_M-f10", "White Blue Modern Minimalist Project Presentation", "Canva · apresentação profissional", "f3f4f6fcfcfc01252b54686c51728affffffbec6c9", "10171b1e2529eef0f2b9c3ca98b7cd111111484d51", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAG6E9_qlU4", "Blue Minimalist Abstract Academic Thesis Defense Presentation", "Canva · apresentação profissional", "edeeeffafafb002b604c6380526885ffffffb9c3d0", "0f151c1d232aeeeff2b9c0ca98aecd111111474c52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAFCIe0t_g0", "Conference Research Education Presentation", "Canva · apresentação profissional", "f7faeffdfefb04050460625d7b6864ffffffc2c4bb", "1c110f2a1f1df2eeeecabcb9ea8e7b111111524847", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHCk4dOw_M", "Light Blue Modern Anatomy Medical Group Project Presentation", "Canva · saúde", "fcfdfefefeff16232d626a705f7483ffffffc9cdd0", "0f171c1d252aeef0f2b9c3ca8fb9d6111111474d52", 12, 13, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAG5l1PrqTc", "Green Modern Illustrative Professional Nursing Care Presentation", "Canva · saúde", "eff5f8fbfcfd16242d5e686e2b495affffffbfc7cb", "0f171c1d252aeef0f2b9c4ca97bace111111474d52", 2, 1, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAHND9DOz8M", "Blue And Purple Modern Illustrated Neurology Medical Presentation", "Canva · saúde", "dde1fef5f7ff000138545683000138ffffffacb0d2", "0f0f1c1d1d2aeeeef2b9baca8082ed111111474752", 2, 1, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAHE0Zp1lVE", "Blue And White Modern Illustrated Medical Presentation", "Canva · saúde", "f4fcfffcfeff16212d5f687055708bffffffc3ccd1", "0f161c1d242aeef0f2b9c2ca81b3e4111111474c52", 2, 1, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAHKTpfHTSQ", "Blue And White Illustrated Pneumonia Medical Presentation", "Canva · saúde", "ffffffffffff2d1816776a69a35950ffffffd1cccc", "1c100f2a1e1df2eeeecabbb9ea867b111111524847", 2, 1, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAHE_3eB9VA", "Red And Pink Modern Illustrated Heart Disease Presentation", "Canva · saúde", "fee0e0fff6f62d161a70595bb33c51ffffffd0b4b4", "1c0f112a1d1ff2eeefcab9bcd98c9a111111524748", 2, 1, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAG188E0qgE", "Blue And Red Flat Medicine Project Presentation", "Canva · saúde", "fcfdfdfefefe16262d626c705c727affffffc9cecf", "0f191c1d272aeef1f2b9c6ca7ccbe9111111474f52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHRRFn3XTA", "Pink Blue And Yellow Illustrated Medical Presentation", "Canva · saúde", "fefaf6fffefc16202d686d73616f80ffffffcbcaca", "0f151c1d232aeef0f2b9c1ca87afde111111474c52", 2, 1, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAHCH7ifv9I", "Green And White Minimalist Health Awareness Presentation", "Canva · saúde", "ffffffffffff182a21656f69457b61ffffffccd0ce", "101c161e2a24eef2f0b9cac298cdb311111148524c", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAG3MJKEqp8", "Beige And Pink Playful Medical Group Project Presentation", "Canva · saúde", "fff7e4fffdf72d161677675f8f5b5affffffd1c6b7", "1c0f0f2a1d1df2eeeecab9b9ea7d7b111111524747", 2, 1, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAGo7qfdNWY", "Blue And White Modern Medical Presentation", "Canva · saúde", "efeff8fbfbfd0000005b5b5e5e61c4ffffffbabac1", "010102101011eeeef2b9baca7c7fe91111113c3c3e", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHDYLVqJrM", "Green And White Modern Minimalist Pharmaceutical Presentation", "Canva · saúde", "e9efecf9fbfa1e2d1c5b655b2e736cffffffbcc4be", "0f1c1b1d2a29eef2f1b9cac991d4ce111111475250", 12, 13, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAGoRzXqUTI", "Blue Modern Healthcare Medical Presentation", "Canva · saúde", "eff5f8fbfcfd12173b61667c1d6fa2ffffffbec4ce", "0f171c1d252aeef0f2b9c4ca7dbfe8111111474d52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHKSkGwrqs", "Soft Pink And Beige Minimalist Decorative Healthcare Presentation", "Canva · saúde", "fbf8f1fefdfb2a1819736866766667ffffffcdc7c1", "1c10112a1e1ff2eeeecab9bacd989b111111524848", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHKqNtnQ5Q", "Blue And White Illustrated Medical Project Presentation", "Canva · saúde", "fcfcfcfefefe17262b636b6e626c70ffffffcacdce", "0f191c1d272aeef1f2b9c6ca98bfcd111111474f52", 2, 1, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAG1He7VsOE", "Pink And Green Illustrated Medicine Presentation", "Canva · saúde", "f6fffefcffff2d161d73696c955c6effffffcacccc", "1c0f132a1d21f2eeefcab9bfec799d11111152474a", 2, 1, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAGmIpchclE", "White And Green Minimalist Medical Presentation", "Canva · saúde", "fefefeffffff1214176c6d6f746a60ffffffcacbcb", "1c160f2a241df2f0eecac2b9cdb298111111524c47", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHYwOIf0II", "White Blue Minimalist Modern Medical Presentation", "Canva · saúde", "f8f8f8fdfdfd16202d61676e616f81ffffffc6c8cb", "0f151c1d232aeeeff2b9c1ca94aed1111111474c52", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHHcC4QOgI", "Navy And Blue Illustrated Medical Project Presentation", "Canva · saúde", "eff4f8fbfcfd16222d5e676e1f4e7affffffbfc6cb", "0f161c1d242aeef0f2b9c2ca85b4e0111111474c52", 2, 1, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAHCH7aKxro", "Blue Modern Medical Healthcare Presentation", "Canva · saúde", "eff4f8fbfcfd16222d5e676e044d91ffffffbfc6cb", "0f161c1d242aeef0f2b9c2ca79b5ec111111474c52", 2, 1, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAHBLw1T5GM", "White And Green Modern Medical Healthcare Presentation", "Canva · saúde", "f2f7f7fbfdfd0f4735516e66566b65ffffffc0d0cc", "0f1c181d2a26eef2f0b9cac598cdbe11111147524e", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHIqlNn4pc", "Teal And White Modern Medical Case Report Presentation", "Canva · saúde", "fdfefefeffff000000606161597676ffffffc5c6c6", "111b1b1f2929eef1f2b9caca98cccd111111485051", 12, 13, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAGmJDSZ08o", "Blue White And Gray Modern Medical Presentation", "Canva · saúde", "fbfcfcfefefe2527216a6c686b6f86ffffffcccdcc", "11121b1f2029eeeef2b9bcca98a0cd111111484951", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHKE4e3Ncg", "Cream Blue And Pink Illustrated Intensive Care Unit Medical Project Presentation", "Canva · saúde", "fefae8fffef904050563625b5a7078ffffffc7c4b6", "0f181c1d262aeef0f2b9c6ca80c9e5111111474e52", 2, 1, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAHLAk5l5h0", "Blue And Teal Modern Health Presentation", "Canva · saúde", "ffffffffffff161f2d696e7708418effffffccced1", "0f151c1d232aeeeff2b9c1ca79aaec111111474c52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAG72jugJMs", "Blue Playful Modern Basic Patient Assessment In Nursing Presentation", "Canva · saúde", "eff4f8fbfcfd16222d5e676e346d9dffffffbfc6cb", "0f161c1d242aeef0f2b9c3ca8bb6da111111474c52", 2, 1, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAG-f1MocwI", "Blue And Pink Playful Flat Illustrated Medical Presentation", "Canva · saúde", "fefffeffffff16242d636b70526f82ffffffcbcfd0", "0f171c1d252aeef0f2b9c4ca94b9d1111111474d52", 2, 1, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAHOHNixuuI", "Green Sage Aesthetic Minimalist Medical Presentation", "Canva · saúde", "fffff7fffffd162d196470622e6d38ffffffccd1c6", "0f1c111d2a1feef2eeb9cabc93d29d111111475248", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHQGOZWJqk", "Green Blue Medical Healthcare Presentation", "Canva · saúde", "eff8f8fbfdfd033e3f4a6a6a4e7172ffffffbbcfcf", "0f1c1c1d2a2aeef1f2b9caca8dd6d8111111475152", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAGsQE4TmlA", "Navy Blue And Gold Elegant Company Presentation", "Canva · saúde", "f0f2f7fbfbfd171c2c5e626d2f3a5affffffc0c3ca", "0f121c1d202aeeeff2b9beca98a5cd111111474952", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAG7_QQYpKc", "Teal And Blue Palyful Illustrative Infection Prevention Nursing Presentation", "Canva · saúde", "eff8f7fbfdfd162d2a58686631766effffffbfcbca", "0f1c1b1d2a29eef2f1b9cac993d2cb111111475250", 2, 1, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAHWkyXC4zg", "Purple And Blue Modern Illustrated Nursing Care Group Project Presentation", "Canva · saúde", "f7ebfffdf9ff21182a675e6f402f51ffffffc8bdd0", "16101b241e29f0eef2c2b9cab298cd1111114c4851", 2, 1, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAGwx8teAU8", "Blue And Grey Modern Geometric Simple Minimalist Pitch Deck Presentation", "Canva · saúde", "f2f2f3fbfbfc0b163f5e657c1e3489ffffffbfc2cb", "0f121c1d202aeeeff2b9bdca8196e4111111474952", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHMuGeCWq8", "Blue And Red Illustrated The Science Of Healing Presentation", "Canva · saúde", "effffffbffff291f1968686547352bffffffc3cecc", "1b141029221ef2efeecabfb9cdab98111111514b48", 2, 1, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAHKRhQxMUg", "Blue Red And White Modern Cataract Awareness Presentation", "Canva · saúde", "e3fdfaf7fefe0815255b6d76806a58ffffffb3cacb", "1c150f2a231df2f0eecac1b9ecad79111111524c47", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHRHpUvDZA", "Beige And Green Pink Illustrated Healthcare Group Project Presentation", "Canva · saúde", "ffe9e1fff9f7162d2b5e635f4b6f6cffffffccc0b9", "0f1c1b1d2a29eef2f1b9cac996cfcc111111475250", 2, 1, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAHVa_kK2fk", "Blue And White Illustrated Minimalist Neurology Presentation", "Canva · saúde", "f9fafefdfeff050a2e62657d686b9cffffffc3c5d0", "10111b1e1f29eeeef2b9baca989bcd111111484851", 2, 1, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAHSgqrl2Y0", "Navy Blue Cyan And White Modern Minimalist Neurology Medical Presentation", "Canva · saúde", "ffffffffffff01033c626386437284ffffffc7c8d4", "0f191c1d272aeef1f2b9c6ca93c0d2111111474f52", 12, 13, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHKBkiKY_c", "Purple And Pink Modern Brain Awareness Presentation", "Canva · saúde", "e7e2f9f8f7fd5006447b517b72577effffffc6b2d1", "180f1c261d2af0eef2c5b9cabd97ce1111114e4752", 12, 13, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHak9FIw2s", "Pale Yellow Blue And Orange Illustrated Neurology Presentation", "Canva · saúde", "fff6d8fffcf4161e2d696a684e6ca2ffffffccc6b2", "0f141c1d222aeeeff2b9bfca98abcd111111474b52", 2, 1, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAHYhOek5ds", "Blue White And Light Blue Illustrated Neuron Presentation", "Canva · saúde", "e8f6fff9fcff16262d5c6970586d76ffffffbac8d1", "0f181c1d262aeef0f2b9c5ca79c9ec111111474e52", 2, 1, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAHUrBOPPLQ", "Monochrome Grey Simple The Amazing Brain Presentation", "Canva · saúde", "eeeeeefafafa1616166363635f6b78ffffffbebebe", "131618212426eef0f2b9c1ca98b1cd1111114a4c4e", 12, 13, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHaqfB5X3s", "Blue And White Modern Minimalist Neurology Medical Presentation", "Canva · saúde", "fdfefffeffff16212d686f775e6a78ffffffcacdd1", "0f151c1d232aeef0f2b9c1ca83b1e2111111474c52", 12, 13, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAG8haTGPOk", "Blue Modern Autoimmune Disease Presentation", "Canva · saúde", "eff1f8fbfbfd010b495b628c0b3adcffffffbbbed2", "010b4a101a55eeeff2b9bdca7993ec1111113c4474", 12, 13, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHOx2NySgU", "Red And Blue Dynamic Neuroscience Presentation", "Canva · saúde", "f1eff8fbfbfd120312675d6930235affffffc0bbc5", "0e030d1c121cefeef2bdb9caa191d4111111463e46", 12, 13, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAGoZwp0nz8", "Red Modern Autoimmune Disease Presentation", "Canva · saúde", "f8f0effdfbfb3c0c0d7c5e5e9f2c24ffffffcfbebd", "3a0c0d461b1cf2eeeecabab9e38982111111684445", 12, 13, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHW7_WgcYk", "Lime Green Black And White Modern Critical Thinking Education Presentation", "Canva · saúde", "f5f8effcfdfb110d0f6866645e7236ffffffc3c4be", "181c0f262a1df0f2eec5cab9c6ec791111114e5247", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHQf0BWwHs", "Blue Modern Bioluminescent Visual Presentation", "Canva · saúde", "eff0f8fbfbfd0102325b5c7d253390ffffffbbbccc", "010339101245eeeef2b9bbca8591e01111113c3e67", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAG5Vg9L3Ws", "Pink Blue And Orange Illustrated Mental Health Presentation", "Canva · saúde", "ddedfcf5fafe0e1e4b5462805b6a78ffffffafbfd5", "0f161c1d242aeef0f2b9c3ca79b7ec111111474c52", 2, 1, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAHVPbA9wTE", "Red And White Simple Modern Human Lungs Project Presentation", "Canva · saúde", "fbf8f5fefdfc2d1616756766ae5451ffffffcec6c4", "1c100f2a1e1df2eeeecabab9e18784111111524847", 12, 13, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHUpreZ3ok", "Light Blue Soft Blue And Coral Red Modern Medical Pneumonia Presentation", "Canva · saúde", "eff3fffbfcff161e2d5e64704367a5ffffffbfc4d1", "0f141c1d222aeeeff2b9c0ca92aad3111111474b52", 12, 13, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHC5lYxyvI", "Blue And Purple Symptoms Of Disease Illustrated Group Project Presentation", "Canva · saúde", "ecf6fffafcff18181964676a7c644effffffbdc5cc", "1c150f2a231df2f0eecac1b9ecaf79111111524c47", 2, 1, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAG_Abw1ihU", "Blue Illustrated Human Respiratory System Group Project Presentation", "Canva · saúde", "f0f2fffbfbff16172d6465776568a3ffffffc0c2d1", "0f101c1d1e2aeeeef2b9baca8b8fda111111474852", 2, 1, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAHbU_-s4BU", "Pink Minimalist Illustrated Understanding Pneumonia Medical Presentation", "Canva · saúde", "ffedf3fffafc2d161e705e647b646cffffffd1bec4", "1c0f142a1d22f2eeefcab9bfe97ca311111152474b", 2, 1, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAHL9nGrnfY", "Red And Pink Illustrated Lungs Respiratory Health Presentation", "Canva · saúde", "ffeceefffafa2d161a705d60a7485affffffd1bdbf", "1c0f122a1d20f2eeefcab9bcdd8898111111524749", 2, 1, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAHX3feiBmU", "Electric Blue Gradient 3D Dna Structure Science Presentation", "Canva · saúde", "e2e6faf7f8fe16192d5a5d6f5e6175ffffffb5b9cd", "0f111c1d1f2aeeeef2b9bcca8995dc111111474852", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHI8s8kQQo", "Purple And Pink Modern Cancer Awareness Presentation", "Canva · saúde", "fefefeffffff25172b71697577687effffffcecbd0", "180f1c261d2af0eef2c5b9cabd98cd1111114e4752", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAG3iOReUBw", "Pastel Human Respiratory System Anatomy Presentation", "Canva · saúde", "fae9e1fef9f72d1a166f5e597e625bffffffcdbbb4", "1c120f2a201df2efeecabcb9d79b8e111111524947", 12, 13, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHcd39wUmk", "Blue Modern Medical Illustration Group Project Presentation", "Canva · saúde", "e0fefff6ffff16242d596b7058707fffffffb4ced1", "0f171c1d252aeef0f2b9c4ca92bad3111111474d52", 2, 1, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAHJcarfsgg", "Blue And White Illustrative Nurse Profession Presentation", "Canva · saúde", "fefffeffffff000000616161617278ffffffc6c7c6", "0f191c1d272aeef1f2b9c7ca86cbdf111111474f52", 2, 1, 70, 18, 3, 0, 0, 0, 0],
    ["canva-EAHa2lrrnQA", "Blue White Illustrated Healthcare Pharmacy Presentation", "Canva · saúde", "ecf3f6fafcfc0101015a5d5e826546ffffffb8bec0", "1c160f2a241df2f0eecac2b9ddb488111111524c47", 2, 1, 70, 14, 3, 0, 0, 0, 0],
    ["canva-EAFyAou1VO8", "Cream And Green Illustrative Science Project Presentation", "Canva · saúde", "f7f2ecfdfbfa23100b6e615c606e6affffffc8c0bb", "101c191e2a27eef2f1b9cac698cdc011111148524f", 2, 1, 70, 16, 3, 0, 0, 0, 0],
    ["canva-EAHYrXiV1-c", "Green And White Modern Healthcare Presentation", "Canva · saúde", "f6f7f9fcfdfd16272d606a6f236982ffffffc5c9cc", "0f191c1d272aeef1f2b9c6ca86c7df111111474f52", 12, 13, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHIS4Lh3Rg", "Blue Red And White Illustration Minimalist Healthy Presentation", "Canva · saúde", "eff6f8fbfcfd0000005b5d5e5c7179ffffffbac0c1", "0f191c1d272aeef1f2b9c6ca7ecae7111111474f52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHG5ju54yg", "Green Modern Nutrition Wellness Pitch Deck Presentation", "Canva · saúde", "f5f8effcfdfb2929086b6c565c782affffffc8cabc", "171c0f252a1df0f2eec4cab9bdd78e1111114d5247", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHadrQ6eQA", "Teal Green And Purple Minimalist Health Presentation", "Canva · saúde", "ffffffffffff0151504e7675347c70ffffffc7d9d8", "0f1c1a1d2a28eef2f1b9cac78fd6ca111111475250", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAG--M7vw_g", "Blue White And Black Modern Holistic Health Presentation", "Canva · saúde", "f6f6f6fcfcfc1f1f20666666646b74ffffffc7c7c7", "0f151c1d232aeef0f2b9c1ca94b0d1111111474c52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHMd_RWbzo", "Pink And Red Illustrated Health Presentation", "Canva · saúde", "fee3e4fff7f72d2416695d5575603fffffffd0b9b7", "1c170f2a251df2f0eecac4b9ecc079111111524d47", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHZpLJi80M", "Blue And Cyan Geometric Health Awareness Presentation", "Canva · saúde", "eff5f8fbfcfd0000005b5d5e5c7079ffffffbabfc1", "0f181c1d262aeef0f2b9c5ca7dc9e8111111474e52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAGwzWbyCqc", "Blue Healthcare Medicine Group Project Presentation", "Canva · saúde", "fef8f5fffdfc16252d63696d26769bffffffcbcac9", "0f181c1d262aeef0f2b9c5ca84c4e1111111474e52", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHV_1Y66_o", "Red And White Illustrated First Aid Preparedness Medical Presentation", "Canva · saúde", "fdfcfafefefe241a18706a68826361ffffffcdcac8", "1c100f2a1e1df2eeeecabab9e18984111111524847", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHOrYHEBWY", "Blue And Red Illustrated Modern First Aid For Heart Attack Presentation", "Canva · saúde", "e3f7fef7fdff2432395d6a705b676bffffffb9ccd3", "0f191c1d272aeef1f2b9c6ca8cc8d9111111474f52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHTlWkw3Vs", "Purple Cream And Pink Modern Medical Burn First Aid Presentation", "Canva · saúde", "fff6e5fffcf823172b71676c7c529affffffcfc5bc", "170f1c251d2af0eef2c3b9cab798cd1111114d4752", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHKExxczOs", "Mint Green Illustrated Toxinology Specialist Medical Presentation", "Canva · saúde", "e2ffe1f7fff70c0c095d685b30727bffffffb3cab1", "0f1b1c1d292aeef1f2b9c8ca91ccd4111111475052", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAG35sRMgew", "Teal Orange Modern Virus And Vaccine Group Project Presentation", "Canva · saúde", "fef6f3fffcfc3c2d1772675b347a62ffffffd3cac3", "0f1c181d2a26eef2f0b9cac494d1bc11111147524e", 12, 13, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHVXhIYC6c", "Blue Pink Illustrated Modern Influenza Medical Project Report Presentation", "Canva · saúde", "f8f1e8fdfbf92d1617746461b6424affffffcbc1ba", "1c0f102a1d1ef2eeeecab9bae97c84111111524748", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHLBx62_y0", "Green And White Modern Geometric Pharmaceutical Presentation", "Canva · saúde", "ffffffffffff292d166e7064667a02ffffffd0d1cc", "1a1c0f282a1df1f2eec8cab9d9ec79111111505247", 12, 13, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHZ2Zch6M0", "Burgundy Yellow And White Bold Pharmaceutical Presentation", "Canva · saúde", "f8eff3fdfbfc2d16216e5e667d0e43ffffffcbbfc5", "1c0f152a1d23f2eef0cab9c1ec79b011111152474c", 12, 13, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAG6vUhDGoM", "Blue Modern Medicine And Pharmacology Presentation", "Canva · saúde", "eff4f8fbfcfd0100125b5d69496d8bffffffbbbec5", "0f161c1d242aeef0f2b9c3ca7db7e8111111474c52", 12, 13, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHaadiQEaY", "Blue White Minimalist Modern Pharmacy Medicine Presentation", "Canva · saúde", "f8fffffdffff070808636666657374ffffffc3c9c9", "0f1b1c1d292aeef1f2b9c9ca93ccd2111111475052", 12, 13, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHINIfGtwc", "Blue And White Illustrated Pharmacology Presentation", "Canva · saúde", "fefefeffffff182649646c80566f98ffffffcbced6", "0f141c1d222aeeeff2b9c0ca7ca5e9111111474b52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHRbGAxUsY", "Blue Modern Medical Health Science Group Project Presentation", "Canva · saúde", "f9fefefdffff16242d616b7066747cffffffc7ced0", "0f171c1d252aeef0f2b9c4ca94b9d1111111474d52", 12, 13, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHa50bVMqA", "Blue And White Gradient Minimalist Pharmacy Presentation", "Canva · saúde", "ecf7fffafdff161f2d5d6670556c8cffffffbdc7d1", "0f151c1d232aeeeff2b9c0ca7faae6111111474c52", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAGxsjTtafg", "Blue Green And White Modern Illustrative Medical Healthcare Presentation", "Canva · saúde", "fcfcfcffffff161f2d696e771f63c6ffffffccced1", "0f141c1d222aeeeff2b9c0ca7ba8ea111111474b52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHPVnEO5OU", "Blue And White Modern Pharmacy Medical Presentation", "Canva · saúde", "eff4f8fbfcfd0000005b5d5e556d7fffffffbabec1", "0f171c1d252aeef0f2b9c3ca79bbec111111474d52", 12, 13, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHP7BEH8pM", "Teal And White Modern Minimalist Antibiotics Presentation", "Canva · saúde", "eefcfdfafefe0022555169861974a7ffffffbaccd8", "0f181c1d262aeef0f2b9c4ca7ac3eb111111474e52", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAGmiCVzcGI", "Orange And Black Modern Health Care Presentation", "Canva · saúde", "f1f3f6fbfcfc1e252f63686f293241ffffffc3c6ca", "1c222a2a2f37eeeff2b9c0ca98accd11111150555c", 12, 13, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHI9Jx2PPo", "Pink Magenta Modern Illustrated Kidney Project Presentation", "Canva · saúde", "fee9f0fff9fb2d161f705c63a94a6fffffffd0bbc2", "1c0f142a1d22f2eeefcab9c0d98caa11111152474b", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHQ9WlpSG0", "Red Pink Modern Psoriasis Awareness Presentation", "Canva · saúde", "ffe1e2fff7f72d161770595a9d212bffffffd1b4b5", "1c0f102a1d1ef2eeeecab9bbe48189111111524748", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHbhP1PPu8", "Blue White And Black Illustrated Medical Imaging Presentation", "Canva · saúde", "f5f3f6fcfcfc0000005d5c5d3c52c2ffffffbfbec0", "0f111c1d1f2aeeeef2b9bcca8a97db111111474852", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHISay9Wm4", "Gray And Black Modern Project Presentation", "Canva · saúde", "f1efe8fbfbf92c2c2b656462696863ffffffc6c4be", "1b191029271ef2f1eecac8b9cdc698111111514f48", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHQE9oPv80", "Yellow Orange And Colorful Retro Illustration Final Project Presentation", "Canva · saúde", "f8f6effdfcfb0000015e5d5b726a46ffffffc1c0bb", "1c1a0f2a281df2f1eecac7b9ecd779111111525047", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHS_kAMfJI", "Blue White Minimalist Aesthetic Medical Presentation", "Canva · saúde", "f3f3f3fcfcfc16212d5f666c5e6a76ffffffc2c5c7", "0f161c1d242aeef0f2b9c2ca86b2df111111474c52", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHZohTzuDQ", "Blue And White Minimalist Medical Healthcare Presentation", "Canva · saúde", "f8f7f3fdfdfc0a3253556a7a447086ffffffc4ccd0", "0f181c1d262aeef0f2b9c5ca98bccd111111474e52", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHdtyS_BCE", "Blue Science Theme Group Project Presentation", "Canva · saúde", "eef9fffafdff191b2965697460669cffffffbfc8d0", "11121b1f2029eeeef2b9bbca989dcd111111484951", 12, 13, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHbg3WpZsk", "Blue White Minimalist Professional Medical Group Project Presentation", "Canva · apresentação profissional", "f6f9fdfcfdfe162545606a7d5c6f81ffffffc5cad5", "0f161c1d242aeef0f2b9c2ca84b2e1111111474c52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAGXMu4TrY8", "Green And Blue Classy Elegant Technology Group Project Presentation", "Canva · saúde", "f0f7f6fbfdfc172b285967645d6d6affffffc0cac9", "0f1c1a1d2a28eef2f1b9cac898cdc5111111475250", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHXJKYxMfY", "White Light Blue Gray Modern Scientific Minimalist Group Project Presentation", "Canva · saúde", "fdfffefeffff000000606161567077ffffffc5c7c6", "0f191c1d272aeef1f2b9c7ca80d0e5111111474f52", 12, 13, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHZWxf9bPU", "White Red Minimalist Medical Presentation", "Canva · saúde", "faf9f7fefdfd1c202865676bcc3a37ffffffc9c9c9", "1c0f0f2a1d1df2eeeecabab9e08785111111524747", 12, 13, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHcIA8GlDw", "Yellow Teal And Gray Simple Minimalist Group Project Presentation", "Canva · saúde", "f8f9fbfdfdfe2d23166e68628b6733ffffffcbcac9", "1c170f2a251df2f0eecac4b9ecbe79111111524d47", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHG0jlA0Qs", "Blue And Brown Modern Group Project Presentation", "Canva · saúde", "fffdf2fffefb161b2d696b724266d1ffffffcccbc7", "0f121c1d202aeeeff2b9beca849be1111111474952", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAGhthSRfCk", "Blue Purple Gradient Simple Project Scope Presentation", "Canva · saúde", "f5f8fbfcfdfe0a0953636493686773ffffffc1c3d6", "110f1c1f1d2aeeeef2bbb9ca9e98cd111111484752", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHB6sGHMn4", "Blue And White Modern Minimalist Software Development Proposal Presentation", "Canva · apresentação profissional", "fefffeffffff16242d636b705b7484ffffffcbcfd0", "0f171c1d252aeef0f2b9c4ca96b8cf111111474d52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHD4Z2qjwI", "Blue Futuristic Minimalist Project Presentation", "Canva · saúde", "f8fcfffdfeff16262d616b70467689ffffffc6cdd1", "0f181c1d262aeef0f2b9c5ca7fc8e6111111474e52", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHZvIlaBrE", "Navy And Pale Blue Minimalist Abstract Presentation", "Canva · saúde", "eff8fffbfdff143247586a78143247ffffffbfccd7", "0f171c1d252aeef0f2b9c3ca88badd111111474d52", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHApT3e-qs", "Blue Modern Healthcare Presentation", "Canva · saúde", "eff4f8fbfcfd16232d5e676e0d5c97ffffffbfc6cb", "0f171c1d252aeef0f2b9c3ca79bbec111111474d52", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHACoSMR5o", "Pink Beige Decorative Human Anatomy Group Project Presentation", "Canva · saúde", "f8dee2fdf6f72d161a6e585c6e5c5fffffffcbb2b6", "1c0f122a1d20f2eeefcab9bde48194111111524749", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHN6y8bkM4", "Red Yellow And White Illustrated Digestive Disease Presentation", "Canva · apresentação profissional", "fef8f8fffdfd2d1816766867b24b42ffffffd0c7c6", "1c100f2a1e1df2eeeecabbb9e7877e111111524847", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHDRRvuYQI", "Blue Teal Gradient Business Presentation", "Canva · saúde", "eff5f8fbfcfd0015265b6a76125a78ffffffbac4ca", "0015260f2333eef0f2b9c5ca7acaeb1111113c4c59", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAGl536JNo8", "Navy Beige Abstract Geometric Presentation", "Canva · saúde", "eff5f8fbfcfd142a3858656e142a38ffffffbfc8ce", "142a38223744eef0f2b9c4ca8ebbd71111114a5c66", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHNXxOEfsY", "Blue White And Black Modern Medical Presentation", "Canva · saúde", "ffffffffffff1c1b226c6c7065727affffffcdcdce", "0f171c1d252aeef0f2b9c4ca97b8ce111111474d52", 12, 13, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHYsMPcQ-s", "Blue White And Navy Modern Healthcare Presentation", "Canva · saúde", "eff5f8fbfcfd16242d5e686e546d7cffffffbfc7cb", "0f171c1d252aeef0f2b9c4ca7cc0e9111111474d52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHN8FARXBY", "Blue And White Illustration Healthcare Presentation", "Canva · saúde", "edf3fffafcff09312c526969816457ffffffbbc8d1", "1c130f2a211df2efeecabfb9cda998111111524a47", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHIOPz9bHg", "Blue Black And White Modern Medical Healthcare Presentation", "Canva · saúde", "e6ecf1f8fafb1818205c5e641f63c6ffffffb9bdc3", "0f141c1d222aeeeff2b9c0ca7ba8ea111111474b52", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHXSpwhfQs", "Teal Dark Teal And Cream Illustrated Healthcare Care Presentation", "Canva · saúde", "f0f6f7fbfcfd204345596c6e457578ffffffc2cfd0", "1f43442c4e4feef1f2b9c9ca98cacd111111536e70", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAFZ5IbXgZo", "Light Blue Creative Ilustrative Medical Clinic Presentation", "Canva · saúde", "eff1f8fbfbfd1826495a6277616c8cffffffc0c4d2", "0f121c1d202aeeeff2b9beca7996ec111111474952", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHVLMAtvoI", "Sky Blue White And Neutral Modern Healthcare Presentation", "Canva · saúde", "f9fffffdffff1b222069706f50719affffffc8cece", "0f151c1d232aeeeff2b9c1ca85ade0111111474c52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHEMcFdiYU", "Blue And White Modern Heart Health Care Presentation", "Canva · saúde", "fefffeffffff2f2730716d713771abffffffd0cfd1", "0f161c1d242aeef0f2b9c2ca8bb3da111111474c52", 12, 13, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHA8KODD7g", "Blue And White Simple Healthcare Services Presentation", "Canva · saúde", "ffffffffffff050505646464617082ffffffc8c8c8", "0f151c1d232aeef0f2b9c1ca84aee1111111474c52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHNUQ-NeNc", "Beige Purple Illustrated Healthcare Presentation", "Canva · saúde", "fffaf6fffefc2f2f2e6b69686c6578ffffffd1cdca", "140f1c221d2aefeef2bfb9caa686df1111114b4752", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHMKeDqH1Y", "Blue Pink And White Illustrated First Aid Presentation", "Canva · saúde", "eff8f5fbfdfc0d0b0b6365645b706affffffbdc4c2", "0f1c181d2a26eef2f0b9cac594d1c011111147524e", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHBBaFXfBI", "Blue And White Illustration Medical Health Care Presentation", "Canva · saúde", "fcfcfdfefefe01010160606166727cffffffc5c5c6", "0f171c1d252aeef0f2b9c3ca94b7d1111111474d52", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHJ-8HedxI", "White And Black Modern Medical Healthcare Presentation", "Canva · saúde", "f6f6f6fcfcfc1a1a1b68686863666affffffc6c6c6", "0f151c1d232aeeeff2b9c1ca98afcd111111474c52", 12, 13, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHF317OpCY", "Green And White Modern Biotechnology Presentation", "Canva · saúde", "f8f7f3fdfdfc203331616a69407652ffffffc8ccc8", "0f1c131d2a21eef2efb9cabf98cda911111147524a", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAG1qDyF9Uc", "Green And White Modern Research Proposal Presentation", "Canva · saúde", "eff7f8fbfdfd063b43516e740f5d67ffffffbcced0", "06374115434ceef1f2b9c8ca79dfec11111140666d", 12, 13, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAG_yR_DOuo", "Light Blue White Modern Medical Primary Care Presentation", "Canva · saúde", "fdfefffeffff1f1e1e6d6d6e667379ffffffcccdce", "0f181c1d262aeef0f2b9c5ca86c2df111111474e52", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAG3D-CR5Eo", "Teal And White Modern Medical Clinic Presentation", "Canva · saúde", "eff8f7fbfdfd162d2b586867337670ffffffbfcbca", "0f1c1b1d2a29eef2f1b9cac994d1cb111111475250", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHKKhQN-to", "White And Purple Modern Research Proposal Presentation", "Canva · saúde", "fdfcfdfefefe2b19436f647c835da0ffffffcfcad4", "170f1c251d2af0eef2c3b9cab791d41111114d4752", 12, 13, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHFZyv3WGY", "White Green And Gray Modern Medical Healthcare Presentation", "Canva · saúde", "ebebeaf9f9f9152537575f69406c68ffffffbcbfc3", "101b1a1e2928eef2f1b9cac998cdc8111111485150", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHduH9uQvU", "Light Blue Slate Blue And Black Minimalist Case Report Presentation", "Canva · saúde", "e8effaf9fbfe000001585b603e6d8cffffffb5bac3", "0f171c1d252aeef0f2b9c4ca84bce1111111474d52", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHPbQp6IsA", "Blue And White Modern Minimalist Medical Case Report Presentation", "Canva · saúde", "fefefeffffff1b1b196b6b6a083a7dffffffcccccc", "0f151c1d232aeeeff2b9c1ca79aaec111111474c52", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHLsdRlyKs", "Green And White Modern Medical Healthcare Presentation", "Canva · saúde", "e4fffef7ffff025755427170017d79ffffffb2dad9", "0f1c1c1d2a2aeef2f1b9caca79ece8111111475251", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHKcpS_yqk", "Blue And White Illustration Health Warning Presentation", "Canva · saúde", "f1f4f6fbfcfc101111666768547186ffffffc0c2c4", "11161b1f2429eef0f2b9c3ca98b7cd111111484c51", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAG92oouFdo", "Blue White And Purple Corporate Modern Business Startup Pitch Deck Presentation", "Canva · saúde", "ffffffffffff2a20176f6964344ba2ffffffd0cecc", "0f121c1d202aeeeff2b9bdca8b9cda111111474952", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAGstgZyvII", "Black White And Red Modern Autoimmune Disease Presentation", "Canva · saúde", "f8efeffdfbfb151515666363c62f2fffffffc6bfbf", "141414222222f2eeeecab9b9e283831111114c4a4a", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHIKPDDK1E", "Beige And Green Illustrated Case Study Presentation", "Canva · saúde", "f8f3e9fdfcf915223160666b2f782fffffffc6c5c1", "0f1c0f1d2a1deef2eeb9cab991d491111111475247", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHRg9A73vo", "Blue White And Deep Blue Professional Thesis Defense Presentation", "Canva · saúde", "ffffffffffff182b4465707d4774a9ffffffccd0d6", "0f151c1d232aeef0f2b9c1ca90b0d5111111474c52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHLzyRHN70", "Red Pink And White Modern Heart Health Awareness Presentation", "Canva · saúde", "fef4eafffcf92d191670615d7c6661ffffffd0c4bb", "1c110f2a1f1df2eeeecabcb9ec8c79111111524847", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHcE5obGs8", "Blue And Red Illustration Simple Patient Care Presentation", "Canva · saúde", "f8efeffdfbfb2d1616746363bc3b3affffffcbbfbf", "1c0f0f2a1d1df2eeeecab9b9ec7a79111111524747", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAG5ZiqreL8", "Pink And Teal Illustrated Mental Health Presentation", "Canva · saúde", "f3eee8fcfaf92d16166c5e5c7c6464ffffffc7beba", "1c0f0f2a1d1df2eeeecab9b9ec7979111111524747", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHcq4Mje0o", "Teal And Blue Minimalist Bioethics Presentation", "Canva · saúde", "fdfdfdfefefe172a2b636e6f417577ffffffcacfcf", "0f1c1c1d2a2aeef1f2b9caca98cbcd111111475152", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAG70lKvqfw", "Blue Flat Style Surgery Medical Illustrated Group Project Presentation", "Canva · saúde", "eff5f8fbfcfd16262d5e696e2f7594ffffffbfc7cb", "0f181c1d262aeef0f2b9c5ca89c2dc111111474e52", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAGqtpWmmaA", "Blue And White Illustrated Mental Health Awareness Presentation", "Canva · saúde", "fbfdfcfefefe1617196d6e6f6a7075ffffffc9caca", "0f171c1d252aeef0f2b9c3ca98b7cd111111474d52", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHRtgkYMYc", "White Teal Clean Modern Medical Hospital Group Project Presentation", "Canva · saúde", "fefefeffffff010101616161567674ffffffc6c6c6", "0f1c1b1d2a29eef2f1b9cac993d2cd111111475250", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHL93DT5Hk", "Blue And Grey Clean Modern Science Research Project Presentation", "Canva · saúde", "eff1f8fbfbfd1f26355e626c5f687effffffc1c4cd", "2028372d3543eeeff2b9beca91a3d4111111545a66", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHDI75PlSE", "Blue Purple Futuristic Dna Structure Group Project Presentation", "Canva · saúde", "eff2f8fbfbfd161c2d5e626e646872ffffffbfc3cb", "0f131c1d212aeeeff2b9beca97a5ce111111474a52", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHaAFbdAc8", "White Blue And Red Illustrated Simple Medical Presentation", "Canva · saúde", "fffffbfffffe1314146d6d6c3d406dffffffcbcbc8", "10101c1e1e2aeeeef2b9baca989bcd111111484852", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHT3vbgz8c", "Light Blue White And Gray Minimalist Medical Healthcare Presentation", "Canva · saúde", "e8f8f8f9fdfd101e215d6b6d3f708fffffffb8c8c9", "0f171c1d252aeef0f2b9c4ca84bce1111111474d52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHAA7wOznk", "Navy Yellow Bold Modern Geometric Business Profesional Presentation", "Canva · apresentação profissional", "eff1effbfbfb171f2b5e64692a394effffffbfc3c4", "0f151c1d232aeeeff2b9c0ca98aecd111111474c52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHOHGLk45g", "Dark Blue Gold Elegant Professional Corporate Presentation", "Canva · saúde", "f8f5effdfcfb11213b5e677284652cffffffc5c6c7", "11203b1f2d47f2f0eecac4b9d9bd8c111111495468", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHOHMLEzSY", "Blue White Minimalist Professional Business Presentation", "Canva · apresentação profissional", "f1f1f1fbfbfb16202d5e646b5c6b7fffffffc1c3c6", "0f151c1d232aeef0f2b9c1ca8dafd8111111474c52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAFzuBxqDdM", "Gray And White Elegant Minimalist Professional Company Profile Business Presentation", "Canva · saúde", "eaeaeaf9f9f90000005959595a6672ffffffb7b7b7", "131618212426eef0f2b9c1ca98b1cd1111114a4c4e", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHdb0wo4r0", "Green Gradient Modern Minimalist Presentation", "Canva · saúde", "f5f7f0fcfdfb0000015d5e5c697158ffffffbfc1bb", "181c0f262a1df0f2eec5cab9bdcd981111114e5247", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHWvMIkxIs", "Navy Blue And Teal Modern Chemistry In Science Group Project Presentation", "Canva · saúde", "eff4f8fbfcfd172b46596575284c65ffffffbfc8d1", "172b46253851eef0f2b9c3ca91b8d41111114d5c71", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHXT-SDzbs", "Beige Neutral Minimalist Clean Project Presentation", "Canva · saúde", "fff4eefffcfa000000615d5a756957ffffffc7beba", "1c170f2a251df2f0eecac4b9cdb998111111524d47", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHRnCKXbHQ", "Green And White Minimalist Presentation", "Canva · saúde", "f8faf7fdfefd252a18696d626d7360ffffffcaccc6", "181c10262a1ef0f2eec5cab9becd981111114e5248", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHCUJJGtE0", "Blue Green And White Clean Professional Hospital Presentation", "Canva · saúde", "ffffffffffff112627606c6d2c739bffffffcbcfcf", "0f181c1d262aeef0f2b9c4ca84c0e1111111474e52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHaHdURGtM", "Blue Gray And White Minimalist Drug Development Presentation", "Canva · saúde", "f6f6f6fcfcfc161f2d60666d1f63c6ffffffc5c7ca", "0f141c1d222aeeeff2b9c0ca7ba8ea111111474b52", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHKrZh0P2o", "Green And Blue Illustrated Medical Operations Presentation", "Canva · saúde", "fbffdcfefff5162a2d626f65307b86ffffffc9d0b6", "0f1a1c1d282aeef1f2b9c8ca8fcdd6111111475052", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHPRs3DtyE", "Green And Red Illustrated Emergency Care For Heart Attack Presentation", "Canva · saúde", "e2ffeff7fffb0b32294f6d63aa554cffffffb3d2c3", "1c100f2a1e1df2eeeecabbb9d19a94111111524847", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHKRxTEK_w", "Cream And Brown Illustrated Orthopedic Health Services Presentation", "Canva · saúde", "fef3e4fffcf724182c71666c24182cffffffcec3bc", "170f1c251d2af0eef2c4b9cab898cd1111114d4752", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHXboParrM", "Ivory Yellow And Emerald Handdrawn Chemistry Basics Presentation", "Canva · saúde", "fff6e5fffcf81139355b6e666d675dffffffcbccbe", "1c180f2a261df2f0eecac5b9dfc186111111524e47", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHZvQVF31E", "Blue And White Modern Medical Examination Presentation", "Canva · saúde", "f1f3fffbfcff161b2d6468775a6893ffffffc1c3d1", "0f121c1d202aeeeff2b9bdca879cde111111474952", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHJmTCc_kE", "Green And White Illustrated Mental Health Presentation", "Canva · apresentação profissional", "f9f6edfdfcfa27291965655a6e6f64ffffffcbc9be", "191b1027291ef1f2eec8cab9c6cd981111114f5148", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHISOMPwnc", "Purple And Pink Elegant Minimalist Aurora Presentation", "Canva · saúde", "f4eff8fcfbfd23162d6c6374643e81ffffffc6bfcb", "170f1c251d2af0eef2c3b9cab698cd1111114d4752", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAG3DRZbWzQ", "Red And Black Modern Creative Brief Presentation", "Canva · saúde", "f8efeffdfbfb1901016e5b5ba00201ffffffc7bbbb", "1c0f0f2a1d1df2eeeecab9b9ec7a79111111524747", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAG_JMoDWIc", "Teal Blue And White Illustrated Health Cancer Presentation", "Canva · saúde", "e8f9fff9fdff0a2741556b7b037785ffffffb7cbd5", "0f1b1c1d292aeef1f2b9c9ca79e0ec111111475052", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHNvTAToGk", "Blue Tosca Black Professional Health Medical Project Presentation", "Canva · saúde", "eff7f8fbfdfd1829335f6b71467075ffffffc0cacd", "0f1b1c1d292aeef1f2b9c8ca94cad1111111475052", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHV5BKikvI", "Blue Gold And White Modern Project Brief Presentation", "Canva · apresentação profissional", "fafafafefefe0f253e5e6a781b426effffffc6cbd1", "0f151c1d232aeef0f2b9c1ca84b0e1111111474c52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAGOgB8PxiM", "Navy Blue And White Modern Minimalist Company Profile Presentation", "Canva · apresentação profissional", "eff2f8fbfbfd0505055e5f6122365bffffffbcbec3", "0f141c1d222aeeeff2b9bfca90a8d5111111474b52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHWE6zqM6U", "Red Beige And Black Modern Business Presentation", "Canva · saúde", "f8efeffdfbfb0e1213676667a54a49ffffffc5bebf", "1c0f0f2a1d1df2eeeecab9b9d09695111111524747", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAGGNrkbjCI", "Black And White Modern Tech Company Presentation", "Canva · saúde", "f3f3f4fcfcfc0707076161611d1f22ffffffbfbfc0", "060606151515eeeff2b9c0ca98adcd111111404041", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHbRlT4fpA", "Red And White Modern Company Profile Presentation", "Canva · apresentação profissional", "f2f2f2fbfbfb111113666668911923ffffffc1c1c1", "1c0f102a1d1ef2eeeecab9bbe87d85111111524748", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHNQaSQaEs", "Lavender And Purple Modern Cancer Presentation", "Canva · saúde", "f3e5fefcf8ff24162d685b707a479bffffffc5b7d0", "170f1c251d2af0eef2c4b9cab996cf1111114d4752", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHbEdMROaw", "Blue Teal And White Modern Medical Case Presentation", "Canva · saúde", "ecf8fafafdfe162a2d5d6c6f30727bffffffbdcbcd", "0f1b1c1d292aeef1f2b9c8ca8fced6111111475052", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHNT4UEtwk", "Purple And White Illustrated Kidney Disease Awareness Presentation", "Canva · saúde", "faf4fefefcff2d1618756569b04651ffffffcdc3cb", "1c0f112a1d1ff2eeeecab9bbd39298111111524748", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHTecpDIP4", "Red White And Blue Bold Heart Attack Awareness Presentation", "Canva · saúde", "fefefeffffff2d1916766a68836762ffffffd0cccb", "1c110f2a1f1df2eeeecabcb9e49081111111524847", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHI_rbus-8", "Pink And Teal Illustrated Medical Services Presentation", "Canva · saúde", "fff6edfffcfa4921137961576c4b3fffffffd7c7bd", "1b131029211ef2efeecabeb9cda698111111514a48", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHLJYhR7cg", "Red White And Blue Illustrated Heart Attack Treatment Care Presentation", "Canva · saúde", "fffcf8fffefd282d2f686969b84541ffffffd0cecc", "1c100f2a1e1df2eeeecabab9e48481111111524847", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHBWycTtTE", "Beige And Pink Illustrated Orthopedic Joint Inflammation Medical Presentation", "Canva · saúde", "feebdefff9f62d1622705d5ec70e6fffffffd0bcb5", "1c0f162a1d24f2eef0cab9c2ec79b511111152474c", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAG95hO91YA", "Beige And Brown Illustrative Human Body Basics Presentation", "Canva · saúde", "f8efebfdfbf92d1f166e635d7a4a2bffffffcbc1bc", "1c140f2a221df2efeecac0b9d7ab8e111111524b47", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHTNNtMdEI", "Red And Cream Modern Illustrated Heart Disease Presentation", "Canva · saúde", "f9f0e9fdfbf9520b0d8258578c5d4fffffffd4beb9", "1c120f2a201df2efeecabdb9e9957c111111524947", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHCTwKP3Wg", "Dark Red And Pink Gradient Modern Company Profile Presentation", "Canva · saúde", "f7f0f2fdfbfb2f1019756066975662ffffffcbbfc2", "280f15351d23f2eeefcab9bccd98a21111115a474c", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHGiXABY_o", "Black Purple And Orange Modern Programmer Project Presentation", "Canva · saúde", "f8f1effdfbfb0000005e5c5bab4026ffffffc1bcba", "020101111010f2efeecabdb9e395821111113e3c3c", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAGv3Kt3FUs", "Blue White Green Abstract Waves Gradient Thesis Defense Presentation", "Canva · saúde", "eff5f8fbfcfd0001015b5e5f576d7affffffbabfc2", "0f171c1d252aeef0f2b9c4ca8ebcd7111111474d52", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAG_Ow6y1jA", "Blue And White Illustrated Medical Healthcare Presentation", "Canva · saúde", "dbeafaf5f9fe00000053595f596470ffffffabb7c3", "0f151c1d232aeef0f2b9c1ca79b0ec111111474c52", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHJE44rGtc", "Teal White Modern Healthcare Business Presentation", "Canva · saúde", "eff7f8fbfdfd162a2d5e6c6e167786ffffffbfcacb", "0f1a1c1d282aeef1f2b9c8ca7bdbea111111475052", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHQMXdtbZk", "Blue Gold And White Geometric Research Project Presentation", "Canva · apresentação profissional", "fefdf9fffefd2d2616706c61796a43ffffffd0cec7", "1c190f2a271df2f1eecac6b9dfc786111111524f47", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAGuFHTyDYU", "Blue Navy Simple Minimalist Professional Project Presentation", "Canva · apresentação profissional", "eff4f8fbfcfd16212d5e666e1c4771ffffffbfc6cb", "0f161c1d242aeef0f2b9c2ca84b3e1111111474c52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAGFNqSxTd4", "White And Dark Blue Futuristic Tech Company Presentation", "Canva · saúde", "eff1f8fbfbfd010a525b6291142670ffffffbbbed3", "010b54101a5eeeeff2b9bdca7d92e81111113c447c", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAG-_0ScITw", "Blue And Orange Modern Business Presentation", "Canva · apresentação profissional", "ffffffffffff2d2416706b64886229ffffffd1cfcc", "1c170f2a251df2f0eecac4b9ecbe79111111524d47", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHC54wbEac", "Blue White And Gray Minimalist Professional Project Presentation", "Canva · apresentação profissional", "ffffffffffff16222d6970773a5e7bffffffccced1", "0f161c1d242aeef0f2b9c3ca97b5ce111111474c52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHJ0soElC8", "Purple And Blue Modern Gradient Group Project Presentation", "Canva · saúde", "f1f0f7fbfbfd1b182b6765736d629dffffffc2c0ca", "120f1c201d2aefeef2bcb9caa298cd111111494752", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAG3IydG-Ro", "Vintage Anatomy Human Skeleton Science Presentation", "Canva · saúde", "f9f9effdfdfb39291f6e665e39291fffffffcfcbc1", "1c140f2a221df2efeecac0b9cdac98111111524b47", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAG0wcWaY_k", "Orange And Green Hand Drawn Cartoon Medicine Presentation", "Canva · saúde", "eff8f5fbfdfc0405045d616061716cffffffbbc3c0", "0f1c191d2a27eef2f1b9cac697cebe11111147524f", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHP66-0mgQ", "Red Modern Medical Illustration Hematology Presentation", "Canva · saúde", "f8efeffdfbfb49080a855b5cb23e3affffffd2bcbd", "4e0a0b59191af2eeeecabab9d98e8c111111774344", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAG71OqW6ic", "Blue And White Modern Medical Operating Room Presentation", "Canva · saúde", "f7f4f0fdfcfb12333859696b6e665bffffffc5cac8", "123338203f44f2f0eecac3b9cdb6981111114a6266", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAG3zaZyWZI", "Pink And Yellow Playful Healthcare Presentation", "Canva · saúde", "fefeffffffff2d1624766871b4498bffffffd0cbcf", "1c0f172a1d25f2eef0cab9c4ec79c111111152474d", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHMoJrwr_c", "Red Pink Illustrated Periodontal Disease Awareness Group Project Presentation", "Canva · saúde", "feeeeefffafa2d1816705e5e8b5c57ffffffd0bfbe", "1c100f2a1e1df2eeeecabbb9df8e86111111524847", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHCy2HwK5g", "White And Blue Modern Medical Healthcare Presentation", "Canva · saúde", "f5f5f5fcfcfc16202d60666d5b6b7dffffffc4c6c9", "0f151c1d232aeef0f2b9c1ca8ab0db111111474c52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHCmMjDAhg", "Blue And White Medical Professional Hospital Presentation", "Canva · saúde", "feffffffffff1d252b676c700e72beffffffcccfd0", "0f171c1d252aeef0f2b9c3ca79baec111111474d52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHOfMM0Adc", "Blue And White Modern Healthcare Services Presentation", "Canva · saúde", "edeef0fafafb001f605163885c6777ffffffb9c0d0", "0f141c1d222aeeeff2b9c0ca98adcd111111474b52", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAG6uvGyEHE", "Blue Playful Nursing And Medicine Health Presentation", "Canva · saúde", "deeffff6fbff032b55496380566b78ffffffaec4da", "0f171c1d252aeef0f2b9c4ca88bedd111111474d52", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAG5ge1Hvhk", "Cream Teal And Orange Illustrated Health Presentation", "Canva · saúde", "fcf4e8fefcf9162d225d675d557164ffffffc9c8bc", "0f1c161d2a24eef2f0b9cac298cdb411111147524c", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHTYwIEZTg", "Blue And Soft Pink Minimalist Nursing Health Presentation", "Canva · saúde", "f4f0f0fcfbfb00305f4f67804868acffffffbec6d0", "0f131c1d212aeeeff2b9bfca8ba4da111111474a52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHWK2SCYso", "Blue White And Monochrome Modern Nursing Care Plan Presentation", "Canva · saúde", "f8f3f4fdfcfc1716146765643b62e2ffffffc6c2c3", "0f121c1d202aeeeff2b9bdca7994ec111111474952", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHPJydVl8w", "White Blue Modern Nursing Case Study Presentation", "Canva · saúde", "eff3f8fbfcfd161f245e6569236dc0ffffffbfc4c9", "0f151c1d232aeef0f2b9c1ca79afec111111474c52", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAGmJC-gX2k", "Blue And White Illustrated Palliative Care Presentation", "Canva · saúde", "e6f1fbf8fbfe1a1413636366975a4affffffb9c0c8", "1c120f2a201df2efeecabdb9ea927b111111524947", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHUtRBrf6w", "Peach Pink And White Playful Newborn Care Presentation", "Canva · saúde", "fbecd7fefaf42d2316695e51706656ffffffcec0ad", "1c170f2a251df2f0eecac3b9ecbe79111111524d47", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHPmdcV12c", "Pink And Red Illustrated Liver Medical Presentation", "Canva · saúde", "fededffff6f62d161970585aba2f44ffffffd0b2b3", "1c0f112a1d1ff2eeeecab9bce08593111111524748", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHYpH_OxDg", "Red Childish Illustrative Eye Catching University Medicine Health Project Presentation", "Canva · saúde", "fefcfbfffefe162d2963706d4c746effffffcbcecd", "0f1c1a1d2a28eef2f1b9cac890d5ca111111475250", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHBBz78MtQ", "Blue And White Illustrated Nursing Profession Presentation", "Canva · saúde", "daeafef5f9ff161f2d5661701f63c6ffffffafbdd0", "0f141c1d222aeeeff2b9c0ca7ba8ea111111474b52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAGnVwuOssM", "Brown And Blue Playful Health Insurance Healthcare Presentation", "Canva · saúde", "fdfdfcfefefe2019106e6a65746959ffffffcccbc8", "1c170f2a251df2f0eecac3b9ceb897111111524d47", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHOHqqeX-I", "Green Modern Trendy Nursing Case Study Presentation", "Canva · saúde", "f0f8effbfdfb004562496e7a43773fffffffbbd1d0", "101c0f1e2a1deef2eebbcab995d590111111485247", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHdEgg7Dxs", "Blue Pink And White Playful Pediatrics Presentation", "Canva · saúde", "f8f7f2fdfdfb161b2d6769725b6893ffffffc6c7c7", "0f121c1d202aeeeff2b9bdca859ae0111111474952", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHbg4f3yFY", "White Blue Simple Nursing Presentation", "Canva · saúde", "ebf7faf9fdfe12140f646a6831408dffffffbbc5c6", "0f111c1d1f2aeeeef2b9bcca8d9ad8111111474852", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAG2OJXldCQ", "Blue Playful Medical Group Project Presentation", "Canva · saúde", "edeefffafaff161a2d5e60703a57d7ffffffbebfd1", "0f121c1d202aeeeff2b9bcca8093e5111111474952", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAFgHpkbk_4", "Blue Orange Creative Diabetes Presentation", "Canva · saúde", "fcede8fefaf916262d6267682a6e8bffffffc9c1bf", "0f181c1d262aeef0f2b9c5ca89c3dc111111474e52", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHZUO1ZXW4", "Green Childish Illustrative Handmade University Medicine Health Project Presentation", "Canva · saúde", "fdfbf6fefefc162c2d636f6d1b676bffffffcacdca", "0f1c1c1d2a2aeef1f2b9caca85dce0111111475152", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHcArwbgsQ", "Tosca Cute Illustrated Nursing Case Study Presentation", "Canva · saúde", "fefffeffffff402a1f7469635b6e6cffffffd4d0cd", "0f1c1b1d2a29eef2f1b9cac998cdc7111111475250", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHOVQgNbCE", "Blue Green Modern Gradient Nursing Case Review Presentation", "Canva · saúde", "fdfefcfefffe161a2d686b7626387effffffcaccce", "0f121c1d202aeeeff2b9bdca899adc111111474952", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHNta3bdq8", "Blue White Modern Minimalist Nursing Case Study Presentation", "Canva · saúde", "fafcf7fefefd16232d62696e1971b2ffffffc8cccb", "0f171c1d252aeef0f2b9c3ca79bbec111111474d52", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHFeaCLHac", "White And Blue Illustrative Maternal Health Care Presentation", "Canva · saúde", "feffffffffff0000006161615a6e78ffffffc6c7c7", "0f181c1d262aeef0f2b9c5ca91bdd4111111474e52", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHeGOyyIJY", "Blue White And Black Modern Nursing Presentation", "Canva · saúde", "fafdfefefeff0000005f606143757fffffffc3c5c6", "0f1a1c1d282aeef1f2b9c8ca7dd6e8111111475052", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHb62bKqrA", "Pink Red Minimalist Introduction To Nursing Care Presentation", "Canva · saúde", "fef7fefffdff2d16167667689c3433ffffffd0c6cb", "1c0f0f2a1d1df2eeeecab9b9d98c8c111111524747", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHbJO1spJU", "Blue Modern Illustration Nursing Care Plan Presentation", "Canva · saúde", "e6f4fff8fcff10150e5c6565806347ffffffb7c3ca", "1c150f2a231df2f0eecac1b9cdb198111111524c47", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAFg5q4lkbc", "Green Orange Blue Creative Healthcare Facility Presentation", "Canva · saúde", "f2f2f2fbfbfb2d1b166c625f816258ffffffc7c3c2", "1c120f2a201df2efeecabdb9dd9d88111111524947", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHREAbfCdE", "Blue Green Cute Illustration Medical Presentation", "Canva · saúde", "fafcfefefeff03305d526b8359748cffffffc4cfdb", "0f161c1d242aeef0f2b9c2ca7fb5e6111111474c52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHMC93IP6M", "Blue Grey Professional Pharma Innovation Presentation", "Canva · saúde", "fcfdfcfefefe010001606060a25d34ffffffc5c5c5", "1c140f2a221df2efeecac0b9eca479111111524b47", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHXsW906OU", "Light Blue Teal And White Modern Medication Safety Presentation", "Canva · saúde", "e9f9fcf9fdfe000000595f607c6258ffffffb6c2c5", "1c130f2a211df2efeecabeb9ec9b79111111524a47", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHb6J5ms74", "Blue Pink And Cream Illustrated Modern Pharmacy Presentation", "Canva · saúde", "fbf8ecfefdfa16252d62696a47748cffffffc9cac2", "0f181c1d262aeef0f2b9c4ca7ac4eb111111474e52", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHQkByXHvM", "Blue And Black Modern Pharmaceutical Science Presentation", "Canva · saúde", "ffffffffffff191b1c6a6c6c5c728cffffffcccdcd", "0f151c1d232aeef0f2b9c1ca81afe4111111474c52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHQH7-b68k", "Pink And Green Playful Pharmaceutical Presentation", "Canva · saúde", "fdf8f2fefdfb2d161c76676895576affffffcfc6c3", "1c0f132a1d21f2eeefcab9beec799b11111152474a", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAG8tW8MzCA", "Teal And Red Illustrated Playful Medical Research Project Presentation", "Canva · saúde", "eff7f8fbfdfd162b2d586768027984ffffffbfcacb", "0f1b1c1d292aeef1f2b9c9ca79e2ec111111475052", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHO4hre0FI", "Blue White And Green Illustrated Pharmaceuticals Group Project Presentation", "Canva · saúde", "f7f9f8fdfdfd16242d61696e327099ffffffc6cacb", "0f171c1d252aeef0f2b9c4ca8cbad9111111474d52", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHa52hqKW0", "Blue And Beige Minimalist Illustration Pharmacy Presentation", "Canva · saúde", "f6f7f1fcfdfb0202075f5f60886b42ffffffc0c1be", "1c170f2a251df2f0eecac3b9dcba89111111524d47", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHcYZJPdBo", "Green Teal And White Modern Pharmacy Group Project Presentation", "Canva · saúde", "f3fcf9fcfefd0a3c2b547167107a71ffffffc0d2cc", "0f1c1b1d2a29eef2f1b9cac979ece2111111475250", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAG1mPfIc3c", "Yellow Blue Playful Anesthesia Pharmacy Group Project Presentation", "Canva · saúde", "f8f6effdfcfb2d2816686458736b4cffffffcbc9bf", "1c1a0f2a281df2f1eecac7b9ecd579111111525047", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHQHuBkO30", "Blue Light Blue Modern Creative Pharmacy Presentation", "Canva · saúde", "e2f1fef7fbff010101565c61327556ffffffb0bcc6", "0f1c161d2a24eef2f0b9cac290d5b511111147524c", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHKSX6EhcE", "Purple And Yellow Illustrated Healthcare Pharmacy Officer Presentation", "Canva · saúde", "f4eff8fcfbfd23162d6c6374560393ffffffc6bfcb", "170f1c251d2af0eef2c3b9cabb79ec1111114d4752", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHUNbMnJHk", "White Green Blue Pastel Modern Pharmacy Health Group Project Presentation", "Canva · saúde", "ffffffffffff1a2d166670643c7f2affffffcdd1cc", "121c0f202a1deff2eebdcab99cd98c111111495247", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHGSAI9Rm8", "Blue And White Illustrated Medical Presentation", "Canva · saúde", "e6f0faf8fbfe16222d5b656f556878ffffffb8c3cd", "0f161c1d242aeef0f2b9c2ca7cb6e9111111474c52", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAG5t4NQiHo", "Pink And Red Medicine Group Project Presentation", "Canva · saúde", "fef3e8fffcf92c171a70605e925e66ffffffd0c3bb", "1c0f112a1d1ff2eeeecab9bccd98a1111111524748", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHbIpL3SwU", "White Blue Minimalist Pharmacy Presentation", "Canva · saúde", "fdfdfdfefefe16252d636b70397392ffffffcacdcf", "0f181c1d262aeef0f2b9c4ca8cbed9111111474e52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHLXiakgOA", "Blue And Pink Modern Healthcare Presentation", "Canva · saúde", "fcfdfffefeff17232b636a7061717cffffffcacdd0", "0f171c1d252aeef0f2b9c4ca98b9cd111111474d52", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHM_JlX5HY", "Blue And White Simple Illustrated Healthcare Group Project Presentation", "Canva · saúde", "fcfdfefefeff191a29696a74484b77ffffffcacbcf", "10111b1e1f29eeeef2b9baca989bcd111111484851", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHXlZLSwPw", "Green Cream Cute Medical Presentation", "Canva · saúde", "fffdf6fffefc192a28656e6a497470ffffffcccfc9", "101b1a1e2928eef2f1b9cac998cdc8111111485150", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHaOictJtQ", "Blue Green And White Modern Pharmaceutical Presentation", "Canva · saúde", "eff1f8fbfbfd1826475a62752d53caffffffc0c4d1", "0f121c1d202aeeeff2b9bdca8299e3111111474952", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHOr-ewlV4", "Green Beige And Orange Illustrated Minimalist Public Health Presentation", "Canva · saúde", "f8f5effdfcfb0a3d1e556f5d7a6b53ffffffc4cdc1", "0a3d1e19492cf2f0eecac4b9d9bb8c111111446a52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAG6u4rI90U", "Blue And White Simple Medicine Project Presentation", "Canva · saúde", "eff8f8fbfdfd162c2d586868407679ffffffbfcbcb", "0f1c1c1d2a2aeef1f2b9caca95cdd0111111475152", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAGpPO7kj8M", "White And Amber Clean Medical Presentation", "Canva · saúde", "f0f4f7fbfcfd18222b5f676d666c71ffffffc0c6ca", "10161c1e242aeef0f2b9c3ca98b6cd111111484c52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHUHXpICUo", "Soft Green And Yellow Playful Illustrated Pediatric Presentation", "Canva · saúde", "f3f8effcfdfb1c1e15686b635e6c54ffffffc4c8bf", "151c0f232a1deff2eec0cab9aed0951111114c5247", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHWE9WySSI", "Green And Cream Cute Illustration Pediatric Health And Care Presentation", "Canva · saúde", "f1f6f2fbfcfb192a1c606c624e7757ffffffc1c9c3", "101b131e2921eef2efb9cabd98cda411111148514a", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHXPC2naO0", "Yellow Gold And Cream Illustrated Child Nutrition Healthy Growth Presentation", "Canva · saúde", "f7f1eafdfbf92d27166863587f6818ffffffcbc5bb", "1c190f2a271df2f1eecac6b9ecd179111111524f47", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHFDtMZkiQ", "Green Yellow Illustration Children Vaccination Presentation", "Canva · saúde", "fafafafefefe2d18167568688c6761ffffffcdc8c8", "1c110f2a1f1df2eeeecabbb9e28f83111111524847", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAG8UcYWYD4", "Beige Playful Medical Child Health Presentation", "Canva · saúde", "ececebfafaf9231c1564605c6c674dffffffc0bebc", "1c1a0f2a281df2f1eecac7b9dece87111111525047", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHKMS7Kb8c", "Green And White Cute Cartoon Illustrated Child Stunting Presentation", "Canva · saúde", "fdfcf8fefefd161715686866537c3effffffcacac6", "141c0f222a1deff2eebfcab9aacd981111114b5247", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHUlwIw8SY", "Pink Black And White Playful Pediatric Healthcare Presentation", "Canva · saúde", "fcf6f6fefcfc010101605e5eb84372ffffffc5c0c0", "1c0f142a1d22f2eeefcab9c0e481a811111152474b", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAGm9AYo6sk", "Peach Pink And Cream Playful Children S Care Healthcare Presentation", "Canva · saúde", "f5f6fdfcfcfe1c30465e69779f6019ffffffc5cad5", "1c160f2a241df2f0eecac2b9ecb679111111524c47", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHazAdinPQ", "Sage Green Cream And Brown Minimalist Illustrated Pediatric Care Presentation", "Canva · saúde", "f1f6f2fbfcfb19291c606b62556e59ffffffc1c9c3", "111b121f2920eef2eeb9cabc98cda0111111485149", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHUlwJcecc", "Blue Orange And Yellow Playful Child Mental Health Presentation", "Canva · saúde", "fdfaebfefef92d2816706c5d7e681affffffcfccbc", "1c190f2a271df2f1eecac7b9ecd379111111524f47", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAGobE2cEV8", "Teal Green And White Modern Pediatric Healthcare Medical Presentation", "Canva · saúde", "eff8f8fbfdfd111310656a6823797affffffbec6c5", "0f1c1c1d2a2aeef2f2b9caca88dcdd111111475252", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHbuDQabkY", "Navy Yellow And Coral Playful Pediatric Sleep Presentation", "Canva · saúde", "eff3f8fbfcfd14304f58687a193658ffffffbfc8d3", "0f151c1d232aeef0f2b9c1ca88afdd111111474c52", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHQHv_QBus", "Blue White Cute Playful Medical Presentation", "Canva · saúde", "feffffffffff16242d636b705b6a74ffffffcbcfd1", "0f171c1d252aeef0f2b9c4ca89bbdc111111474d52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHaYBYBH58", "Red Green And White Playful Pediatrics Presentation", "Canva · saúde", "ffffffffffff2d1816776a69b6473bffffffd1cccc", "1c110f2a1f1df2eeeecabbb9ec8579111111524847", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAG_eQVApKQ", "Blue Medical Allergy Illustrated Group Project Presentation", "Canva · saúde", "d9edfff4faff26181a5f5e667e625cffffffb2becd", "1c110f2a1f1df2eeeecabcb9ec8c79111111524847", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAG_gfxYDrs", "Blue And White Modern Pediatrics Medical Presentation", "Canva · saúde", "fefefeffffff1e1d1d6d6c6c636c8bffffffcdcccc", "0f121c1d202aeeeff2b9bdca7994ec111111474952", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAG8UQA4AjA", "Purple And White Modern Medical Pediatric Care Presentation", "Canva · saúde", "f2eff8fbfbfd1d211f6364665211d0ffffffc3c2c8", "140f1c221d2aefeef2bfb9caa079ec1111114b4752", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHZp-OqoDM", "Pink Teal And White Playful Pediatric Dental Care Presentation", "Canva · saúde", "f6ebe9fcf9f91929285d62604b6b68ffffffc5c0bf", "101b1a1e2928eef2f1b9cac998cdc9111111485150", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHeFT8ZVlM", "Green And White Minimalist Modern Pediatric Presentation", "Canva · saúde", "f7f7f7fdfdfd1b2c17646d61446c38ffffffc7cac6", "121c0f202a1deff2eebdcab9a4cd98111111495247", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHZvFuWHeE", "Blue And White Illustrated Pediatrics Presentation", "Canva · saúde", "fdfdfdfefefe302a2a6b6868587091ffffffd0cfcf", "0f151c1d232aeeeff2b9c0ca98aecd111111474c52", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHaVmqrMhM", "Pink Blue Cute Playful Pediatric Care Informative Presentation", "Canva · saúde", "fff9f8fffdfd2d20167067617e654fffffffd1c9c6", "1c150f2a231df2f0eecac1b9ecae79111111524c47", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHbuNYjUUY", "Purple And Brown Playful Pediatrics Presentation", "Canva · saúde", "fafafafefefe2d21166f686293663dffffffcdcac8", "1c150f2a231df2f0eecac1b9d4b191111111524c47", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAG3a7DlqTM", "Blue And Yellow Simple Healthcare Presentation", "Canva · saúde", "eff5f8fbfcfd16252d5e686e266080ffffffbfc7cb", "0f181c1d262aeef0f2b9c4ca89bedc111111474e52", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAG-MLQWq6E", "White Orange And Teal Simple Medical Pediatric Care Presentation", "Canva · saúde", "f1f8fefbfdff15111369696c966453ffffffc1c5ca", "1c120f2a201df2efeecabeb9cda598111111524947", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAG8tTdPtBo", "Blue And Purple Playful Medical Research Project Presentation", "Canva · saúde", "f9fafcfdfefe161d2d676b7647649fffffffc7c9ce", "0f131c1d212aeeeff2b9bfca95a9d0111111474a52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHPm6NIxIM", "Brown And White Minimalist Medical Research Presentation", "Canva · saúde", "f8f4effdfcfb3328156b64587f6951ffffffcdc7bf", "1c160f2a241df2f0eecac2b9cfb496111111524c47", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHAkj8XGTc", "Pink And Brown Illustrated Medical Research Presentation", "Canva · saúde", "fee5defff8f6492216795c53775e51ffffffd6bab2", "1c140f2a221df2efeecabfb9d9a88c111111524b47", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHU6NyWlpw", "Black Blue Modern Medical Research Presentationblack And Teal Minimalist Medical Research ", "Canva · saúde", "eff8f8fbfdfd0000005b5e5e06797bffffffbac1c1", "0001010f1010eef1f2b9caca79e9ec1111113c3d3d", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAG86ne_WWI", "Blue Illustrated Playful Medical Themed Research Project Presentation", "Canva · saúde", "eaf3fcf9fcfe2d16196f6569a1505affffffc0c2ca", "1c0f112a1d1ff2eeeecab9bbec7988111111524748", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAGoxrStPhY", "Peach And Green Modern Medical Research Presentation", "Canva · saúde", "feede1fffaf72518067164550a7a5affffffcebeb1", "0f1c181d2a26eef2f0b9cac679eccb11111147524e", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHZ76BZdro", "Green White And Black Minimalist Geometric Medical Research Presentation", "Canva · saúde", "fcfdfefefeff1a1a1a6a6a6b407668ffffffcacbcc", "0f1c191d2a27eef2f1b9cac698cdbf11111147524f", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHU3Iz6Sik", "Black Purple Modern Medical Research Presentation", "Canva · saúde", "f2eff8fbfbfd0000005c5b5e4f3584ffffffbdbac1", "0000010f0f10efeef2bfb9caa792d31111113c3c3d", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHROpdZB6U", "Purple And Yellow Modern Oncology Research Presentation", "Canva · saúde", "fffefafffffe24162d7168759137ccffffffcfcbcd", "170f1c251d2af0eef2c4b9cabc85e01111114d4752", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHPVHJJt_s", "Blue And White Illustrated Medical Research Project Presentation", "Canva · saúde", "ffffffffffff16232d646b702274acffffffcccfd1", "0f171c1d252aeef0f2b9c3ca79beec111111474d52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHPg8rwWGI", "Blue Modern Medical Research Presentation", "Canva · saúde", "eff3f8fbfcfd1a2c425b6673223752ffffffc0c7d0", "1a2d43283a4eeeeff2b9c1ca93afd21111114f5e6f", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHP53lduN0", "White Blue Simple Minimalist Medical Presentation", "Canva · saúde", "fdfdfcfefefe0000006060601f63c6ffffffc5c5c5", "0f141c1d222aeeeff2b9c0ca7ba8ea111111474b52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHRPTluFbo", "Blue And White Modern Research Project Presentation", "Canva · saúde", "fefeffffffff05070e64656a3c739bffffffc7c8ca", "0f171c1d252aeef0f2b9c3ca90b8d4111111474d52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHWEf5cF8s", "Blue White Simple Medical Research Presentation", "Canva · saúde", "eff6f8fbfcfd16282d5e6a6e2f7488ffffffbfc9cb", "0f191c1d272aeef1f2b9c7ca8dc7d8111111474f52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHBkR1QLUw", "Pink And White Modern Innovation Medical Presentation", "Canva · saúde", "fffefeffffff000323616276bc3d79ffffffc7c7ce", "1c0f152a1d23f2eef0cab9c1e184b011111152474c", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHJ-CLbpyw", "Dark Blue And White Modern Viruses Illustrated Presentation", "Canva · saúde", "eff6f8fbfcfd0334494f6b772d667bffffffbbcbd2", "063b5015475aeef1f2b9c6ca8fc3d6111111406878", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHIIvtQ4oI", "Teal Modern Medical Telemedicine Research Presentation", "Canva · saúde", "f0f8f7fbfdfd251d176765614e716effffffc3c8c6", "0f1c1b1d2a29eef2f1b9cac998cdc9111111475250", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHZwQso3bQ", "Purple White And Blue Modern Medical Research Presentation", "Canva · saúde", "f2f0f7fbfbfd21173c655e7630264dffffffc4c0ce", "251a4032284befeef2beb9caa598cd111111584f6c", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHbXX6A6AY", "Blue White Modern Minimalist Science Medical Research Presentation", "Canva · saúde", "f1f2f6fbfbfc191d2960636b4a5477ffffffc1c3c9", "11131b1f2129eeeff2b9bdca98a4cd111111484a51", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHZcpC0jgw", "White Purple Minimalist Medical Research Presentation", "Canva · saúde", "ffffffffffff1d162d6d69777c57c9ffffffcdccd1", "130f1c211d2aefeef2bfb9caa386df1111114a4752", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHMpXUrHx8", "Teal And Black Modern Medical Presentation", "Canva · saúde", "eff7f8fbfdfd071c1f5a696b1d464cffffffbcc7c8", "020506111415eef1f2b9c8ca90ccd51111113d4041", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHPbdCOuJs", "Pink And Yellow Playful Medical Research Project Presentation", "Canva · saúde", "fde1e5fef7f82d161c70595e8f5667ffffffcfb4b9", "1c0f132a1d21f2eeefcab9beec799a11111152474a", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHMz3GcTZg", "Blue And Green Modern Medical Healthcare Presentation", "Canva · saúde", "eff8f8fbfdfd0403105d6068265f63ffffffbbc2c5", "030307121216eef1f2b9c9ca90d0d51111113e3e42", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAG26KWmUg4", "Green Illustrated Microbiology Final Project Presentation", "Canva · saúde", "fbf6f1fefcfb3232316b6968626c48ffffffcfcbc7", "181c0f262a1df0f2eec5cab9c1d78e1111114e5247", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHJVCW1Wf8", "Pink White Minimalist Modern Medical Project Presentation", "Canva · saúde", "fee1ebfff7f92d161d705960935268ffffffd0b4be", "1c0f132a1d21f2eeefcab9bfec799f11111152474a", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHZyaUNyGE", "Teal Blue And White Modern Professional Medical Research Presentation", "Canva · saúde", "fefefeffffff033f5153747d0e7592ffffffc7d4d8", "0f191c1d272aeef1f2b9c7ca79d2ec111111474f52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHUmMsW3eE", "Blue Purple And White Modern Medical Research Presentation", "Canva · saúde", "eff2f8fbfbfd0a08446161883559adffffffbdbfd0", "0f131c1d212aeeeff2b9beca8aa2db111111474a52", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHGyhlKTJo", "Soft Blue Clean Medical Research Presentation", "Canva · saúde", "eff1f8fbfbfd0405085d5f63556899ffffffbbbdc3", "0f131c1d212aeeeff2b9beca869fdf111111474a52", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHAX02kWLw", "Blue And Yellow Illustrated Medical Theme Research Project Presentation", "Canva · saúde", "eff3f8fbfcfd16202d5e656e183b65ffffffbfc5cb", "0f151c1d232aeef0f2b9c1ca83aee2111111474c52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHZ4sQb1Yg", "Blue Teal And Red Illustrated Cancer Treatment Medical Research Presentation", "Canva · saúde", "fefffeffffff012e4457707d506f7dffffffc6d1d5", "0f181c1d262aeef0f2b9c5ca84c4e1111111474e52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHAVrLXuFs", "Blue And White Modern Illustrated Medical Research Project Presentation", "Canva · saúde", "eff4f8fbfcfd16242d5e686e4a718bffffffbfc6cb", "0f171c1d252aeef0f2b9c4ca90bad5111111474d52", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHJt_oiydo", "Yellow Minimalist Illustrative Medical Research Presentation", "Canva · saúde", "fefde1fffef7162c2d636f66196468ffffffcbcfb9", "0f1c1c1d2a2aeef1f2b9caca84dde1111111475152", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHQKX66Xhg", "White And Blue Modern Clinical Research Presentation", "Canva · saúde", "fafafafefefe003c5851708056707effffffc3d0d6", "0f171c1d252aeef0f2b9c4ca98bacd111111474d52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHQHb2ddPA", "Light Blue Purple Clean Professional Modern Medical Research Presentation", "Canva · saúde", "fdfbfefefeff25172b7168756d6471ffffffcdc9d0", "180f1c261d2af0eef2c5b9cabc98cd1111114e4752", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHZXDDrwEc", "Blue Teal And White Modern Illustrated Medical Research Presentation", "Canva · saúde", "eff0f8fbfbfd16182d6365742a3479ffffffbfc0cb", "0f111c1d1f2aeeeef2b9bbca8d97d8111111474852", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHAYOasfsY", "Purple Blue And Yellow Abstract Medical Theme Research Project Presentation", "Canva · saúde", "f8eff7fdfbfd2d162b6e5e6d913d8bffffffcbbfca", "1c0f1b2a1d29f2eef1cab9c9d293cd111111524750", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAG-MQj5h3U", "Blue And White Illustrated Skeleton Anatomy Presentation", "Canva · saúde", "fefefeffffff0000006161615f727cffffffc6c6c6", "0f181c1d262aeef0f2b9c4ca8fbdd6111111474e52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHN9No_L9I", "Pink And Yellow Illustrated Reproductive Physiology Presentation", "Canva · saúde", "f9e4e8fdf7f92e2e2d625c5d776033ffffffccbcbf", "1c180f2a261df2f0eecac4b9e8c37d111111524e47", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHbEE_bXOE", "Red Pink And White Illustrated Human Heart Presentation", "Canva · saúde", "fdfefefeffff2d1616766868c93534ffffffcfcbcb", "1c0f0f2a1d1df2eeeecab9b9ea7c7b111111524747", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHYiPH4tE0", "Light Blue And White Modern Illustrated Neurology Medical Presentation", "Canva · saúde", "fcfefefeffff16242d626b70427697ffffffc9ced0", "0f171c1d252aeef0f2b9c4ca84bce1111111474d52", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHMdjPP_As", "Red Cream Abstract Illustration Anatomy Project Presentation", "Canva · saúde", "f8f3eefdfcfa2d161c7465679e5368ffffffcbc2c0", "1c0f132a1d21f2eeefcab9bed98ca111111152474a", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHP7C5ZBG4", "Blue Modern Medical Osteoporosis Presentation", "Canva · saúde", "eff5f8fbfcfd1a2f435b687456707effffffc0c9d0", "0f181c1d262aeef0f2b9c4ca86c0df111111474e52", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHFSqB8vgI", "Red And Yellow Pastel Simple Illustrated Human Eye Anatomy Presentation", "Canva · saúde", "fff8dcfffdf52d161777675dbf444cffffffd1c6b1", "1c0f102a1d1ef2eeeecab9bae1848a111111524748", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAFjGRCQWAM", "Pink Illustrative The Human Body Presentation", "Canva · saúde", "fffffdfffffe2d16167769688a6667ffffffd1ccca", "1c0f0f2a1d1df2eeeecab9b9ec797b111111524747", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHQmIzukHo", "Pink And Blue Illustrated Strong Bones Presentation", "Canva · saúde", "ffe6e7fff8f816252d646368536873ffffffccbcbe", "0f181c1d262aeef0f2b9c5ca8fbfd6111111474e52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAG7T3-6P6g", "Green Vintage Human Skeleton Anatomy Group Project Presentation", "Canva · saúde", "f3fde1fcfef71b1f19686d601c7c52ffffffc3ccb5", "0f1c161d2a24eef2f0b9cac382e3b811111147524c", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAG5MtOspGY", "Brown Vintage Illustrated Anatomy Group Project Presentation", "Canva · saúde", "f8f5effdfcfb47340e6e6450826b46ffffffd1cbbe", "1c170f2a251df2f0eecac4b9d0b995111111524d47", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAG2n0CicHQ", "Pink And Blue Illustrated Anatomy Group Project Presentation", "Canva · saúde", "fffeffffffff2d161e77686ead4a70ffffffd1cbce", "1c0f142a1d22f2eeefcab9c0db8aa911111152474b", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHbzGsCUQQ", "Navy Blue And Sky Blue Modern Minimalist Illustration Neuroscience Presentation", "Canva · saúde", "eff3f8fbfcfd00276052698b06326dffffffbac6d7", "032d69123a72eeeff2b9c1ca80aeed1111113e5e8b", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHZBxncjrg", "Red Cream And White Modern The Skeleton And Bones Anatomy Presentation", "Canva · saúde", "f8efeffdfbfb2d1616746363973739ffffffcbbfbf", "1c0f0f2a1d1df2eeeecab9bad68f90111111524747", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHHr4n1hC4", "Blue And White Minimalist Human Skeletal System Medical Presentation", "Canva · saúde", "e0f0f8f6fbfd161f2d59636e1f63c6ffffffb4c2cb", "0f141c1d222aeeeff2b9c0ca7ba8ea111111474b52", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHWLspjvFM", "Light Blue And Monochrome Minimalist Neurology Presentation", "Canva · saúde", "e4e9fff7f9ff161c2c5a5f7066686fffffffb7bcd1", "0f121c1d202aeeeff2b9beca98a5cd111111474952", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHYRpqCJns", "Black And Cream Vintage History Of Medicine Presentation", "Canva · saúde", "f7f0dcfdfbf50b09086561596c6758ffffffc3bdad", "1c190f2a271df2f1eecac6b9dec887111111524f47", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAG54jd9EUQ", "Cream Red Playful Bone Nerves Anatomy Group Project Presentation", "Canva · saúde", "fbfbebfefef92d171675686298443fffffffcec9bc", "1c100f2a1e1df2eeeecabab9d29693111111524847", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHNrnMI9HI", "Pink And Brown Illustrated Skin Presentation", "Canva · saúde", "f8efeffdfbfb3f292171635e815e5cffffffcfc3c2", "1c100f2a1e1df2eeeecabab9e28783111111524847", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHc1vjl80s", "Pink White And Purple Illustrated Human Anatomy Presentation", "Canva · saúde", "fedcdffff5f616182d6358664e59b9ffffffcbb1b8", "0f101c1d1e2aeeeef2b9bbca8992dc111111474852", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHPmQ0yfoE", "Blue Pink And Yellow Illustrated Muscular Anatomy Presentation", "Canva · saúde", "fefaf1fffefb16212d686d71476e93ffffffcbcac6", "0f161c1d242aeef0f2b9c2ca8fb4d6111111474c52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHPm2pw_xE", "Black White Simple Building Strong Bones Presentation", "Canva · saúde", "f2f2f2fbfbfb0101015d5d5d1d1f22ffffffbdbdbd", "141517222325eeeff2b9c0ca98adcd1111114a4c4e", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHP_7ThLIM", "Pink And Red Illustrated Playful Human Body Presentation", "Canva · saúde", "fff6f1fffcfb2d1616776664935f5effffffd1c5c1", "1c0f0f2a1d1df2eeeecabab9ec7c79111111524747", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHMPD84RD8", "Peach And White Illustrated Human Anatomy Presentation", "Canva · saúde", "fff5f4fffcfc2d1d1670645f7d6a60ffffffd1c5c3", "1c130f2a211df2efeecabfb9ec9d79111111524a47", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAG5V7aiD8c", "Blue Orthopedic Education Anatomy Group Project Presentation", "Canva · saúde", "eff5f8fbfcfd16252d5e686e2b556bffffffbfc7cb", "0f181c1d262aeef0f2b9c4ca92bdd3111111474e52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHZvS2Yzyw", "Dark Blue And Cyan Modern Neuroscience Presentation", "Canva · saúde", "eff1f8fbfbfd0000355b5c7f152967ffffffbabccd", "020237111143eeeff2b9bdca8099e51111113d3d66", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHL4va5uZc", "Pink And Red Illustrated Muscles Anatomy Presentation", "Canva · saúde", "f8efeffdfbfb2d16167463638c5a58ffffffcbbfbf", "1c100f2a1e1df2eeeecabab9e6827f111111524847", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHI872CAAc", "Navy Blue Grey And Coral Modern Minimalist Professional Cardiovascular Presentation", "Canva · saúde", "f0f7fdfbfdfe0e3343556a755b7179ffffffbeccd4", "0f191c1d272aeef1f2b9c6ca91c1d4111111474f52", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAG6vo_A-fY", "Blue Illustrated Physical Therapy Presentation", "Canva · saúde", "deeffff6fbff162c425364754a6a8effffffb2c4d5", "0f151c1d232aeef0f2b9c1ca89b1dc111111474c52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAG193pOT-Q", "Red White Playful Biology Human Muscle Anatomy Group Project Presentation", "Canva · saúde", "fefffeffffff2d1616766968d8272affffffd0cccb", "1c0f0f2a1d1df2eeeecab9bae87d7f111111524747", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHb5H7ZQTk", "Green Cream And Burgundy Illustrated Neuroscience Presentation", "Canva · saúde", "f7f2f0fdfbfb1f0d1871646a726a68ffffffc7c0c0", "1c12102a201ef2efeecabcb9cda298111111524948", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHNjBimBHM", "Maroon Gray Modern Human Skeletal System Presentation", "Canva · saúde", "f8eff1fdfbfb2d161c6e5e62682b3bffffffcbbfc2", "1c0f132a1d21f2eeefcab9bed293a311111152474a", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAG4vlj3K48", "Beige Pastel Modern Playful Introduction To The Human Anatomy Presentation", "Canva · saúde", "f7f4edfdfcfa2d21166e665e816446ffffffcbc6be", "1c160f2a241df2f0eecac2b9ddb388111111524c47", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAG4WvKNxk4", "Light Blue And Red Playful Anatomy Group Project Presentation", "Canva · saúde", "f0f7f7fbfdfd0000005b5e5e5a6b6cffffffbbc1c1", "0f1b1c1d292aeef1f2b9c9ca98cacd111111475052", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAG47glPsVI", "Beige And Red Simple Modern Human Anatomy And Health Awareness Presentation", "Canva · saúde", "f0f0f0fbfbfb0845544d6b72b14b4fffffffbdcace", "1c0f102a1d1ef2eeeecab9bad19496111111524748", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAFinfjtKHI", "Purple Illustrative The Human Body Presentation", "Canva · saúde", "eae7fbf9f8fe2d161e695b67a53a61ffffffc0b9ca", "1c0f142a1d22f2eeefcab9bfd78ea911111152474b", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHa5XQHF9E", "Blue Pink And White Illustrated Human Anatomy Presentation", "Canva · saúde", "eff4f8fbfcfd16212d5e666e4d6d8dffffffbfc6cb", "0f161c1d242aeef0f2b9c2ca87b3de111111474c52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHLnZcV4qM", "Red And Beige Illustrated Bones With Osteoarthritis Project Presentation", "Canva · saúde", "f8f0effdfbfb2d18166e5f5ea32519ffffffcbc0bf", "1c100f2a1e1df2eeeecabbb9eb847a111111524847", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAGyyFUDeU8", "Beige Pink Playful Biology Anatomy Group Project Presentation", "Canva · saúde", "fff6d1fffcf22d28166a644f736c53ffffffd1c9a8", "1c1a0f2a281df2f1eecac7b9ecd579111111525047", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHPT0n4MRI", "Pink And Brown Illustrated Human Reproductive Physiology Presentation", "Canva · saúde", "ffebecfff9fa382423705f5e7a6464ffffffd3bfc0", "1c100f2a1e1df2eeeecabab9e8827d111111524847", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAGzUQJO9D8", "Pink White Playful Epidermis Anatomy Group Project Presenta", "Canva · saúde", "fefefeffffff2d1916766a68816460ffffffd0cccb", "1c110f2a1f1df2eeeecabbb9e19084111111524847", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAG85Br42cs", "Pink And Blue Illustrated Muscular Anatomy Group Project Presentation", "Canva · saúde", "ffe0e8fff6f916202d645e683f6795ffffffccb6bf", "0f151c1d232aeef0f2b9c1ca7faee6111111474c52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHOzTQiqRA", "Blue Modern Medical Case Review Presentation", "Canva · saúde", "eff3f8fbfcfd1523365e6773396393ffffffbfc5cd", "152338233044eef0f2b9c1ca91b0d41111114b5666", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHH15JhG1c", "Black And White Modern Case Study Presentation", "Canva · saúde", "f3f3f4fcfcfc0000005c5c5d1d1f22ffffffbebebe", "010101101010eeeff2b9c0ca98adcd1111113c3c3d", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHOHqJ6CrQ", "Green White Modern Medical Case Overview Presentation", "Canva · saúde", "f1f6f3fbfcfc192920606b6548765dffffffc1c9c5", "101b151e2923eef2f0b9cac198cdb011111148514c", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHOSznerCU", "Blue White Modern Medical Case Review Presentation", "Canva · saúde", "eff3f8fbfcfd092a5952647f0e5093ffffffbcc7d5", "0f161c1d242aeef0f2b9c2ca79b2ec111111474c52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHO26-ksr0", "Beige Brown Modern Case Study Analysis Presentation", "Canva · saúde", "fffffeffffff3a230e786b5e81643cffffffd4cfc9", "1c170f2a251df2f0eecac3b9e0ba85111111524d47", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHQKRkpsxA", "White Green Modern Medical Case Presentation", "Canva · saúde", "ffffffffffff0000006161616b6a3effffffc7c7c7", "1c1c0f2a2a1df2f1eecacab9ebe97a111111525147", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHWFxxNODo", "Black White And Pink Modern Grunge Case Study Presentation", "Canva · saúde", "f8eff2fdfbfb121213696668cb2857ffffffc5bec1", "1c0f132a1d21f2eeefcab9bee67f9d11111152474a", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHOz7caHmQ", "Blue Modern Medical Case Overview Presentation", "Canva · saúde", "f0f2f7fbfbfd1f2c3f5e65713b4970ffffffc2c6cf", "0f131c1d212aeeeff2b9beca98a6cd111111474a52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHXgQ2eiPA", "Blue White Book Paper Hand Drawn Case Study Project Presentation", "Canva · saúde", "f8f7f3fdfdfc16252d61696c616e74ffffffc6c9c7", "0f181c1d262aeef0f2b9c5ca90bdd5111111474e52", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHZKIJ7L58", "Sky Blue And Coral Minimalist Illustrated Clinical Case Presentation", "Canva · saúde", "ffffffffffff16262d646c70497081ffffffcccfd1", "0f181c1d262aeef0f2b9c5ca89c3dc111111474e52", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHYVOED6S4", "Green Blue Minimalist Formal Medical Case Project Presentation", "Canva · saúde", "f0f7fdfbfdfe162c29596768487870ffffffc0cace", "0f1c1a1d2a28eef2f1b9cac898cdc5111111475250", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHY5TwFMBM", "Beige Blue Illustrative Minimalist Case Study Presentation", "Canva · saúde", "fef7e5fffdf81d212a6767662b3a7dffffffccc8bc", "0f121c1d202aeeeff2b9bcca8d9bd8111111474952", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHO85YybFo", "Blue Modern Medical Case Presentation", "Canva · saúde", "eff2f8fbfbfd17223d5e66771653c6ffffffbfc4cf", "0f141c1d222aeeeff2b9bfca79a1ec111111474b52", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHY7hyNEto", "Green Orange Pastel Minimal Case Study Presentation", "Canva · saúde", "ebf5edf9fcfa172b1958665a606b61ffffffbcc9be", "0f1c101d2a1eeef2eeb9cabb98cd9c111111475248", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHY5yq1teE", "Grey Yellow Minimalist Case Study Presentation", "Canva · saúde", "f2f2f2fbfbfb0000005c5c5c706a35ffffffbdbdbd", "1c1b0f2a291df2f1eecac9b9e4db81111111525047", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHYgfyZ_I8", "Blue Modern Case Study Presentation", "Canva · saúde", "eff3f8fbfcfd161f2d5e656e1053bbffffffbfc4cb", "0f141c1d222aeeeff2b9c0ca79a6ec111111474b52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHX-_nr5VA", "Pink Yellow And Purple Gradient Modern Case Study Presentation", "Canva · saúde", "f8eff1fdfbfb0000005e5b5c7c6268ffffffc1babc", "1c0f122a1d20f2eeefcab9bdec7995111111524749", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHPtFxaOg0", "White Blue Modern Medical Case Presentation", "Canva · saúde", "ffffffffffff161c2d696c774569c6ffffffcccdd1", "0f131c1d212aeeeff2b9beca7999ec111111474a52", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHbESr83uI", "Blue And White Modern Medical Case Study Presentation", "Canva · saúde", "f9f9f9fdfdfd022b4b566d7f267395ffffffc3ccd3", "0f181c1d262aeef0f2b9c5ca79c9ec111111474e52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHOHrl2haA", "White And Blue Modern Clinical Case Presentation", "Canva · saúde", "ffffffffffff070038656184566e78ffffffc8c7d3", "10181b1e2629eef1f2b9c6ca98bfcd111111484e51", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHaG-BSsHw", "White Green Simple Case Study Presentation", "Canva · saúde", "f3f7f0fcfdfb2a3314646a583d562cffffffc7ccc0", "141c0f222a1deff2eec0cab9adcd981111114b5247", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHX-i9KK_c", "Brown And White Simple Illustration Case Study Presentation", "Canva · saúde", "fffffeffffff2d21167069638a633fffffffd1cecb", "1c150f2a231df2f0eecac1b9deb187111111524c47", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHOZ2wOUzM", "Blue White And Green Modern Case Review Presentation", "Canva · saúde", "eff3f8fbfcfd252e3961676e5f6c7cffffffc3c8ce", "0f151c1d232aeeeff2b9c1ca8faed6111111474c52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHOGl50fOI", "Green Modern Medical Case Review Presentation", "Canva · saúde", "eff8f5fbfdfc162d265868632c7861ffffffbfcbc7", "0f1c181d2a26eef2f0b9cac58fd6c011111147524e", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHZKpj67S0", "Blue Coral Pink And Navy Minimalist Illustrated Medical Case Presentation", "Canva · saúde", "f9fdfffdfeff16262d616c705c7179ffffffc7ced1", "0f191c1d272aeef1f2b9c6ca7ecae7111111474f52", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHYj2GvgGE", "Pastel Vintage Case Study Presentation", "Canva · saúde", "eff8f8fbfdfd2d24166b6961796b53ffffffc4c9c6", "1c170f2a251df2f0eecac4b9ebc27a111111524d47", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHcvjQUee8", "Pink Blue Minimalist Illustrated Medical Case Presentation", "Canva · saúde", "fdfaf6fefefc2f21187068618a6874ffffffd0cac5", "1c0f142a1d22f2eeefcab9bfec79a311111152474b", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHZ05dtYeo", "Purple Beige Bold Modern Case Study Presentation", "Canva · saúde", "f5ede0fcfaf614171665635e6c665effffffc4beb4", "1c170f2a251df2f0eecac3b9daba8b111111524d47", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHQuT7NgXM", "Blue Modern Medical Case Study Presentation", "Canva · saúde", "eff4f8fbfcfd16222d5e676e3c71a3ffffffbfc6cb", "0f161c1d242aeef0f2b9c2ca8db4d8111111474c52", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHNYI8gLh8", "Blue White Modern Medical Case Presentation", "Canva · saúde", "fbfcfefefeff161b2d686a763c65dbffffffc9cbd0", "0f121c1d202aeeeff2b9beca7996ec111111474952", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHOnbj7UiI", "Purple White Modern Case Study Analysis Persentation", "Canva · saúde", "fffefeffffff2c103576657b8e648dffffffd1cad2", "1c0f1c2a1d2af2eef1cab9cad68fd5111111524751", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHYt2qEpk0", "Brown White And Cream Simple Abstract Case Study Presentation", "Canva · saúde", "f8f1effdfbfb2d1c166e625eae5130ffffffcbc2bf", "1c130f2a211df2efeecabeb9de9e87111111524a47", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAG1mPaF3BY", "Blue White Playful Tooth Dental Health Group Project Presentation", "Canva · saúde", "f1f6f6fbfcfc0f121665696b5f6f6fffffffbfc4c5", "111a1a1f2828eef2f2b9caca98cdcd111111485050", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHTvK8vM5M", "Pink Purple And Blue Modern Dental Care Presentation", "Canva · saúde", "fffbfffffeff2a18257568728d5e7effffffd0c9cf", "1c10182a1e26f2eef0cab9c5cd98bd11111152484e", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHKLsoq0yw", "Blue And White Illustrated Dental Project Presentation", "Canva · saúde", "f5f5f5fcfcfc2d16167366668e5d5bffffffc9c4c4", "1c100f2a1e1df2eeeecabab9ec7d79111111524847", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHJ3035k5o", "Blue Playful Dental Group Project Presentation", "Canva · saúde", "e4f2fff7fbff2d161a685f66ad485affffffbcc2cd", "1c0f122a1d20f2eeefcab9bce97c90111111524749", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHFJpxXpwc", "Blue White Illustration Dental Health Presentation", "Canva · saúde", "fbfbfafefefe2d1d166f666282675affffffcecac8", "1c130f2a211df2efeecabfb9e6a07f111111524a47", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHCP1LpovU", "Green And Blue Cute Dental Illustration Group Project Presentation", "Canva · saúde", "f2f9fffbfdff192024666c7150716dffffffc2c9cf", "0f1c1b1d2a29eef2f1b9cac895d0c9111111475250", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHIVqAqaFA", "Vivid Cyan And White Modern Illustrated Dental Care Presentation", "Canva · saúde", "f4fcfcfcfefe162d2c5f706f5e6969ffffffc3cece", "0f1c1c1d2a2aeef2f1b9caca95d0ce111111475251", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHOf2tEySA", "White And Blue Illustrative Dental Care Presentation", "Canva · saúde", "fffffeffffff0000006161615d6e79ffffffc7c7c6", "0f171c1d252aeef0f2b9c4ca98b8cd111111474d52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHAxlbQbpU", "Blue And White Modern Illustrated Dental Health Presentation", "Canva · saúde", "eff4f8fbfcfd16232d5e676e2c71a2ffffffbfc6cb", "0f171c1d252aeef0f2b9c3ca7fbbe6111111474d52", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHWoRmAlmY", "Blue And Green Playful Dental Care Presentation", "Canva · saúde", "e5f3fef8fcff16242d5b6870516a78ffffffb7c5d0", "0f181c1d262aeef0f2b9c4ca8dbdd8111111474e52", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHGpgvqzw8", "Blue And White Modern Dental Health Presentation", "Canva · saúde", "d3f3fff3fcff16262d556870556a73ffffffa9c6d1", "0f181c1d262aeef0f2b9c6ca79cbec111111474e52", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAG4RWE2Whg", "Blue And White Clean Professional Dental Group Project Presentation", "Canva · saúde", "fafbfbfefefe192829636c6d5f6f70ffffffc8cdcd", "101a1b1e2829eef1f2b9c9ca98cacd111111485051", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAG5uJEXhXM", "Red Playful Mouth And Dental Anatomy Group Project Presentation", "Canva · saúde", "f8efeffdfbfb491b1a775c5b562423ffffffd2c0c0", "1c0f0f2a1d1df2eeeecabab9d39492111111524747", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHVI5DSG7s", "Blue White Modern Dental Clinic Presentation", "Canva · saúde", "fcfdfffefeff17273d636c7a886a64ffffffcaced4", "1c120f2a201df2efeecabcb9d99a8c111111524947", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHSEO3DkxM", "Blue And White Modern Dental Care Presentation", "Canva · saúde", "eff3f8fbfcfd172842596373456b99ffffffbfc6d0", "0f151c1d232aeef0f2b9c1ca96b0cf111111474c52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHSt-qWHtw", "White Pink And Black Modern Dental Care Presentation", "Canva · saúde", "feeaf4fff9fc2b171d6f5d64995268ffffffd0bcc5", "1c0f132a1d21f2eeefcab9bfcd98a911111152474a", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHQ2bskcWs", "Blue And White Playful Dental Health Presentation", "Canva · saúde", "edf2fafafbfe161f2d5e646f4a6ea0ffffffbec4cd", "0f151c1d232aeeeff2b9c0ca96aecf111111474c52", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHYHnfXIqc", "Purple Violet And White Modern Dental Health Presentation", "Canva · saúde", "f2eff8fbfbfd1e162d696374381b6dffffffc3bfcb", "140f1c221d2aefeef2bfb9caa584e11111114b4752", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAFeX5gJ-Oc", "Pink And Yellow Cute Illustrative Dental Clinic Business Presentation", "Canva · saúde", "fafaedfefefa17213b6268725e6e58ffffffc8cac6", "131c0f212a1deff2eebecab9a5d1941111114a5247", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHbLLAzEAA", "Blue And White Modern Teeth And Dental Health Presentation", "Canva · saúde", "eff0f8fbfbfd16192d6366744d60d9ffffffbfc1cb", "0f111c1d1f2aeeeef2b9bcca818ee4111111474852", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHOmrmJEhk", "Blue And White Professional Dental Care Presentation", "Canva · saúde", "eff5f8fbfcfd16242d5e686e2b6f9bffffffbfc7cb", "0f171c1d252aeef0f2b9c4ca87bcde111111474d52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHWoUe__bE", "Blue And Yellow Playful Dental Health Presentation", "Canva · saúde", "f8f6effdfcfb1414186665657e6a30ffffffc6c4c0", "1c190f2a271df2f1eecac6b9ecce79111111524f47", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHdHIecCtI", "Blue And White Illustrated Dental Health Presentation", "Canva · saúde", "f1f8fdfbfdfe16202d5e6770626a73ffffffc1c8cf", "0f151c1d232aeeeff2b9c1ca94afd1111111474c52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHQHidMxzw", "Blue And Yellow Playful Illustrated Dental Care Presentation", "Canva · saúde", "fefefeffffff2d2816706d63736b4effffffd0cfcb", "1c190f2a271df2f1eecac7b9ecd379111111524f47", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHT8FMuEus", "White Black And Green Modern Dental Care Presentation", "Canva · saúde", "edf9f9fafdfd162d235869631c7c52ffffffbeccca", "0f1c161d2a24eef2f0b9cac382e3b811111147524c", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHOShL03JI", "Blue Illustrated Dental Care Presentation", "Canva · saúde", "f9fefffdffff16232d616a705e6971ffffffc7ced1", "0f171c1d252aeef0f2b9c3ca94b8d1111111474d52", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHbJ1_QEWk", "Cream And Green Illustrated Dental Health Presentation", "Canva · saúde", "fdf9eefefdfa162d255e696028614effffffcaccc2", "0f1c181d2a26eef2f0b9cac593d2bd11111147524e", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHPm1MTIvU", "Red Pink Illustrative Dental Care Presentation", "Canva · saúde", "f8efeffdfbfb2d16167463636b0906ffffffcbbfbf", "1c100f2a1e1df2eeeecabab9ec7d79111111524847", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHOU8CQras", "Purple And White Illustration Dental Presentation", "Canva · saúde", "f3eff8fcfbfd1e162d696374744fafffffffc4bfcb", "140f1c221d2aefeef2c0b9caac96cf1111114b4752", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAGtUpEAVZY", "Beige Pink Simple Pre Test Dental Presentation", "Canva · saúde", "f2eae2fbf9f71c1e1e62615e6a645fffffffc3bdb7", "1c160f2a241df2f0eecac2b9cfb396111111524c47", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHUC01cYPw", "Blue White And Orange Modern Dental Clinic Presentation", "Canva · saúde", "f0f1effbfbfb130d1267646651688fffffffbfbfbe", "0f141c1d222aeeeff2b9c0ca7da5e8111111474b52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHH0fkfDjI", "Blue And Red Illustrated Tooth Anatomy Group Project Presentation", "Canva · saúde", "fbfbfbfefefe16232d62696f467396ffffffc9cbce", "0f171c1d252aeef0f2b9c3ca92b7d3111111474d52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHCbk_qDys", "White Blue Modern Dental Health Presentation", "Canva · saúde", "fefefeffffff181a1a696b6b0a7a93ffffffcbcccc", "0f1a1c1d282aeef1f2b9c7ca79d6ec111111475052", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAGUgiV_zbg", "Brown And Beige Minimalist Dental Clinic Presentation", "Canva · saúde", "f6f4f1fcfcfb37322b66635e7d6850ffffffccc9c5", "1b161029241ef2f0eecac2b9cdb498111111514c48", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAG9x1dAMqk", "Blue Modern Minimalist Dental Care Presentation", "Canva · saúde", "def6fff6fcff16252d586870536e7cffffffb2c8d1", "0f181c1d262aeef0f2b9c5ca88c0dd111111474e52", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAFiW-fmYjw", "Purple Green Pink Creative Dental Clinic Presentation", "Canva · saúde", "e4f2fdf7fbfe16182d5f66765e65a6ffffffb7c2cf", "0f101c1d1e2aeeeef2b9bbca8e94d7111111474852", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHTf5bUro0", "Blue White And Yellow Playful Dental Health Presentation", "Canva · saúde", "e0f4f3f6fcfc162d2b5467655e6b6affffffb4c8c7", "0f1c1b1d2a29eef2f1b9cac98fd6d1111111475250", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHMI4yhJEc", "Blue And White Flat Illustrated Dental Teeth Group Project Presentation", "Canva · saúde", "def2fdf6fbfe192a495564787d6262ffffffb3c6d5", "1c0f0f2a1d1df2eeeecab9b9ec7979111111524747", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHZK9hrq2w", "Blue White And Navy Minimal Dental Hygiene Presentation", "Canva · saúde", "e0effdf6fbfe161f2d5963701f63c6ffffffb4c1cf", "0f141c1d222aeeeff2b9c0ca7ba8ea111111474b52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAGeHPtoTBo", "Blue And White Modern Dental Medical Presentation", "Canva · saúde", "eff1f8fbfbfd161a2d5e616e5466a7ffffffbfc2cb", "0f121c1d202aeeeff2b9bdca7991ec111111474952", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHIKO1iSZY", "Blue And White Playful Dental Presentation", "Canva · saúde", "eff4f8fbfcfd16222d5e676e54718cffffffbfc6cb", "0f161c1d242aeef0f2b9c2ca79b5ec111111474c52", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHInm2riVk", "Blue And White Illustrative Dental Health Presentation", "Canva · saúde", "fdfefefeffff0025365b717b50748cffffffc5ced2", "0f171c1d252aeef0f2b9c3ca91b9d4111111474d52", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAG2SkWCgos", "Blue And Yellow Playful Teeth Cleaning Presentation", "Canva · saúde", "eff2f8fbfbfd161c2d5e626e536aa1ffffffbfc3cb", "0f131c1d212aeeeff2b9beca93a6d2111111474a52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHUyBpUSX0", "White Purple And Black Modern Dental Care Presentation", "Canva · saúde", "ffffffffffff1e162d6e69777446c2ffffffceccd1", "140f1c221d2aefeef2c0b9caa98cd91111114b4752", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHFk9GN4Es", "Soft Pink And Red Flat Illustrated Health Presentation", "Canva · saúde", "fff1f1fffbfb2d16167764647f5f60ffffffd1c1c1", "1c0f0f2a1d1df2eeeecab9b9ec797b111111524747", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHOBdfYFTU", "Blue White Modern Public Health Presentation", "Canva · saúde", "ffffffffffff27201f6d69685c7487ffffffcfcece", "0f161c1d242aeef0f2b9c3ca93b6d2111111474c52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHQvPKImo8", "Navy Blue And Pink Illustrated Abstract Mental Health Presentation", "Canva · saúde", "eff2f8fbfbfd161d2d5e636e1e3466ffffffbfc3cb", "0f131c1d212aeeeff2b9beca89a2dc111111474a52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHNSgKevws", "Light Pink And Grey Illustrated Mental Health Understanding Presentation", "Canva · saúde", "fef6f9fffcfd010101615e5f81646effffffc6c0c2", "1c0f142a1d22f2eeefcab9bfde87a511111152474b", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHLpott7Xo", "Pastel Illustrated Mental Health Awareness Presentation", "Canva · saúde", "f7fce8fdfef9002a46556e77487388ffffffc1cec4", "0f181c1d262aeef0f2b9c5ca91bdd4111111474e52", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHNkANECzw", "Pastel Illustrated Mental Health Clinic Presentation", "Canva · saúde", "eff0eafbfbf916252d5e6769426e84ffffffbfc3c0", "0f181c1d262aeef0f2b9c5ca94bdd1111111474e52", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAG2e-fpNnY", "Beige Neutral Illustrated Mental Health Awareness Presentation", "Canva · saúde", "f7f4f0fdfcfb2c22176d675e726c64ffffffcac6c0", "1c160f2a241df2f0eecac2b9cdb598111111524c47", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAGld1fd914", "Blue And Red Illustrative Mental Health Awareness Presentation", "Canva · saúde", "eff2f8fbfbfd0614395a637b113486ffffffbcc1ce", "061439152245eeeff2b9beca799bec111111404b67", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHMyj0YF1k", "Blue Illustrated Halftone Mental Health Project Presentation", "Canva · saúde", "eff2f8fbfbfd161e2d5e646e30466bffffffbfc3cb", "0f141c1d222aeeeff2b9c0ca95abd0111111474b52", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAG1FoRqM38", "Green Beige And Black Playful Health Presentation", "Canva · saúde", "fefbf4fffefc1f1f1e6e6d695c716affffffcdcbc5", "0f1c181d2a26eef2f0b9cac592d3bf11111147524e", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHC4v6xMWc", "Beige Red And Blue Illustrated Health Presentation", "Canva · saúde", "f6f2f1fcfbfb161c2d60626b5d677fffffffc5c3c6", "0f131c1d212aeeeff2b9beca94a6d1111111474a52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHPdjlLJoE", "Pastel Green Cream Aesthetic Minimalist Mental Health Presentation", "Canva · saúde", "fff9f1fffdfb2d211670685e7e6853ffffffd1c9c1", "1c160f2a241df2f0eecac2b9ecb179111111524c47", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHPiiYC2c4", "Blue And Red Illustrated Health Education Presentation", "Canva · saúde", "eff6f8fbfcfd16282d5e6a6e5a7178ffffffbfc9cb", "0f191c1d272aeef1f2b9c7ca92c4d3111111474f52", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHQvF_dV3Y", "Pink Neutral Illustrated Maternal Health Presentation", "Canva · saúde", "fae8e9fef9f92d1c166f5f5c75635bffffffcdbbbb", "1c130f2a211df2efeecabeb9ec9b79111111524a47", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHO31Fx_QI", "Beige Yellow Simple Illustration Mental Health Presentation", "Canva · saúde", "f4f2edfcfbfa2d27166763587f6818ffffffc8c5be", "1c190f2a271df2f1eecac6b9ecd179111111524f47", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHCmLdpAyY", "Teal Green And White Illustrated Health Informative Presentation", "Canva · saúde", "ffffffffffff000000616161437474ffffffc7c7c7", "101c1c1e2a2aeef2f2b9caca98cdcd111111485252", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHDPCexib4", "Purple Brain Modern Mental Health Awareness Presentation", "Canva · saúde", "e8e9fdf9f9fe16172d5c5d70636586ffffffbabbcf", "0f101c1d1e2aeeeef2b9baca8185ec111111474852", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHPOtrVk68", "Cream And White Minimalist Ilustrated Women S Health Presentation", "Canva · saúde", "fcfbf7fefefd36222574686978695cffffffd0cbc9", "1c150f2a231df2f0eecac1b9e6ae7f111111524c47", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHYLJ-O1ig", "Blue And White Modern Minimalist Illustration Sleep Health Presentation", "Canva · saúde", "eff2f8fbfbfd182c4a5a65771a2d4dffffffc0c6d2", "1a2d4d283a58eeeff2b9c0ca93adda1111114f5e76", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAFhH4KhasM", "Pink And Purple Mental Health Minimalist Presentation", "Canva · saúde", "fef4f5fffcfc2d161c76656888606affffffd0c3c5", "1c0f132a1d21f2eeefcab9beec799711111152474a", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHCH-3wslc", "Purple Bacteria Illustrated Public Health Presentation", "Canva · saúde", "f0e7fefbf8ff2a182a695d6f8d528dffffffc4b9cf", "1b101b291e29f2eef2cab9cacd98cd111111514851", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAG0D3pIPMY", "White And Colorful Mental Health Emotions Psychology Presentation", "Canva · saúde", "fffdf2fffefb18162d6a68726b65a0ffffffcccac7", "110f1c1f1d2aeeeef2bbb9ca968dd8111111484752", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHHWrt0zHk", "Red And Pink Modern Digestive Health Presentation", "Canva · saúde", "ffece6fffaf82d1617705d5ca4272dffffffd1bdb8", "1c0f102a1d1ef2eeeecab9bae28388111111524748", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHG_uCskYE", "Pink And Blue Pastel Health Awareness Group Project Presentation", "Canva · saúde", "ecf7f1fafdfb392e256a68624e6f70ffffffc5cbc4", "0f1c1c1d2a2aeef1f2b9caca96cdcf111111475152", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAGNmEsA8zM", "Black And White Monochrome Minimalist Mental Health Awareness Presentation", "Canva · saúde", "f3f3f4fcfcfc1010106666671d1f22ffffffc1c1c2", "1010101e1e1eeeeff2b9c0ca98adcd111111484848", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHDijEShtg", "Pink And Green Illustrated Mental Health Presentation", "Canva · saúde", "fcf7ecfefdfa2d16237667699b587fffffffcec6c0", "1c0f172a1d25f2eef0cab9c3d293b811111152474d", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHQpL4rCUw", "Pink Modern Mental Health Awareness Presentation", "Canva · saúde", "fff5fbfffcfe282a29686567826173ffffffd0c8cd", "1c0f162a1d24f2eef0cab9c3e382b611111152474c", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHRgwl5tMA", "Pink And Blue Playful Female Reproductive Health Presentation", "Canva · saúde", "fef6f3fffcfc0f27435f6a79945c67ffffffc9c8cc", "1c0f122a1d20f2eeefcab9bdec798f111111524749", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHbKM8GRs8", "White And Lavender Minimalist Brain Health Presentation", "Canva · saúde", "ffffffffffff161a2d696b77686b7bffffffcccdd1", "0f111c1d1f2aeeeef2b9bcca97a0ce111111474852", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAG4u1wvkFQ", "Blue Illustrated Health Presentation", "Canva · saúde", "eff6f8fbfcfd16272d5e6a6e49707cffffffbfc8cb", "0f191c1d272aeef1f2b9c6ca8fc6d6111111474f52", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHPL3njpgo", "Pink And White Modern Women S Health Presentation", "Canva · saúde", "fffcf7fffefd2d161f77686bb84372ffffffd1c9c7", "1c0f142a1d22f2eeefcab9c0e481a811111152474b", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAGmIhZf5Mg", "Blue And White Modern Health Care Presentation", "Canva · saúde", "ffffffffffff0000006161613657cbffffffc7c7c7", "0f121c1d202aeeeff2b9bdca8599e0111111474952", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHAPRYij44", "White Blue And Yellow Illustrated Mental Health Presentation", "Canva · saúde", "eff2f8fbfbfd161e2d5e646e2f4670ffffffbfc3cb", "0f141c1d222aeeeff2b9bfca93a9d2111111474b52", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHNWxevMfk", "Blue Pink And Beige Illustrated Mental Health Presentation", "Canva · saúde", "fff7eafffdf918192a6a686d414471ffffffccc6c0", "10111c1e1f2aeeeef2b9baca989bcd111111484852", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAF0bZgpM9o", "Pink Organic Women S Health Presentation", "Canva · saúde", "ffedf1fffafb2d161a705e618d5a65ffffffd1bec2", "1c0f122a1d20f2eeefcab9bdec7991111111524749", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAGhHTtG3GU", "Green And Blue Illustrative Mental Health Presentation", "Canva · saúde", "eff8f6fbfdfc10343c566b6f5b6866ffffffbecdcd", "0f1c1a1d2a28eef2f1b9cac796cfc5111111475250", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHVmyhATqM", "Pink And Blue Modern Health Diabetes Presentation", "Canva · saúde", "fed9eafff4f9000000615259954c38ffffffc6a9b7", "1c120f2a201df2efeecabdb9e8947d111111524947", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHP-h9_JkE", "Green White And Navy Modern Mental Health Presentation", "Canva · saúde", "ffffffffffff0c0837686683536f68ffffffcac9d3", "0f1c191d2a27eef2f1b9cac68fd6c511111147524f", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHFJmCfA-A", "Blue White Illustration Mental Health Presentation", "Canva · saúde", "fafafafefefe161d2d686b755e7095ffffffc8c9cd", "0f131c1d212aeeeff2b9bfca8da6d8111111474a52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHRZPhbYy0", "Green Pink Modern Public Health Initiative Presentation", "Canva · saúde", "eff8f1fbfdfb2c301b64695c327942ffffffc4ccc2", "0f1c121d2a20eef2efb9cabd85e099111111475249", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHSoYBHVMQ", "Pink Cream And Green Minimalist Women S Reproductive Health Presentation", "Canva · saúde", "fffde8fffef92d17167768617c6462ffffffd1caba", "1c100f2a1e1df2eeeecabbb9ec8279111111524847", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAGAArBFt6g", "Blue And White Simple And Professional Hospital Training Presentation", "Canva · saúde", "eff4f8fbfcfd362d276967642c6d9dffffffc6c8ca", "0f171c1d252aeef0f2b9c3ca87b9de111111474d52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHaAG6tVU4", "Blue Modern Professional Hospital Management Presentation", "Canva · saúde", "eff5f8fbfcfd0d2534596871295a76ffffffbdc7cd", "0c27361b3442eef0f2b9c4ca8dbdd8111111445965", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHbOwJrUQA", "White Blue Modern Hospital Profile Presentation", "Canva · saúde", "fefefeffffff0c242e63717762696fffffffc9ced0", "0f161c1d242aeef0f2b9c3ca98b5cd111111474c52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHZbm0d35M", "Blue White And Teal Modern Corporate Hospital Profile Presentation", "Canva · saúde", "f9f9f8fdfdfd0c2b455c6d7b2a6eaaffffffc5ccd1", "0f161c1d242aeef0f2b9c2ca85b6e0111111474c52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAGlEmwD9io", "Teal And White Modern Hospital Promotion Medical Presentation", "Canva · saúde", "fefefeffffff15494458726f277b7effffffcbd6d5", "0f1c1c1d2a2aeef1f2b9caca8ad8db111111475152", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHMvTBr8zI", "Blue And Teal Modern Surgical Presentation", "Canva · saúde", "f6f6f7fcfcfd0000615d5d9a33756cffffffc0c0d6", "0f1c1b1d2a29eef2f1b9cac895d0c9111111475250", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAF90mLHyy0", "Blue Illustrative Innovations In Medicine Presentation", "Canva · saúde", "f8f3f3fdfcfc18253d6268755e6b76ffffffc7c6cb", "0f161c1d242aeef0f2b9c2ca88b5dd111111474c52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAG5OrV0Gl4", "Blue And White Modern The Heart Of Medical Excellence Presentation", "Canva · saúde", "f3f6fefcfcff0303065e5f64293576ffffffbec1c7", "0f111c1d1f2aeeeef2b9bcca8d99d8111111474852", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAGkxjA0EVU", "Blue And White Modern Hospital Services Medical Presentation", "Canva · saúde", "fdfdfefefeff040607636465385ccaffffffc6c7c8", "0f121c1d202aeeeff2b9bdca869cdf111111474952", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHbFezyRxU", "Red Teal And White Modern Hospital Operations Presentation", "Canva · saúde", "e9f3fcf9fcfe162b2d576569587073ffffffbbc7ce", "0f1b1c1d292aeef1f2b9c9ca8bd3da111111475052", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHdlTdJx_g", "Blue And White Corporate Hospital Profile Presentation", "Canva · saúde", "f3f8fcfcfdfe1f2818656b641971b4ffffffc4caca", "0f171c1d252aeef0f2b9c3ca79bbec111111474d52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHdJ9FK6X8", "Teal And White Corporate Hospital Profile Presentation", "Canva · saúde", "eff7f8fbfdfd1c2424616869227886ffffffc1c9c9", "0f1a1c1d282aeef1f2b9c8ca85d3e0111111475052", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAGpbvT0B9o", "Red Pink And Teal Playful Medical Presentation", "Canva · saúde", "f6f8f5fcfdfc16292d606c6d08788dffffffc5cac9", "0f1a1c1d282aeef1f2b9c8ca79daec111111475052", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHPj0sOY7E", "Blue And Gray Modern Illustrative Hospital Services Presentation", "Canva · saúde", "f1f0f7fbfbfd1a182a6765723b365fffffffc2c0ca", "11101c1f1e2aeeeef2bbb9ca9e98cd111111484852", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAGmpA-AVHQ", "Blue And Red Modern Hospital Healthcare Presentation", "Canva · saúde", "f3f4f4fcfcfc111f3c5d65753269b1ffffffc1c5cc", "0f151c1d232aeeeff2b9c1ca88addd111111474c52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHaPn5zh5M", "Blue White Modern Hospital Management Presentation", "Canva · saúde", "fefefeffffff1c1a1a6c6b6b4f749affffffcccccc", "0f161c1d242aeef0f2b9c2ca98b2cd111111474c52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHRSkY-hRw", "Blue And White Illustration Hospital Digital Transformation Presentation", "Canva · saúde", "def7fcf6fdfe162a2d5366695a6d70ffffffb2cace", "0f1a1c1d282aeef1f2b9c8ca79dcec111111475052", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHbcN39BM0", "Teal Blue And White Creative Hospital Quality Improvement Presentation", "Canva · saúde", "e4f5fbf7fcfe004e57416a701e727dffffffb2d0d7", "0f1b1c1d292aeef1f2b9c8ca83d7e2111111475052", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHZYemhPhc", "Blue And White Modern Hospital Overview Presentation", "Canva · saúde", "ffffffffffff0d242b647176234a68ffffffcacfd0", "0f171c1d252aeef0f2b9c3ca8db7d8111111474d52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHZsD8JpFY", "Blue And Tosca Gradient Modern Hospital Profile Presentation", "Canva · saúde", "eff5f8fbfcfd15120d6868661074acffffffbfc3c4", "0f181c1d262aeef0f2b9c4ca79c3ec111111474e52", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHdt4_qRvE", "Blue White And Teal Illustrated Hospital Presentation", "Canva · saúde", "fbfcfdfefefe0000015f6061566fa3ffffffc4c5c6", "0f131c1d212aeeeff2b9bfca92a8d3111111474a52", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAGkoZ7G4nU", "Blue White Modern Hospital Care Medical Presentation", "Canva · saúde", "eff3f8fbfcfd05101d5e6670606b77ffffffbcc1c8", "0f151c1d232aeef0f2b9c1ca90b1d5111111474c52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHKfp_Hgwo", "Blue And Red Simple Illustrative Modern Healthcare Hospital Services Presentation", "Canva · saúde", "eff6f8fbfcfd16262d5e696e5c7078ffffffbfc8cb", "0f191c1d272aeef1f2b9c6ca7fc9e6111111474f52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHTv37xaR8", "Blue And Red Minimalist Modern Hospital Life Medical Practice Presentation", "Canva · saúde", "f5f7fffcfdff2d1a16736869b84b32ffffffc9c6cc", "1c120f2a201df2efeecabcb9e6927f111111524947", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHXJrUpAW4", "White Orange Hospital Presentation", "Canva · saúde", "fbf7f1fefdfb2d1d166f655eb54a1bffffffcec7c1", "1c130f2a211df2efeecabeb9ec9c79111111524a47", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAGkxohe--I", "Blue White And Teal Modern Hospital Care Medical Presentation", "Canva · saúde", "ffffffffffff16244c646b82766e5effffffcccfd8", "1b171029251ef2f0eecac4b9cdbb98111111514d48", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHbs8hwXNo", "Light Blue And Navy Illustrated Hospital Essentials Presentation", "Canva · saúde", "f0f1f7fbfbfd18192a656672414471ffffffc0c1ca", "10111c1e1f2aeeeef2b9baca989bcd111111484852", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHZYIOI5ek", "Navy Blue White And Gray Geometric Minimalist Hospital Profile Presentation", "Canva · saúde", "eff1f3fbfbfc10335356697a5a69a6ffffffbec7d0", "0f121c1d202aeeeff2b9bdca798fec111111474952", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHZGCVA7-4", "Blue White And Light Blue Modern Public Health Awareness Presentation", "Canva · saúde", "fefefeffffff121e21676d6f3b76a2ffffffcacdcd", "0f171c1d252aeef0f2b9c3ca8fb7d6111111474d52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHbW1v4NWI", "Blue And White Minimalist Illustrated Public Community Health Presentation", "Canva · saúde", "f0f6f6fbfcfc16262d5e696d546e78ffffffc0c8ca", "0f191c1d272aeef1f2b9c6ca8fc2d6111111474f52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHY6XlrKwY", "Teal White And Black Modern Public Health Awareness Presentation", "Canva · saúde", "fdfefffeffff061416646d6f177b8affffffc7cbcc", "0f1b1c1d292aeef1f2b9c8ca7cdbe9111111475052", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHevxFKups", "Teal Green And White Illustrated Public Health Presentation", "Canva · saúde", "eff8f7fbfdfd162d2b586867057b70ffffffbfcbca", "0f1c1b1d2a29eef2f1b9cac979ece2111111475250", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHdg0e_QoA", "Orange Yellow And Blue Retro Creative Public Community Health Presentation", "Canva · saúde", "f8f2effdfbfb090b0b646362a5562affffffc3bfbd", "1c140f2a221df2efeecabfb9e8a37d111111524b47", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHSh2ovH-c", "Brown Red And Beige Pastel Simple Medical Illustration Public Health Presentation", "Canva · saúde", "faf8f1fefdfb2b21176e685f846648ffffffccc9c1", "1c160f2a241df2f0eecac2b9cdb298111111524c47", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHZLAQ22ys", "Teal Emerald Green And White Modern Corporate Public Health Awareness Presentation", "Canva · saúde", "fcfcfcfefefe0856504c706d027e75ffffffc6d7d6", "0f1c1b1d2a29eef2f1b9cac979ece4111111475250", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHP-nKc_Zs", "Green Yellow Modern Public Health Program Presentation", "Canva · saúde", "f8f5effdfcfb202b2d61666585662bffffffc8c9c4", "202b2c2d3839f2f0eecac5b9d9bf8c111111545c5c", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHZN5QhWpM", "Blue And White Minimalist Modern Public Health Awareness Presentation", "Canva · saúde", "fdfefefeffff1015166a6e6e2761e1ffffffc9cbcb", "0f131c1d212aeeeff2b9bfca799dec111111474a52", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHdU8ERjO8", "Cream Teal And Orange Illustrated Public Health Presentation", "Canva · saúde", "fffdf2fffefb00000061605c7e7052ffffffc7c5bd", "1c180f2a261df2f0eecac5b9ecc679111111524e47", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHUfKJHBxg", "Blue And White Monochrome Medical Illustrated Public Health Presentation", "Canva · saúde", "edf4fefafcff16212d5e66704a7197ffffffbec6d0", "0f161c1d242aeef0f2b9c2ca8db3d8111111474c52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHWlO7Fiq8", "Green And Beige Playful Public Health Awareness Group Project Presentation", "Canva · saúde", "fefefeffffff16494158726e677158ffffffcbd6d4", "171c0f252a1df0f2eec3cab9bbec791111114d5247", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHMN4HbX4U", "Red And White Corporate Public Health Presentation", "Canva · saúde", "ffffffffffff2d161877696aca3947ffffffd1cccc", "1c0f102a1d1ef2eeeecab9bbea7b86111111524748", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHbEWBk6oA", "Blue White And Beige Minimalist Public Health And Disease Prevention Presentation", "Canva · saúde", "f7f7f7fdfdfd2d25166e69616e6656ffffffcbc9c6", "1c180f2a261df2f0eecac5b9e9c57c111111524e47", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHMN4dX1Hc", "Purple Yellow And White Modern Public Health Presentation", "Canva · saúde", "fefefeffffff262c2a6669697000adffffffced0cf", "180f1c261d2af0eef2c4b9cac379ec1111114e4752", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHcr7b47PA", "Blue And White Illustrated Public Healthcare Presentation", "Canva · saúde", "f0eff8fbfbfd120650665f90160c65ffffffbfbcd3", "12065020155aeeeef2bbb9ca8c80ed111111494078", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHbFU4jKQQ", "Light Blue And Lavender Playful Public Health Presentation", "Canva · saúde", "f3fafefcfeff16272d5f6b705c7279ffffffc2ccd0", "0f191c1d272aeef1f2b9c6ca7ecce7111111474f52", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHZPca2Xmo", "Teal Blue And White Modern Professional Public Health Awareness Presentation", "Canva · saúde", "fafefffeffff083149556c79016e8effffffc5d1d7", "0f191c1d272aeef1f2b9c6ca79d2ec111111474f52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHZE-sAkTA", "Navy Blue And White Modern Public Health Awareness Presentation", "Canva · saúde", "feffffffffff2a25366f6c751375a8ffffffcfcfd3", "0f181c1d262aeef0f2b9c4ca79c4ec111111474e52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHZJ7jdU1U", "Blue And White Modern Professional Public Health Awareness Presentation", "Canva · saúde", "f9fafdfdfefe023857526e80036b96ffffffc3cfd8", "0f181c1d262aeef0f2b9c5ca79caec111111474e52", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHZIFpyssM", "Teal Aqua And White Modern Professional Public Health Awareness Presentation", "Canva · saúde", "fefffeffffff0646505070752a7a85ffffffc7d6d8", "0f1b1c1d292aeef1f2b9c8ca8bd1da111111475052", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHa0qj_uEU", "Green Y2K Modern Public Community Health Presentation", "Canva · saúde", "f2f8effbfdfb2f342e676b652e800bffffffc7cdc5", "131c0f212a1deff2eebecab99cec791111114a5247", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHdY8wpmzw", "Teal White And Yellow Modern Public Health Presentation", "Canva · saúde", "f8f5effdfcfb0f3d3d536967876520ffffffc5cdc8", "0f3d3d1d4949f2f0eecac5b9ecc679111111486a69", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHT4G4uAmY", "Red Black And Orange Modern Community Health Presentation", "Canva · saúde", "f8efeffdfbfb09080a646061c72727ffffffc3bcbd", "1c0f0f2a1d1df2eeeecab9b9e67f7f111111524747", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAGzz319QcI", "Pink And Lilac Illustrated Floral Psychology Project Presentation", "Canva · saúde", "f8f7f4fdfdfc2b2b296767648d5c60ffffffcbcac7", "1c0f102a1d1ef2eeeecab9bbe67f88111111524748", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHVjWPlgpo", "Cream And Green Minimalist Psychology Presentation", "Canva · saúde", "faf2e7fefbf8262919656358626941ffffffcbc6ba", "191b1127291ff1f2eec7cab9c4cd981111114f5148", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHQACQbaIE", "Red And Beige Minimalist Psychology Presentation", "Canva · saúde", "fbf6f0fefcfb2d1716756764786866ffffffcec5c0", "1c100f2a1e1df2eeeecabab9dc8e89111111524847", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHVQ92KUEA", "Beige Brown And Green Modern Psychology Project Presentation", "Canva · saúde", "faf3edfefcfa311d1c706360576e6cffffffcec4bf", "101c1b1e2a29eef2f1b9cac998cdc8111111485250", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHU31a8tgA", "White Yellow And Black Modern Psychology Project Presentation", "Canva · saúde", "fffcf9fffefd00000061605f866d19ffffffc7c5c2", "1c190f2a271df2f1eecac6b9ecd179111111524f47", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHdEaHhESI", "Dark Blue Illustrative Psychology And Mental Health Project Presentation", "Canva · saúde", "eff0f8fbfbfd1d224562657b252a50ffffffc1c3d1", "0f111c1d1f2aeeeef2b9bbca969dcf111111474852", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHZZc3FxGg", "Pink Purple And Green Illustrated Mental Health Presentation", "Canva · saúde", "ede3e3faf7f70001025a5757675f5fffffffb9b1b2", "1b1111291f1ff2eeeecab9b9cd9898111111514848", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHU4xJi02g", "Black Grey And Yellow Illustrated Psychology Presentation", "Canva · saúde", "f5f5f5fcfcfc0000005d5d5d896a1affffffbfbfbf", "1c190f2a271df2f1eecac6b9eccc79111111524f47", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHXyM6yulw", "Green And Beige Modern Psychology Project Presentation", "Canva · saúde", "eff8f6fbfdfc162d2758686410725bffffffbfcbc8", "0f1c191d2a27eef2f1b9cac679ecd111111147524f", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAG0_68RjEs", "Beige Playful Illustrated Emotional Intelligence Presentation", "Canva · saúde", "f8f8f4fdfdfc3232316a6a69a1543fffffffccccc9", "1c120f2a201df2efeecabdb9ec9179111111524947", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHOMYMMloM", "Pink And Navy Minimalist Psychology Presentation", "Canva · saúde", "feededfffafa081a4460657d313c5dffffffc8bfc8", "0f121c1d202aeeeff2b9beca98a5cd111111474952", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHZMCJPA8o", "Red Brown And Beige Modern Psychology Project Presentation", "Canva · saúde", "f7f8effdfdfb3d050684615f686c56ffffffcec3bc", "3e06074a1516f1f2eec7cab9d1e0851111116b4141", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHViowYQEM", "Green And Pink Modern Psychology Project Presentation", "Canva · saúde", "eff8f1fbfdfb162d1b58685c235e30ffffffbfcbc2", "0f1c121d2a20eef2efb9cabd90d59f111111475249", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHIOOW50I8", "White Black And Green Modern Psychology Project Presentation", "Canva · saúde", "fefefeffffff0e191d6970722a626cffffffc9cccc", "0f1a1c1d282aeef1f2b9c8ca91cad4111111475052", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAG1FIy1AMA", "Green Illustrated Psychology Presentation", "Canva · saúde", "f7f9f8fdfdfd113239586b6e527640ffffffc4cdce", "141c0f222a1deff2eebfcab9aace971111114b5247", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHY1hGKtG0", "Peach Black And Cream Minimalist Illustrated Psychology Presentation", "Canva · saúde", "f8efe8fdfbf92d1d166e625c7f6355ffffffcbc1ba", "1c140f2a221df2efeecabfb9e0a385111111524b47", 9, 0, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHGJZbLxgA", "Blue Illustrated Mental Clutter Presentation", "Canva · saúde", "f0f1f7fbfbfd16192c646673323963ffffffc0c1ca", "0f111c1d1f2aeeeef2b9bcca989fcd111111474852", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHbpf-9F4E", "Purple And Lavender Minimalist Mental Wellness Presentation", "Canva · saúde", "fef4fffffcff22182b7067766f6577ffffffcec4d0", "160f1c241d2af0eef2c2b9cab498cd1111114c4752", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHGbxzUogA", "Black And White Minimalist Identity Crisis Mental Health Presentation", "Canva · saúde", "f3f3f4fcfcfc1414146464641d1f22ffffffc2c2c3", "141413222221eeeff2b9c0ca98adcd1111114a4b4b", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHUtM6U2Y0", "Blue And Teal Dark Modern Psychology Of Fear Presentation", "Canva · saúde", "eff5f8fbfcfd031e33586a7820455cffffffbbc6cd", "042138132e44eef0f2b9c4ca8dbbd81111113f5566", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHNwV_5L8A", "Black And White Modern Human Psychology Presentation", "Canva · saúde", "f3f3f4fcfcfc0c0c0c6464641d1f22ffffffc0c0c1", "0d0d0d1c1c1ceeeff2b9c0ca98adcd111111454646", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAFuhdqDaN8", "Lilac Illustrated Social Psychology Presentation", "Canva · saúde", "efeef5fbfafc2d1c166b6160a84927ffffffc4c0c4", "1c130f2a211df2efeecabeb9e39c82111111524a47", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAGpS5zDw_0", "Pink And Blue Illustrated Ptsd Presentation", "Canva · saúde", "f8eff1fdfbfb091c475a617a875e68ffffffc3c1cc", "091c47182a52f2eeefcab9bdd78e9f111111435071", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHKLy-P3U4", "Beige And Green Modern Psychology Project Presentation", "Canva · saúde", "f1efecfbfbfa1e1e1c636260607230ffffffc3c1be", "191c0f272a1df1f2eec6cab9c0d2931111114f5247", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAGz-smHnAg", "Purple Illustrated Psychology Growth Presentation", "Canva · saúde", "f1eff8fbfbfd1a162d6763746e6888ffffffc2bfcb", "120f1c201d2aefeef2bcb9ca9c8ed7111111494752", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHXOAvWxyc", "Blue Yellow And White Modern Psychology Project Presentation", "Canva · saúde", "eff0f8fbfbfd16182d636574272e64ffffffbfc0cb", "0f111c1d1f2aeeeef2b9bbca9199d4111111474852", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHVRMpBJhY", "Pastel Purple Pink And Peach Modern Playful Psychology Presentation", "Canva · saúde", "f5e3fdfcf7fe1f162d655a70705f85ffffffc6b6cf", "150f1c231d2aefeef2c1b9caad8dd81111114c4752", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAGXrZsnXMU", "Olive Green And Beige Simple Research Presentation", "Canva · saúde", "fff3e5fffcf81b0e0972655d1c7c52ffffffcdc1b5", "0f1c161d2a24eef2f0b9cac382e3b811111147524c", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHZ8C_cFl0", "Cream Brown And Black Modern Psychology Project Presentation", "Canva · saúde", "fdf1e1fefbf73b2217716055706a62ffffffd2c3b5", "1c160f2a241df2f0eecac3b9cdb598111111524c47", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAFrzhMGwAk", "Pink Purple Cute Illustration Psychology Topic Presentation", "Canva · saúde", "f8f5f0fdfcfb2b2d166767596a6c45ffffffcbc9c0", "1b1c0f292a1df1f2eec9cab9e5eb7a111111505247", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAGml1MIiC8", "Blue And Beige Illustrative Anxiety Disorder Presentation", "Canva · saúde", "fbf7ebfefdf90c0a0967645f576981ffffffc6c3b9", "0f151c1d232aeeeff2b9c1ca81ace4111111474c52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHJCrzFrMs", "White Blue And Black Modern Psychology Project Presentation", "Canva · saúde", "ebeff8f9fbfd1d1e1e6062661f63c6ffffffbec1c8", "0f141c1d222aeeeff2b9c0ca7ba8ea111111474b52", 9, 0, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAHHjuTGjhc", "Pink And Gray Illustrated Psychology Education Presentation", "Canva · saúde", "fdfdfdfefefe2d161d76686c875d6affffffcfcacc", "1c0f132a1d21f2eeefcab9bfec799d11111152474a", 2, 1, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHJCjtZ7dY", "White Gray And Blue Modern Psychology Project Presentation", "Canva · saúde", "fcfcfcfefefe161f2d686d761f63c6ffffffc9cbce", "0f141c1d222aeeeff2b9c0ca7ba8ea111111474b52", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHLduhe0HY", "White And Blue Modern Psychology Presentation", "Canva · saúde", "eaedf0f9fafb000000595a5b5f666cffffffb7b9bb", "0f161c1d242aeef0f2b9c2ca98b4cd111111474c52", 2, 1, 70, 16, 1, 0, 0, 0, 0],
    ["canva-EAG4r0QZohY", "Green Illustrated Psychology And Self Improvement Presentation", "Canva · saúde", "f1f6f1fbfcfb1a2919616b6041673fffffffc2c9c1", "111b101f291eeef2eebacab99acd98111111485148", 9, 0, 70, 18, 1, 0, 0, 0, 0],
    ["canva-EAHGW5zPhcs", "Red Gray Bold Emotional Control Presentation", "Canva · saúde", "ebebebf9f9f92323235e5e5e9a1513ffffffbfbfbf", "1c0f0f2a1d1df2eeeecab9b9ec7b79111111524747", 4, 1, 70, 14, 5, 0, 0, 0, 0],
    ["canva-EAHTkB8n4gY", "Black White And Purple Modern Psychology Project Presentation", "Canva · saúde", "f5eff8fcfbfd0000005d5b5e924cb0ffffffbfbac1", "010101101010f0eef2c5b9cac979ec1111113d3c3d", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHIwnHC_uA", "Pink And Blue Illustrated Mental Health Presentation", "Canva · saúde", "faedebfefaf90c1c485c607971627cffffffc6bfc7", "170f1c251d2af0eef2c3b9cab791d41111114d4752", 4, 1, 70, 18, 5, 0, 0, 0, 0],
    ["canva-EAHc0C2yf4Q", "Purple Yellow Modern Psychology Project Presentation", "Canva · saúde", "f4eff8fcfbfd37144f725d81391753ffffffcabfd3", "39175345255df0eef2c3b9cabf93e1111111674d7b", 2, 1, 70, 14, 1, 0, 0, 0, 0],
    ["canva-EAHcFyWV1Ik", "Pink And Black Bold Typographic Psychology Presentation", "Canva · saúde", "f8eff0fdfbfb0d0d0d6663637e6062ffffffc4bdbe", "0d0d0d1c1c1cf2eeeecab9baec7981111111464545", 4, 1, 70, 16, 5, 0, 0, 0, 0],
    ["canva-EAHHdosHk1E", "Blue Gray Illustration Fear Of Judgment Presentation", "Canva · saúde", "f3f3f3fcfcfc0c15355f6477234497ffffffc0c2c9", "0f131c1d212aeeeff2b9beca839ee2111111474a52", 4, 1, 70, 18, 5, 0, 0, 0, 0],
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
  const CICLO_GALERIA = "canva-piloto-medico-604-v2";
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
