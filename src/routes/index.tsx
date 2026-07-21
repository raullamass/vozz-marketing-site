import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Crosshair, Brain, Target, Compass, RefreshCw, Zap, TrendingUp } from "lucide-react";
import founderStrategist from "@/assets/founder-strategist.jpg";
import caseOrofacial from "@/assets/case-orofacial.jpg";
import caseVeicular from "@/assets/case-veicular.jpg";
import vozzLogo from "@/assets/vozz-logo-new.png";

const WHATSAPP_URL =
  "https://api.whatsapp.com/send/?phone=5531975657468&text=Ol%C3%A1%2C+quero+assumir+o+controle+do+meu+mercado+e+entender+como+a+VOZZ+pode+escalar+minha+empresa.&type=phone_number&app_absent=0";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "VOZZ — Inteligência de Mercado, Branding & Performance" },
      { name: "description", content: "Sua empresa não precisa de mais posts. Precisa de mais mercado. Construímos monopólios mentais com branding e tráfego pago de altíssima precisão." },
      { property: "og:title", content: "VOZZ — Sua empresa precisa de mais mercado." },
      { property: "og:description", content: "Inteligência estratégica que transforma marcas em líderes de mercado." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              name: "VOZZ",
              description: "Inteligência de Mercado, Branding e Performance. A VOZZ transforma marcas em líderes de mercado através de estratégia de branding, narrativa e tráfego pago de altíssima precisão.",
              url: "https://vozz-marketing-site.lovable.app",
              founder: { "@type": "Person", name: "Raul Lamas" },
              sameAs: [],
            },
            {
              "@type": "WebSite",
              name: "VOZZ",
              url: "https://vozz-marketing-site.lovable.app",
            },
            {
              "@type": "ProfessionalService",
              name: "VOZZ",
              description: "Branding estratégico, tráfego pago e inteligência de mercado para empresas que querem dominar seu segmento.",
              url: "https://vozz-marketing-site.lovable.app",
              telephone: "+55 31 97565-7468",
              areaServed: "BR",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Belo Horizonte",
                addressRegion: "MG",
                addressCountry: "BR",
              },
            },
          ],
        }),
      },
    ],
  }),
});

/* ---------- Building blocks ---------- */

function SectionLabel({ num, label }: { num: string; label: string }) {
  return (
    <div className="flex items-center gap-4 text-xs font-medium tracking-[0.3em] uppercase">
      <span className="text-muted-foreground">{num}</span>
      <span className="h-px w-8 bg-primary" />
      <span className="text-primary">{label}</span>
    </div>
  );
}

function FrequencyLine() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none opacity-90"
      viewBox="0 0 800 600"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="freqFade" x1="0" x2="1">
          <stop offset="0%" stopColor="oklch(0.58 0.23 25)" stopOpacity="0" />
          <stop offset="20%" stopColor="oklch(0.58 0.23 25)" stopOpacity="1" />
          <stop offset="80%" stopColor="oklch(0.58 0.23 25)" stopOpacity="1" />
          <stop offset="100%" stopColor="oklch(0.58 0.23 25)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 320 L180 320 L210 320 L225 220 L245 420 L265 280 L285 340 L310 320 L420 320 L440 180 L455 460 L470 240 L490 360 L510 320 L800 320"
        fill="none"
        stroke="url(#freqFade)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ filter: "drop-shadow(0 0 8px oklch(0.58 0.23 25 / 0.7))", animation: "pulse-line 2.4s ease-in-out infinite" }}
      />
    </svg>
  );
}

/* ---------- Header ---------- */

function Header() {
  const nav = [
    { label: "Sobre", href: "#manifesto" },
    { label: "Mercado", href: "#mercado" },
    { label: "Serviços", href: "#servicos" },
    { label: "Cases", href: "#cases" },
    { label: "Método", href: "#metodo" },
    { label: "Estratégia", href: "#estrategia" },
  ];
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/60">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 h-24 flex items-center justify-between">
        <a href="#top" aria-label="VOZZ" className="flex items-center">
          <img src={vozzLogo} alt="Logotipo VOZZ Marketing" className="h-6 md:h-8 w-auto object-scale-down" />
        </a>
        <nav className="hidden md:flex items-center gap-8 lg:gap-10 text-xs uppercase tracking-[0.25em] text-muted-foreground">
          {nav.map((n) => (
            <a key={n.label} href={n.href} className="hover:text-foreground transition-colors">
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] border border-primary text-foreground px-5 py-3 hover:bg-primary transition-colors"
        >
          Assumir o controle <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </header>
  );
}

/* ---------- Hero ---------- */

function Hero() {
  return (
    <section id="top" data-hide-cta className="relative pt-28 pb-16 lg:pt-36 lg:pb-20 overflow-hidden">
      {/* Subtle frequency / signal background */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(60% 50% at 75% 40%, oklch(0.58 0.23 25 / 0.18), transparent 70%), radial-gradient(40% 40% at 15% 70%, oklch(0.58 0.23 25 / 0.10), transparent 70%)",
          }}
        />
        <svg
          className="absolute right-0 top-1/2 -translate-y-1/2 h-[120%] w-[70%] opacity-[0.18]"
          viewBox="0 0 800 600"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="heroSig" x1="0" x2="1">
              <stop offset="0%" stopColor="oklch(0.58 0.23 25)" stopOpacity="0" />
              <stop offset="50%" stopColor="oklch(0.58 0.23 25)" stopOpacity="1" />
              <stop offset="100%" stopColor="oklch(0.58 0.23 25)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0, 40, 80, 120, 160, 200, 240].map((y, i) => (
            <path
              key={y}
              d={`M0 ${300 + y - 120} Q200 ${260 + y - 120} 400 ${300 + y - 120} T800 ${300 + y - 120}`}
              stroke="url(#heroSig)"
              strokeWidth="1"
              fill="none"
              style={{ animation: `vozz-wave ${6 + i * 0.4}s ease-in-out infinite`, opacity: 0.6 - i * 0.06 }}
            />
          ))}
        </svg>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
      </div>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative">
        <div className="relative z-10 max-w-4xl">
          <h1 className="vozz-fade-in font-display font-bold uppercase leading-[0.95] tracking-tight text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
            Sua empresa<br />
            não precisa de<br />
            mais posts.<br />
            <span className="text-primary">Precisa de<br />mais mercado.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base text-muted-foreground leading-relaxed">
            O mercado só escuta quem sabe ocupar espaço. Unimos <span className="text-foreground">Posicionamento</span> e a{" "}
            <span className="text-foreground">Performance</span> do <span className="text-foreground">Tráfego Pago</span>{" "}
            para transformar a sua marca na única VOZZ dentro da mente do seu cliente e{" "}
            <span className="text-foreground underline underline-offset-4 decoration-primary">escalar o seu faturamento com previsibilidade</span>, sem depender de "viralizar".
          </p>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex items-center justify-between gap-6 bg-primary hover:bg-primary-hover transition-colors px-8 py-5 text-sm uppercase tracking-[0.2em] font-semibold text-primary-foreground min-w-[360px]"
            style={{ boxShadow: "var(--shadow-red)" }}
          >
            Assumir o Controle do Mercado
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-6 max-w-2xl">
            {[
              { v: "+127%", l: "Aumento médio\nem faturamento" },
              { v: "+312%", l: "Geração média\nde leads" },
              { v: "R$ 4.8M+", l: "Gerenciados\nem mídia" },
              { v: "27", l: "Marcas\nescaladas" },
            ].map((s) => (
              <div key={s.v}>
                <div className="font-display text-2xl lg:text-3xl font-semibold">{s.v}</div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.15em] text-muted-foreground whitespace-pre-line">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Section 01: Manifesto ---------- */

function Manifesto() {
  return (
    <section id="manifesto" className="border-t border-border/60 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <SectionLabel num="01" label="O Manifesto" />
        <div className="mt-8 grid lg:grid-cols-12 gap-12">
          <h2 className="lg:col-span-6 font-display font-bold uppercase text-4xl lg:text-5xl xl:text-6xl leading-[1.02]">
            O marketing virou um circo. Nós somos <span className="text-primary">os adultos na sala.</span>
          </h2>
          <div className="lg:col-span-3 text-muted-foreground leading-relaxed space-y-5">
            <p>
              A internet abaixou a barreira de entrada. Hoje, qualquer pessoa com um celular se intitula "especialista". O resultado? O mercado está inundado de agências infantis entregando métricas de vaidade, dancinhas e posts genéricos que não pagam a sua folha de pagamento.
            </p>
            <p>
              Nós temos aversão a isso. Acreditamos que o marketing só tem uma função: Gerar Lucro Previsível e Poder de Mercado.
            </p>
          </div>
          <div className="lg:col-span-3 text-muted-foreground leading-relaxed space-y-5">
            <p>
              Se você quer "bombar na internet" com conteúdo vazio, nós não somos para você.
            </p>
            <p className="text-foreground">
              Mas se você quer assumir o controle da sua narrativa, esmagar a concorrência e cobrar mais caro sem que o cliente peça desconto...
            </p>
            <p className="text-primary font-medium">Bem-vindo à VOZZ.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Section 02: Problem ---------- */

function Problem() {
  const cards = [
    {
      icon: Crosshair,
      n: "1.",
      title: "A Síndrome do Panfleto Digital",
      text: "Sua marca se comunica igual a todos os seus concorrentes. O seu cliente não vê diferença entre você e o cara da esquina. Quando não há diferenciação de valor, a única métrica de escolha do cliente é o preço mais barato.",
      tagline: "Empresas sem posicionamento viram commodities.",
    },
    {
      icon: Target,
      n: "2.",
      title: "Generais vs. Gandulas",
      text: "Você está entregando o orçamento de guerra da sua empresa (Tráfego Pago) na mão de \"apertadores de botão\" sem visão de negócios. Tática sem estratégia é apenas o barulho antes da derrota.",
      tagline: "Quando o mercado não percebe valor, ele compara preço.",
    },
    {
      icon: Brain,
      n: "3.",
      title: 'O Mito do "Conteudismo"',
      text: "Você posta \"5 dicas\" que ninguém liga, para pessoas que não compram. O foco está no ego de ter curtidas, não na engenharia psicológica de fazer o cartão de crédito sair da carteira.",
      tagline: "Atenção sem intenção de compra é apenas entretenimento.",
    },
  ];
  return (
    <section id="mercado" className="bg-surface border-t border-border/60 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <SectionLabel num="02" label="O Problema do Mercado" />
        <h2 className="mt-8 font-display font-bold uppercase text-3xl lg:text-5xl leading-[1.05] max-w-4xl">
          Por que seu marketing atual é um <span className="text-primary">centro de custos?</span>
        </h2>
        <div className="mt-12 grid md:grid-cols-3 gap-px bg-border">
          {cards.map((c) => (
            <div key={c.n} className="vozz-hover-lift bg-surface-2 p-8 lg:p-10 flex flex-col gap-6 border border-transparent">
              <c.icon className="h-7 w-7 text-primary stroke-[1.25]" />
              <h3 className="font-display font-semibold uppercase text-lg lg:text-xl leading-tight">
                <span className="text-primary mr-2">{c.n}</span>{c.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{c.text}</p>
              <p className="text-sm text-primary font-medium leading-relaxed mt-auto">{c.tagline}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Section 03: Solution ---------- */

function Solution() {
  return (
    <section id="servicos" className="border-t border-border/60 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <SectionLabel num="03" label="O que a VOZZ faz" />
        <div className="mt-8 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold uppercase text-4xl lg:text-5xl xl:text-6xl leading-[1.02]">
              Não vendemos serviços. Construímos <span className="text-primary">monopólios mentais.</span>
            </h2>
            <div className="mt-8 space-y-4 text-muted-foreground leading-relaxed">
              <p>Tráfego sem Marca é ruído.<br />Marca sem Tráfego é invisível.</p>
              <p>A VOZZ atua na intersecção exata entre a Percepção de Valor e a Força Bruta de Vendas.</p>
            </div>
          </div>

          <div className="lg:col-span-7 grid md:grid-cols-[1fr_auto_1fr] items-stretch gap-px bg-border relative">
            <div className="vozz-hover-lift bg-surface-2 p-8 lg:p-10 space-y-5 border border-transparent">
              <Compass className="h-7 w-7 text-primary stroke-[1.25]" />
              <h3 className="font-display uppercase text-base font-semibold tracking-wide">
                Arquitetura de Posicionamento <span className="text-muted-foreground">(O "Porquê")</span>
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Escavamos a verdade visceral do seu negócio. Reescrevemos a sua Copy, elevamos o seu Design e construímos uma narrativa que ativa os gatilhos emocionais certos.
              </p>
              <p className="text-sm text-foreground/90 leading-relaxed">
                O objetivo? Fazer o seu cliente querer pertencer à sua marca, anulando a objeção de preço.
              </p>
              <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground pt-2 border-t border-border/60">
                Branding Estratégico • Copywriting • Percepção de Valor
              </p>
            </div>
            <div className="hidden md:flex items-center justify-center bg-surface-2 px-4">
              <span className="text-primary text-3xl font-display font-light">+</span>
            </div>
            <div className="vozz-hover-lift bg-surface-2 p-8 lg:p-10 space-y-5 border border-transparent">
              <Zap className="h-7 w-7 text-primary stroke-[1.25]" />
              <h3 className="font-display uppercase text-base font-semibold tracking-wide">
                Engenharia de Performance <span className="text-muted-foreground">(O "Como")</span>
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Com a marca blindada, escalamos empresas através de Tráfego Pago, Google Ads, Meta Ads e inteligência de performance. Sem achismos. Baseado em dados, aversão à perda e ganância.
              </p>
              <p className="text-sm text-foreground/90 leading-relaxed">
                Escalamos a sua mensagem para dominar a sua região e sugar a demanda do seu concorrente.
              </p>
              <p className="text-sm text-primary font-medium leading-relaxed">
                Quem domina atenção controla a demanda.
              </p>
              <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground pt-2 border-t border-border/60">
                Google Ads • Meta Ads • Tráfego Pago • Escala
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Section 04/05: Cases ---------- */

function CaseCard({
  num,
  title,
  image,
  alt,
  cliente,
  erro,
  estrategia,
  resultado,
}: {
  num: string;
  title: string;
  image: string;
  alt: string;
  cliente: string;
  erro: string;
  estrategia: string;
  resultado: string;
}) {
  return (
    <article className="bg-surface-2 border border-border">
      <div className="aspect-[4/3] overflow-hidden bg-background">
        <img src={image} alt={alt} loading="lazy" className="w-full h-full object-cover" />
      </div>
      <div className="p-8 lg:p-10 space-y-5">
        <div className="text-xs uppercase tracking-[0.3em] text-primary">{num}</div>
        <h3 className="font-display font-bold uppercase text-2xl lg:text-3xl leading-tight">{title}</h3>
        <div className="space-y-3 text-sm leading-relaxed">
          <p className="text-muted-foreground"><span className="text-primary font-medium">O Cliente:</span> {cliente}</p>
          <p className="text-muted-foreground"><span className="text-primary font-medium">O Erro (Antes):</span> {erro}</p>
          <p className="text-muted-foreground"><span className="text-primary font-medium">A Estratégia VOZZ:</span> {estrategia}</p>
          <p className="text-muted-foreground"><span className="text-primary font-medium">O Resultado:</span> {resultado}</p>
        </div>
      </div>
    </article>
  );
}

function Cases() {
  return (
    <section id="cases" className="bg-surface border-t border-border/60 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <SectionLabel num="04" label="Resultados e Cases" />
        <h2 className="mt-8 font-display font-bold uppercase text-3xl lg:text-5xl leading-[1.05] max-w-4xl">
          Estudos de caso:<br />O poder do <span className="text-primary">controle narrativo.</span>
        </h2>
        <div className="mt-12 grid lg:grid-cols-2 gap-8">
          <CaseCard
            num="Case 1"
            title="A Mudança de Polaridade"
            image={caseOrofacial}
            alt="Estudo de caso — Clínica de Harmonização Orofacial"
            cliente="Clínica de Harmonização Orofacial."
            erro={'Fazia posts genéricos de "5 motivos para aplicar botox". Atraía curiosos em busca de preço baixo.'}
            estrategia={'Mudamos o foco do "produto" para a "dor visceral". Paramos de vender Botox e começamos a vender o combate ao medo de envelhecer.'}
            resultado="Autoridade imediata. Clientes chegando já conscientizados, dispostos a pagar o preço premium, pois a marca serviu um conceito ao qual elas queriam pertencer."
          />
          <CaseCard
            num="Case 2"
            title="A Engenharia do Medo"
            image={caseVeicular}
            alt="Estudo de caso — Proteção Veicular"
            cliente="Proteção Veicular."
            erro={'Anúncios focados em "benefícios e comodidade". Baixa conversão.'}
            estrategia={'Ativamos o gatilho da Aversão à Perda e Risco Iminente. Mudamos o CTA para "Seu veículo pode ser levado a qualquer momento. Você está preparado?"'}
            resultado="Multiplicação absurda da taxa de conversão. Aplicamos a tensão do problema e o alívio da solução na mesma oferta. Tráfego inteligente rodando em cima da psicologia humana."
          />
        </div>
      </div>
    </section>
  );
}

/* ---------- Section 06: Method ---------- */

function Method() {
  const steps = [
    { n: "01", icon: Crosshair, title: "Escavação Visceral", text: "Reunião estratégica para extrair a verdade inegociável da sua empresa. O que você defende? O que você repudia?" },
    { n: "02", icon: RefreshCw, title: "Repaginação de Valor", text: "Ajuste de Copywriting e alinhamento de percepção de marca. Paramos de vender características e passamos a vender transformação e status." },
    { n: "03", icon: Target, title: "Ataque de Tráfego", text: "Lançamento estratégico de campanhas em Meta Ads, Google Ads e plataformas de mídia orientadas por dados e Inteligência Artificial. Controle de narrativa focado no público qualificado." },
    { n: "04", icon: TrendingUp, title: "Escala e Dominação", text: "Otimização implacável baseada em CAC (Custo de Aquisição) e LTV. Cortamos o que sangra o caixa e injetamos orçamento no que traz lucro." },
  ];
  return (
    <section id="metodo" className="border-t border-border/60 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <SectionLabel num="05" label="O Método" />
        <div className="mt-8 grid lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20 items-start">
          <h2 className="font-display font-bold uppercase text-4xl lg:text-5xl xl:text-6xl leading-[1.02]">
            O protocolo VOZZ de <span className="text-primary">crescimento.</span>
          </h2>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 relative">
            {steps.map((s, i) => (
              <div key={s.n} className="relative space-y-5">
                <div className="flex items-center justify-between">
                  <s.icon className="h-6 w-6 text-primary stroke-[1.25]" />
                  <span className="font-display text-xs text-primary tracking-[0.3em]">{s.n}</span>
                </div>
                <h3 className="font-display uppercase font-semibold text-base leading-tight">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.text}</p>
                {i < steps.length - 1 && (
                  <ArrowRight className="hidden xl:block absolute -right-5 top-0 h-4 w-4 text-primary/60" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Section 07: Founder ---------- */

function Founder() {
  return (
    <section id="estrategia" className="bg-surface border-t border-border/60 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <SectionLabel num="06" label="A mente por trás da máquina" />
        <div className="mt-8 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden">
              <img src={founderStrategist} alt="Raul Lamas — Fundador da VOZZ" loading="lazy" className="w-full h-full object-cover grayscale-[20%]" />
            </div>
          </div>
          <div className="lg:col-span-7 lg:pt-4">
            <h2 className="font-display font-bold uppercase text-4xl lg:text-5xl xl:text-6xl leading-[1.02]">
              O estrategista<br />na sua mesa.
            </h2>
            <div className="mt-10 space-y-5 text-base text-muted-foreground leading-relaxed max-w-2xl">
              <p>
                <span className="text-foreground">"Eu já cometi o maior erro que um empresário pode cometer:</span> construir uma empresa baseada apenas em esforço operacional, sem construir uma marca forte. Quando um imprevisto aconteceu, eu vi tudo ruir, porque clientes compravam meu tempo, e não o meu posicionamento.
              </p>
              <p>Foi a cicatriz mais cara da minha vida. E foi ela que moldou o Método da VOZZ.</p>
              <p>
                Eu não sou a agência que vai aprovar postzinho colorido com você. Eu sou o profissional de negócios que senta à sua mesa, encontra o gargalo do seu faturamento e aplica Psicologia, Branding e Tráfego Pago para fazer a sua empresa ser inquestionável.
              </p>
              <p className="text-foreground">
                Eu lidero a estratégia. Minha equipe executa a máquina. E o seu concorrente paga a conta perdendo clientes para você."
              </p>
              <p className="text-sm uppercase tracking-[0.25em] pt-2">
                — <span className="text-primary">Raul Lamas</span>, Fundador da VOZZ.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Section 08: Final CTA ---------- */

function FinalCTA() {
  return (
    <section id="cta" data-hide-cta className="relative border-t border-border/60 py-20 lg:py-28 overflow-hidden">
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{ background: "radial-gradient(circle at 80% 50%, oklch(0.58 0.23 25 / 0.25), transparent 60%)" }}
      />
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative">
        <SectionLabel num="07" label="O Convite" />
        <div className="mt-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <h2 className="font-display font-bold uppercase text-4xl lg:text-5xl xl:text-6xl leading-[1.02]">
              Sua cadeira na mesa dos <span className="text-primary">adultos</span> está reservada.
            </h2>
          </div>
          <div className="lg:col-span-3 text-muted-foreground leading-relaxed space-y-4">
            <p>Nós não trabalhamos com volume. Trabalhamos com impacto.</p>
            <p className="text-foreground">Se você tem fome de dominação de mercado e sabe que qualidade exige investimento, o próximo passo é nosso.</p>
          </div>
          <div className="lg:col-span-3 flex flex-col items-stretch gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-primary hover:bg-primary-hover transition-colors px-8 py-7 text-sm uppercase tracking-[0.2em] font-semibold text-primary-foreground flex items-center justify-between gap-6"
              style={{ boxShadow: "var(--shadow-red)" }}
            >
              Aplicar para uma sessão estratégica
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <p className="text-xs text-muted-foreground leading-relaxed text-center">
              Vagas de atendimento limitadas para garantir a qualidade de entrega da nossa tropa de elite.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */

function Footer() {
  return (
    <footer className="border-t border-border/60 py-8">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <a href="#top" aria-label="VOZZ" className="flex items-center">
            <img src={vozzLogo} alt="Logotipo VOZZ Marketing" className="h-5 md:h-6 w-auto object-contain" />
          </a>
          <p>© {new Date().getFullYear()} VOZZ Marketing. Todos os direitos reservados.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-foreground transition-colors">Privacidade</a>
            <a href="#" className="hover:text-foreground transition-colors">Termos</a>
          </div>
        </div>
        <div className="pt-4 border-t border-border/40 flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          <p>Branding Estratégico • Tráfego Pago • Google Ads • Meta Ads • Performance • Inteligência Artificial • Posicionamento</p>
          <p>Belo Horizonte — MG</p>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Cinematic interstitial poster ---------- */

function Interstitial({ children }: { children: React.ReactNode }) {
  return (
    <section className="relative bg-background py-28 lg:py-36 overflow-hidden">
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-32 pointer-events-none"
        style={{
          background:
            "radial-gradient(50% 100% at 50% 50%, oklch(0.58 0.23 25 / 0.18), transparent 70%)",
          animation: "vozz-glow-pulse 6s ease-in-out infinite",
        }}
      />
      <svg aria-hidden="true" className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-16 opacity-[0.12] pointer-events-none" viewBox="0 0 800 80" preserveAspectRatio="none">
        <path d="M0 40 Q200 20 400 40 T800 40" stroke="oklch(0.58 0.23 25)" strokeWidth="1" fill="none" style={{ animation: "vozz-wave 7s ease-in-out infinite" }} />
      </svg>
      <div className="relative max-w-[1100px] mx-auto px-6 lg:px-10 text-center">
        <p className="font-display font-semibold uppercase text-3xl sm:text-4xl lg:text-5xl xl:text-6xl leading-[1.1] tracking-tight">
          {children}
        </p>
      </div>
    </section>
  );
}

/* ---------- Floating micro CTA ---------- */

function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const targets = document.querySelectorAll("[data-hide-cta]");
    if (!targets.length) return;
    let hiddenCount = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) hiddenCount++;
          else hiddenCount = Math.max(0, hiddenCount - 1);
        });
        setVisible(hiddenCount === 0);
      },
      { threshold: 0.15 },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Assumir o controle"
      className={`group fixed bottom-6 right-6 z-50 inline-flex items-center gap-2.5 px-4 py-2.5 text-[11px] uppercase tracking-[0.22em] text-foreground/90 backdrop-blur-xl bg-background/55 border border-primary/25 transition-all duration-500 ease-out hover:border-primary/70 hover:text-foreground hover:bg-background/70 ${
        visible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-3 pointer-events-none"
      }`}
      style={{
        boxShadow:
          "0 0 0 1px oklch(0.58 0.23 25 / 0.05), 0 10px 40px -20px oklch(0.58 0.23 25 / 0.35), inset 0 0 18px -8px oklch(0.58 0.23 25 / 0.18)",
      }}
    >
      <span className="font-medium">Assumir o controle</span>
      <ArrowRight className="h-3 w-3 transition-transform duration-500 ease-out group-hover:translate-x-[2px]" />
    </a>
  );
}

function Index() {
  return (
    <div className="bg-background text-foreground min-h-screen overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Manifesto />
        <Problem />
        <Interstitial>
          Marcas fortes não perseguem clientes.<br />
          <span className="text-primary">Elas atraem.</span>
        </Interstitial>
        <Solution />
        <Cases />
        <Method />
        <Interstitial>
          O mercado já está sendo ocupado.<br />
          A pergunta é: <span className="text-primary">por quem?</span>
        </Interstitial>
        <Founder />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
