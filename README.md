# Gaivota Academia — Prévia Conceitual de Redesenho (Jardim Bonfiglioli, SP)

> **Demonstração independente (não oficial).**  
> Esta página single-page foi preparada exclusivamente como proposta comercial de modernização visual, organização, navegação, acessibilidade e desempenho para a **Gaivota Academia**, preservando o acesso ao site oficial em [www.gaivotaacademia.com.br](https://www.gaivotaacademia.com.br/).

## Problemas encontrados na conferência do site atual e soluções aplicadas

- **Abertura limpa (sem banners sobrepostos):** substitui o carrossel com banners sobrepostos no desktop por um hero editorial responsivo com fotos reais da academia e números verificados da estrutura (`+34 anos`, `+1.300 m²`, `2 piscinas aquecidas`, `+500 aulas mensais`).
- **Menu funcional no celular:** implementa gaveta mobile acessível por toque e teclado (`aria-expanded`, fechamento por `Esc`, clique no fundo e fechamento automático ao navegar para a seção).
- **Remoção do bloco de teste quebrado:** elimina o bloco `ttt` com imagem quebrada da home e usa somente fotos reais válidas da academia otimizadas em `WebP`.
- **Contato funcional sem erro:** substitui a página `contato.php` (que retornava `File not found.`) por uma seção direta de contato com telefones clicáveis (`(11) 3726-8565` e `(11) 3726-7100`), e-mails verificados (`contato@`, `planos@`, `curriculo@`) e links diretos de WhatsApp (`wa.me/5511959569046`) sem dependência de scripts de anúncios.
- **Planos em cartões comparáveis:** apresenta `Clube+ Solo`, `Clube+` e `Kids` lado a lado com checklist comparativo e chamada clara para consultar condições pelo WhatsApp — sem inventar preços, promoções, matrículas ou pagamentos online.
- **Horários filtráveis sem rolagem horizontal:** organiza a grade real de Ginástica e Hidroginástica publicada no site atual com filtros por modalidade, dia da semana e período (manhã, tarde e noite), mantendo o aviso de que os horários estão sujeitos a alteração sem aviso prévio.
- **Privacidade e indexação controlada:** configurada com `noindex, nofollow` (`<meta>`, `robots.txt` e `X-Robots-Tag` no `netlify.toml`) e identificação clara de demonstração independente.

## Estrutura do projeto

```text
gaivota-academia/
├── index.html          # Página única da prévia conceitual
├── 404.html            # Página de fallback
├── netlify.toml        # Configuração de publicação, cabeçalhos, cache e noindex no Netlify
├── robots.txt          # Bloqueio de indexação enquanto for prévia
├── .gitignore
├── README.md
└── assets/
    ├── css/styles.css
    ├── js/main.js
    └── images/         # Fotos reais da Gaivota Academia em WebP + logotipo e favicon
```

## Como testar localmente

```bash
python3 -m http.server 8080
```

Abra `http://localhost:8080` no navegador.

## Publicação no Netlify

1. Conecte o repositório `m4ik-crtl/gaivota-academia` no painel do Netlify (ou arraste a pasta no **Netlify Drop**).
2. O arquivo `netlify.toml` já define `publish = "."`, cabeçalhos de segurança, cache de ativos e `X-Robots-Tag: noindex, nofollow`.
3. Caso a proposta seja aprovada como site oficial, remova os avisos de demonstração independente, altere `robots.txt` para `Allow: /` e remova `noindex, nofollow` de `index.html`, `404.html` e `netlify.toml`.
