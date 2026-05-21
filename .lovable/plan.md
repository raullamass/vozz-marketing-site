# Landing Page VOZZ

Construir uma landing page cinematográfica de página única para a VOZZ, seguindo a referência visual enviada (preto absoluto + vermelho estratégico + foto do fundador com linha de frequência cardíaca/financeira).

## Estrutura (8 seções)

1. **Hero** — Headline gigante à esquerda, foto do fundador à direita com onda vermelha de frequência sobreposta. CTA primário + 4 métricas de prova (+127% faturamento, +312% leads, R$ 4.8M+ gerenciados, 27 marcas).
2. **01 — O Manifesto** — Título de 3 linhas com palavras-chave em vermelho + dois blocos de parágrafo.
3. **02 — O Problema do Mercado** — Grid de 3 cards escuros com ícones em linha vermelha (Síndrome do Panfleto, Generais vs. Gandulas, Mito do Conteudismo).
4. **03 — O Que a VOZZ Faz** — Título + texto centralizado + 2 blocos laterais (Arquitetura de Posicionamento / Engenharia de Performance) com símbolo "+" entre eles.
5. **04/05 — Cases** — 2 cases lado a lado (Harmonização Orofacial / Proteção Veicular) com imagem cinematográfica + Cliente/Erro/Estratégia/Resultado.
6. **06 — O Método** — 4 etapas horizontais com numeração (01–04) e setas vermelhas (Escavação Visceral, Repaginação de Valor, Ataque de Tráfego, Escala e Dominação).
7. **07 — O Estrategista** — Foto do fundador (variação cinematográfica) + carta assinada por Raul Lamas.
8. **08 — CTA Final** — Filtro/escassez + botão gigante "Aplicar Para Uma Sessão Estratégica".

Header fixo com logo VOZZ + nav (Serviços, Cases, Sobre, Método, Insights) + CTA secundário. Footer minimalista.

## Identidade visual

- **Paleta** (tokens em `src/styles.css`, oklch):
  - background `#050505`, surfaces `#0A0A0A` / `#141414` / `#1B1B1B`
  - foreground `#F2F2F2`
  - primary (vermelho VOZZ) `#E11D2E`, primary-hover `#C1121F`
  - muted-foreground cinza frio
- **Tipografia**: Space Grotesk (headings, agressiva e geométrica) + Inter (body). Headlines em UPPERCASE, tracking apertado, line-height curto, quebras de linha manuais para ritmo.
- **Componentes**: cards escuros com borda fina `#1B1B1B`, números de seção em vermelho ("01 | O MANIFESTO"), ícones lineares finos em vermelho, muito espaço negativo.
- **Onda de frequência**: SVG animado (heartbeat/financial line) em vermelho sobre a foto do fundador no Hero — assinatura da marca.

## Imagens (geradas/editadas)

- `hero-founder.jpg` — edição da foto anexada do fundador, mantendo rosto/características, recolocando-o em ambiente executivo escuro (poltrona de couro, madeira escura, iluminação low-key lateral quente). Aspecto retrato.
- `founder-strategist.jpg` — segunda variação editada para a Seção 07 (mesa de negócios, postura de estrategista).
- `case-orofacial.jpg` — retrato cinematográfico preto e branco com tom dramático.
- `case-veicular.jpg` — farol de carro de luxo na escuridão, vermelho sutil.

## Arquitetura técnica

- Rota única: substituir `src/routes/index.tsx` (página inteira).
- Componentes em `src/components/vozz/`: `Header`, `Hero`, `FrequencyLine`, `SectionLabel`, `Manifesto`, `Problem`, `Solution`, `Cases`, `Method`, `Founder`, `FinalCTA`, `Footer`.
- Tokens semânticos em `src/styles.css` (oklch) — sem cores hardcoded nos componentes.
- `head()` no route com title/description/og em português para SEO.
- Idioma: `<html lang="pt-BR">` no `__root.tsx`.

## Fora de escopo (perguntar depois se quiser)

- Backend / formulário funcional do CTA (por ora, botão âncora/link).
- Múltiplas rotas (página é narrativa única, faz sentido em rota só — não cabe split em /sobre, /cases etc. dado o briefing).
