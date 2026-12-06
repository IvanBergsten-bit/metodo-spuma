import { useEffect, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { ArrowRight, Check, ChevronDown, Clock3, Factory, Hotel, Hospital, Settings2, Shirt, ShieldCheck, Sparkles, Store } from "lucide-react";
import "./styles.css";
import { Button } from "./components/button";
import { Link } from "./components/link";
import { getCheckoutUrl, getLatestConsent, resolveConsentRegion, saveMarketingConsent, syncMarketingConsent, trackInitiateCheckout, CHECKOUT_URL } from "./lib/marketing-tracking";
import logoUrl from "./assets/spuma-logo-light.png";
import ivanUrl from "./assets/ivan-bergsten.jpg";
import johannaUrl from "./assets/depoimento-johanna.jpeg";
import antonioUrl from "./assets/depoimento-antonio.jpeg";
import netoUrl from "./assets/depoimento-neto.jpeg";
import luizaUrl from "./assets/depoimento-luiza.jpeg";

const EVENT_AT = Date.parse("2026-12-14T21:00:00Z");

function Cta({ children, className }: { children: ReactNode; className?: string }) {
  const [href, setHref] = useState(CHECKOUT_URL);
  useEffect(() => setHref(getCheckoutUrl()), []);
  return (
    <a className={`cta ${className ?? ""}`} href={href} target="_blank" rel="noreferrer" onClick={(event) => { trackInitiateCheckout(); event.currentTarget.href = getCheckoutUrl(); }}>
      <span>{children}</span><ArrowRight aria-hidden="true" size={20} />
    </a>
  );
}

function Countdown() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, EVENT_AT - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  const s = Math.floor((left ?? 0) / 1000);
  const parts = [["Dias", Math.floor(s / 86400)], ["Horas", Math.floor((s % 86400) / 3600)], ["Min", Math.floor((s % 3600) / 60)], ["Seg", s % 60]] as const;
  return (
    <div className="countdown" aria-label="Contagem regressiva para a imersão">
      {parts.map(([label, value]) => (<div key={label}><strong>{left === null ? "--" : String(value).padStart(2, "0")}</strong><span>{label}</span></div>))}
    </div>
  );
}

const operations = [[Factory, "Lavanderia industrial"], [Hotel, "Hotel e pousada"], [Hotel, "Motel e resort"], [Hospital, "Hospital"], [Store, "Lavanderia comercial"], [Shirt, "Lavanderia de enxoval"]] as const;
const discover = [
  "Por que trocar de fornecedor ou colocar mais produto não resolve o relave.",
  "Como montar as etapas do processo: quantidade de produto, tempo de batida, nível de água e carga da máquina.",
  "Como medir o relave de verdade e saber quanto custa lavar cada quilo de roupa.",
];
const lots = [
  { label: "Ingresso", price: "29,90", active: true, items: ["Imersão ao vivo em 14/12/2026, das 18h às 21h", "Montagem do processo de lavagem etapa por etapa", "Otimização do processo e análise de custo por quilo"], cta: "Quero minha vaga" },
];
const modules = [
  { number: "01", title: "Diagnóstico da operação", items: ["Máquinas, produtos e processo atual", "A máquina e a água: carga lotada, ferro e dureza que nenhum processo resolve sozinho", "Sujeira ou mancha? como diferenciar", "Como medir o relave contando peça", "Onde está a perda"] },
  { number: "02", title: "Montagem do processo", items: ["As 5 etapas: umectação, pré-lavagem, lavagem e alvejamento, enxágue, neutralização e amaciamento", "Quantidade de cada produto", "Tempo de batida e nível de água", "Carga certa da máquina", "Como compensar quando a máquina não aquece"] },
  { number: "03", title: "Sujeira e mancha dentro do processo", items: ["Protetor solar e clorexidina: a mancha da alta temporada", "Tipos de sujeira e como remover", "Manchas oxidantes e redutoras", "Roupa amarelada, acinzentada ou áspera: o problema está no fim do processo", "Quando entra cada produto", "Erros que geram relave"] },
  { number: "04", title: "Otimização", items: ["Testar o processo 3 vezes", "Contar peças e fotografar o que volta", "Ajustar rumo à meta de até 6%", "Padronizar para a equipe"] },
  { number: "05", title: "Custo sob controle", items: ["Você sai sabendo quanto custa o seu quilo lavado (químico, água, energia e mão de obra)", "O que está sobrando no processo", "Como baixar o custo sem perder resultado", "Próximos passos: condição especial no final da imersão para quem quiser seguir comigo"] },
];
const basics = [
  "Relave não é normal: é dinheiro saindo da operação todo dia.",
  "Mais produto não corrige um processo mal montado.",
  "Sujeira e mancha não se tratam da mesma forma.",
  "Cada peça que volta consome produto, água, energia, máquina e hora de funcionário.",
];
type BonusCard = { seal: string; title: string; text: string; image?: string; alt?: string };
const bonusCards: BonusCard[] = [
  { seal: "B1", title: "Planilha de Processo e Custo", text: "Planilha em Excel que monta o seu processo etapa por etapa e calcula o custo por quilo lavado. Você preenche junto comigo durante a imersão." },
  { seal: "B2", title: "Ficha de Contagem de Relave", text: "A ficha para a equipe contar peça por peça e medir o relave de verdade. Chega no grupo logo após a compra, para você contar 2 dias antes da imersão." },
  { seal: "B3", title: "Tabela de Manchas Spuma", text: "Pôster A3 para imprimir e colar na lavanderia: 14 manchas com o tipo (oxidação ou redução), o produto certo, a temperatura e o que nunca fazer.", image: "https://manchas.spumaacademy.com.br/img/aula97/tabela-manchas-thumb.jpg", alt: "Prévia da Tabela de Manchas Spuma" },
  { seal: "B4", title: "Pôster das 5 Etapas do Processo", text: "Pôster para colar na parede da lavanderia: as 5 etapas do processo de lavagem em ordem, para a equipe seguir todo dia." },
];
const method = [["Diagnosticar", "Máquina, água, produtos e quanto está voltando hoje."], ["Separar e carregar", "Tipo de peça, nível de sujeira e carga certa da máquina."], ["Montar as etapas", "Produto, dose, tempo, temperatura e nível de água em cada etapa."], ["Testar e contar", "Rodar o processo, contar as peças e fotografar o que volta."], ["Calcular e padronizar", "Custo por quilo e um processo que a equipe repete todo dia."]];
const why = ["Porque cada peça relavada é paga duas vezes", "Porque trocar de fornecedor sem corrigir o processo não resolve", "Porque processo sem controle desperdiça máquina e mão de obra toda semana"];
const bring = ["Os dados da máquina: capacidade em kg, se aquece e se tem dosadora", "Os produtos que você usa, com o tamanho da bombona e o preço", "O processo atual: etapas, tempos e doses (uma foto do programa da máquina já serve)", "O relave de 2 dias, contado com a ficha que enviamos no grupo logo após a compra", "Fotos das peças que voltam para relavar", "De preferência, um computador para preencher a planilha junto comigo"];
const testimonials = [
  { image: johannaUrl, name: "Johanna", context: "Gerência hoteleira" },
  { image: antonioUrl, name: "Antônio", context: "Lavanderia de hotel" },
  { image: netoUrl, name: "Neto", context: "Gestão hoteleira" },
  { image: luizaUrl, name: "Luiza", context: "Operação hoteleira" },
];
const faqs = [
  ["Para quem é a imersão?", "Para quem lava com máquina industrial: lavanderia industrial, hotel, pousada, motel, resort ou hospital com lavanderia própria."],
  ["Serve para quem usa máquina doméstica?", "Não. O conteúdo é pensado para operação com máquina industrial."],
  ["Preciso entender de química?", "Não. O conteúdo é técnico, mas direto e acessível."],
  ["Qual é a data e o horário?", "Segunda-feira, 14/12/2026, das 18h às 21h (horário de Brasília), ao vivo."],
  ["Onde vai ser?", "Online, pelo Google Meet, com transmissão também no YouTube. O link chega no grupo de WhatsApp da imersão."],
  ["Vou ver manchas também?", "Sim, dentro do processo: como tratar sujeira e mancha em cada etapa. O foco é o processo de lavagem completo."],
  ["Vai ficar gravada?", "Sim, a imersão fica gravada. O acesso à gravação é vendido à parte, para quem quiser rever. Ao vivo você monta o seu processo comigo e tira as dúvidas do seu caso."],
  ["Funciona com o produto que eu já uso?", "Sim. A imersão é sobre processo e vale para qualquer fornecedor."],
  ["Minha máquina não aquece. Serve para mim?", "Sim. Vamos ver como compensar com química e tempo."],
  ["Preciso preparar alguma coisa?", "Sim. Veja a seção \"O que você precisa trazer\": com esses dados você sai com o seu processo montado."],
  ["Vou conseguir tirar dúvida do meu caso?", "Sim. Teremos um bloco de perguntas ao vivo no final."],
  ["Posso levar minha equipe?", "Sim. O ingresso vale por tela: sua equipe pode assistir junto com você."],
  ["Qual a diferença entre a imersão e o curso Como Montar um Processo de Lavagem?", "A imersão é ao vivo e aplicada ao seu caso. O curso são 25 aulas gravadas para você consultar sempre que precisar."],
  ["Hospital: a imersão fala de desinfecção?", "Entra dentro do processo, mas o foco não é a norma hospitalar."],
  ["Como recebo o acesso?", "Logo após a compra você recebe o acesso por e-mail e o link do grupo de WhatsApp da imersão, onde enviamos o link da aula e todos os avisos."],
];

function ConsentBanner() {
  const [region, setRegion] = useState("BR");
  const [open, setOpen] = useState(false);
  useEffect(() => { void resolveConsentRegion().then((r) => { setRegion(r.region); setOpen(r.needsChoice); }); }, []);
  useEffect(() => {
    const show = () => { setRegion(getLatestConsent()?.region ?? "BR"); setOpen(true); };
    const sync = () => syncMarketingConsent();
    window.addEventListener("spuma-open-cookie-settings", show);
    window.addEventListener("storage", sync);
    return () => { window.removeEventListener("spuma-open-cookie-settings", show); window.removeEventListener("storage", sync); };
  }, []);
  if (!open) return null;
  const choose = (choice: "accepted" | "rejected") => { saveMarketingConsent(choice, region); setOpen(false); };
  return (
    <aside className="consent-strip" aria-label="Aviso de cookies">
      <p>Usamos cookies para medir anúncios e melhorar sua experiência. <Link to="/privacidade">Política de privacidade</Link></p>
      <div className="flex shrink-0 gap-1.5"><button type="button" onClick={() => choose("rejected")}>Recusar</button><button type="button" className="ok" onClick={() => choose("accepted")}>Ok</button></div>
    </aside>
  );
}

function SectionTitle({ kicker, children }: { kicker?: string; children: ReactNode }) {
  return (<div className="mx-auto max-w-4xl text-center">{kicker && <span className="section-kicker">{kicker}</span>}<h2 className="section-title mt-4">{children}</h2></div>);
}

function LandingPage() {
  return (
    <main className="lp-dark overflow-hidden">
      <section className="hero-band">
        <div className="hero-glow" />
        <div className="page-shell relative z-10">
          <header className="flex items-center justify-center py-6 md:justify-start"><img src={logoUrl} alt="Spuma Academy" className="h-24 w-auto md:h-28" /></header>
          <div className="grid items-center gap-10 pb-16 pt-4 lg:grid-cols-[1.05fr_.95fr] lg:pb-24">
            <div className="hero-card text-center lg:text-left">
              <div className="eyebrow mx-auto lg:mx-0">Imersão Processo de Lavagem</div>
              <h1 className="mt-5 font-display text-3xl font-black uppercase leading-[1.05] md:text-5xl">Sua lavanderia lava a mesma peça duas vezes — <span className="text-brand-warm">e paga por isso todo dia.</span></h1>
              <p className="mt-4 text-base leading-relaxed text-hero-muted md:text-lg">Na segunda-feira, 14/12/2026, das 18h às 21h, eu vou te ajudar a montar o processo de lavagem da sua lavanderia, etapa por etapa, com o caminho para levar o relave para até 6%. Com o produto que você já usa.</p>
              <div className="solar-note mt-5"><Sparkles size={19} /><p>Para quem lava com máquina industrial: lavanderia industrial, hotel, pousada, motel, resort ou hospital.</p></div>
              <div className="event-grid mt-6"><div><span>Data</span><strong>Seg, 14/12</strong></div><div><span>Horário</span><strong>18h às 21h</strong></div><div><span>Formato</span><strong>Imersão ao vivo</strong></div></div>
              <div className="mt-6"><Countdown /></div>
              <div className="mt-6 flex flex-col items-center gap-3 lg:items-start"><Cta>Quero participar da imersão</Cta><span className="flex items-center gap-2 text-sm text-hero-muted"><Clock3 size={16} /> Ingresso: R$ 29,90 · 3 horas ao vivo</span></div>
            </div>
            <div className="relative mx-auto w-full max-w-[480px] lg:self-end"><div className="portrait-halo" /><img src={ivanUrl} alt="Ivan Bergstén, especialista da Spuma Academy" className="hero-portrait" /><div className="expert-tag"><span className="text-xs font-bold uppercase text-brand-pink">Com Ivan Bergstén</span><strong className="mt-1 block text-sm">Engenharia aplicada à lavanderia</strong></div></div>
          </div>
        </div>
      </section>

      <section className="section-pad band-line"><div className="page-shell">
        <SectionTitle kicker="Identificação">Se você lava com máquina industrial, esta imersão é para você.</SectionTitle>
        <p className="mx-auto mt-5 max-w-3xl text-center text-lg leading-relaxed text-ink-muted">Não importa se é lavanderia industrial, hotel, pousada, motel, resort ou hospital com lavanderia própria. Se tem máquina industrial e a roupa volta para lavar de novo, o problema está no processo — e é isso que vamos montar juntos.</p>
        <div className="operation-grid mt-10">{operations.map(([Icon, label]) => <div className="operation-item border-white/10 bg-white/5 text-on-ink" key={label}><Icon /><span>{label}</span></div>)}</div>
      </div></section>

      <section className="section-pad band-line"><div className="page-shell">
        <SectionTitle kicker="O problema">O que você vai descobrir</SectionTitle>
        <ul className="list-dark mx-auto mt-10 max-w-3xl text-lg">{discover.map((item) => <li key={item}><Check />{item}</li>)}</ul>
        <div className="logic-flow mt-12 border-white/10 bg-white/5">{["Diagnosticar", "Montar", "Otimizar", "Calcular o custo"].map((item, i) => <div key={item} className="border-white/10"><span>0{i + 1}</span><strong>{item}</strong>{i < 3 && <ArrowRight className="!bg-transparent" />}</div>)}</div>
      </div></section>

      <section className="section-pad band-line"><div className="page-shell">
        <SectionTitle kicker="Inscrição">Garanta sua vaga na imersão</SectionTitle>
        <div className="lot-grid mt-10" style={{ gridTemplateColumns: "minmax(0, 28rem)", justifyContent: "center" }}>{lots.map((lot) => (
          <article className={`lot-card ${lot.active ? "lot-card-active" : "opacity-70"}`} key={lot.label}>
            <h3>{lot.label}</h3>
            <div className="lot-price">R$ {lot.price}</div>
            <ul>{lot.items.map((item) => <li key={item}><Check />{item}</li>)}</ul>
            <div className="mt-6">{lot.cta ? <Cta>{lot.cta}</Cta> : <span className="inline-flex min-h-[3rem] items-center rounded border border-white/15 px-5 text-sm font-black uppercase text-ink-muted">Em breve</span>}</div>
          </article>
        ))}</div>
      </div></section>

      <section className="section-pad band-line"><div className="page-shell grid items-center gap-12 lg:grid-cols-2">
        <div className="relative mx-auto w-full max-w-md"><div className="image-frame" /><img src={ivanUrl} alt="Ivan Bergstén" className="relative aspect-[4/5] w-full rounded-md object-cover object-top" /></div>
        <div><span className="section-kicker">Quem conduz a imersão</span><h2 className="mt-4 font-display text-5xl font-black uppercase md:text-6xl">Ivan Bergstén</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-muted">Engenheiro mecânico, com três pós-graduações e mestrado. Consultor técnico de indústrias e lavanderias em todo o Brasil.</p>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">Nesta imersão, Ivan monta com você o processo de lavagem da sua lavanderia: do diagnóstico do que sai da máquina até o custo de cada quilo lavado.</p>
          <div className="mt-8 flex flex-wrap gap-3">{["Método técnico", "Aplicação prática", "Decisão com critério"].map((item) => <span className="proof-pill" key={item}>{item}</span>)}</div>
          <div className="mt-8"><Cta>Quero participar da imersão</Cta></div>
        </div>
      </div></section>

      <section className="section-pad band-line"><div className="page-shell">
        <SectionTitle kicker="Fundamentos">As primeiras coisas que você precisa entender</SectionTitle>
        <ul className="list-dark mx-auto mt-10 max-w-3xl text-lg">{basics.map((item) => <li key={item}><Check />{item}</li>)}</ul>
      </div></section>

      <section className="section-pad band-line"><div className="page-shell">
        <SectionTitle kicker="Formato">O que é a Imersão Processo de Lavagem?</SectionTitle>
        <p className="mx-auto mt-6 max-w-3xl text-center text-lg leading-relaxed text-ink-muted">Três horas ao vivo, mão na massa, para você sair com o processo de lavagem da sua lavanderia montado — e o caminho para levar o relave para até 6%.</p>
      </div></section>

      <section className="section-pad band-line"><div className="page-shell">
        <SectionTitle kicker="Jornada técnica">O que você vai aprender na imersão</SectionTitle>
        <p className="mt-4 text-center text-sm font-black uppercase tracking-wide text-brand-warm">O caminho do erro ao método</p>
        <div className="module-grid mt-12">{modules.map((module) => <article className="module-card" key={module.number}><span className="module-number">Bloco {module.number}</span><h3>{module.title}</h3><ul>{module.items.map((item) => <li key={item}><Check />{item}</li>)}</ul></article>)}</div>
        <div className="mt-10 flex justify-center"><Cta>Quero entrar e ver o passo a passo</Cta></div>
      </div></section>

      <section className="section-pad band-line"><div className="page-shell">
        <SectionTitle kicker="Bônus para quem garantir a vaga">Você também leva 4 bônus</SectionTitle>
        <div className="bonus-grid mt-12">{bonusCards.map((bonus) => <article className="bonus-card" key={bonus.seal}>
          <span className="bonus-seal">{bonus.seal}</span>
          {bonus.image && <div className="bonus-thumb-wrap"><img className="bonus-thumb" src={bonus.image} alt={bonus.alt ?? ""} loading="lazy" /></div>}
          <h3>{bonus.title}</h3>
          <p>{bonus.text}</p>
        </article>)}</div>
        <p className="mt-8 text-center text-sm text-ink-muted">A Ficha de Contagem chega no grupo logo após a compra. Os outros bônus vão no grupo junto com o link da transmissão.</p>
        <div className="mt-6 flex justify-center"><Cta>Quero entrar e ver o passo a passo</Cta></div>
      </div></section>

      <section className="section-pad band-line"><div className="page-shell">
        <SectionTitle kicker="Do erro ao método">Pare de testar produtos. Comece a entender o processo.</SectionTitle>
        <div className="method-grid mt-12 border-white/10">{method.map(([title, text], i) => <article className="border-white/10" key={title}><span>0{i + 1}</span><h3>{title}</h3><p className="!text-ink-muted">{text}</p></article>)}</div>
      </div></section>

      <section className="section-pad band-line"><div className="page-shell">
        <SectionTitle kicker="Impacto">Por que isso é essencial para você</SectionTitle>
        <div className="why-grid mt-10">{why.map((item) => <div className="why-card" key={item}>{item}</div>)}</div>
        <div className="why-card mt-4 flex-col justify-center text-center">Uma lavanderia de 1.000 kg por dia com 10% de relave perde uns R$ 72 mil por ano.<small className="mt-2 block text-xs font-normal opacity-70">Considerando R$ 2,00 por kg lavado: 1.000 kg × 10% × R$ 2,00 × 360 dias.</small></div>
        <div className="impact-grid mt-10">{["Menos retrabalho", "Menos desperdício", "Maior aproveitamento da capacidade", "Maior controle do processo"].map((item) => <div className="border-white/10" key={item}><Check /><strong>{item}</strong></div>)}</div>
      </div></section>

      <section className="section-pad bg-brand text-on-brand"><div className="page-shell grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
        <div><span className="inline-flex items-center gap-2 text-sm font-bold uppercase"><Settings2 size={17} /> O que você precisa trazer</span><h2 className="mt-5 max-w-3xl font-display text-4xl font-black uppercase leading-tight md:text-6xl">Para sair com o SEU processo montado, separe antes do dia 14.</h2></div>
        <div className="space-y-3">{bring.map((item) => <div className="audience-item" key={item}><Check size={18} /><span>{item}</span></div>)}</div>
      </div></section>

      <section className="section-pad band-line"><div className="page-shell">
        <SectionTitle kicker="Diferencial único">Aqui você não leva uma dica solta. Você sai com o processo montado.</SectionTitle>
        <p className="mx-auto mt-6 max-w-3xl text-center text-lg leading-relaxed text-ink-muted">Etapas claras, quantidades certas e um jeito simples de medir o relave e o custo por quilo.</p>
      </div></section>

      <section className="section-pad band-line"><div className="page-shell">
        <SectionTitle kicker="Resultados compartilhados">O que profissionais relatam após aplicar o método</SectionTitle>
        <div className="proof-grid mt-10">{testimonials.map((t) => (
          <figure className="testimonial-card" key={t.name}>
            <img src={t.image} alt={`Depoimento de ${t.name} sobre o treinamento da Spuma Academy`} loading="lazy" />
            <figcaption><strong>{t.name}</strong><span>{t.context}</span></figcaption>
          </figure>
        ))}</div>
      </div></section>

      <section className="section-pad band-line"><div className="page-shell">
        <div className="offer-dark mx-auto max-w-4xl text-center">
          <span className="section-kicker">Oferta especial</span>
          <h2 className="mt-5 font-display text-4xl font-black uppercase md:text-6xl">Imersão Processo de Lavagem</h2>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-bold uppercase text-ink-muted"><span>14/12/2026</span><span>18h às 21h</span><span>Ao vivo</span></div>
          <div className="mx-auto mt-8 max-w-md"><Countdown /></div>
          <div className="mt-8"><span className="text-sm font-bold uppercase text-ink-muted">Ingresso</span><div className="mt-2 flex items-start justify-center"><span className="mt-3 text-xl font-bold">R$</span><strong className="price">29,90</strong></div></div>
          <p className="mt-4 text-sm font-bold uppercase text-ink-muted">Depois, o valor sobe para R$ 97 e, em seguida, R$ 197.</p>
          <div className="mt-8 flex justify-center"><Cta>Garantir minha participação</Cta></div>
        </div>
      </div></section>

      <section className="section-pad band-line"><div className="page-shell">
        <div className="guarantee-band">
          <div className="guarantee-seal"><ShieldCheck size={26} /><span className="mt-1 text-lg">7 dias</span><span className="text-[.6rem]">Garantia</span></div>
          <div><h3 className="font-display text-2xl font-black uppercase md:text-3xl">Garantia + acesso</h3><p className="mt-3 text-lg leading-relaxed text-ink-muted">7 dias de garantia: se não gostar, devolvemos 100% do valor. Você entra, assiste e decide com segurança.</p></div>
        </div>
      </div></section>

      <section className="section-pad band-line"><div className="page-shell max-w-3xl">
        <SectionTitle kicker="Dúvidas frequentes">Perguntas frequentes</SectionTitle>
        <div className="mt-10 divide-y divide-white/10 border-y border-white/10">{faqs.map(([q, a]) => <details className="faq faq-dark group" key={q}><summary><span>{q}</span><ChevronDown className="faq-arrow" size={20} /></summary><p>{a}</p></details>)}</div>
        <div className="mt-10 flex justify-center"><Cta>Quero minha vaga por R$ 29,90</Cta></div>
      </div></section>

      <footer className="band-line py-10 text-center text-ink-muted">
        <img src={logoUrl} alt="Spuma Academy" className="mx-auto h-14 w-auto" />
        <div className="mt-5 flex justify-center gap-4 text-xs"><Link to="/privacidade">Privacidade</Link><Button variant="link" className="h-auto p-0 text-ink-muted" onClick={() => window.dispatchEvent(new Event("spuma-open-cookie-settings"))}>Configurar cookies</Button></div>
        <p className="mt-4 text-xs">© 2026 Spuma Academy. Todos os direitos reservados.</p>
      </footer>
      <a className="mobile-cta" href={CHECKOUT_URL} target="_blank" rel="noreferrer" onClick={(event) => { trackInitiateCheckout(); event.currentTarget.href = getCheckoutUrl(); }}>Participar por R$ 29,90 <ArrowRight size={18} /></a>
      <ConsentBanner />
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<LandingPage />);
