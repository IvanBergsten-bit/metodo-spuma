import { createRoot } from "react-dom/client";
import "./styles.css";
import logoUrl from "./assets/spuma-logo-light.png";

/* Página de obrigado ÚNICA para todos os produtos.
   Use ?p=<chave> no link de obrigado de cada produto na Greenn.
   Para trocar o vídeo de boas-vindas, mude VIDEO_ID (ou passe ?v=<id do YouTube>). */
const VIDEO_ID = "NnqNTP8Npts";
const MEMBROS_URL = "https://app.greenn.club/";
const SUPORTE_WA = "https://wa.me/5571991807051?text=" + encodeURIComponent("Olá! Acabei de comprar um curso da Spuma Academy e preciso de ajuda com o acesso.");

type Oferta = { titulo: string; texto: string; preco: string; link: string; botao: string };
type Produto = { kicker: string; grupo?: string; grupoLabel?: string; texto: string; oferta?: Oferta };
const PRODUTOS: Record<string, Produto> = {
  "imersao-14-12": {
    kicker: "Imersão Processo de Lavagem · segunda 14/12, das 18h às 21h",
    grupo: "https://chat.whatsapp.com/BtfcZQBR3d85HyFsuU0bVX",
    grupoLabel: "Entrar no grupo da imersão",
    texto: "Seu lugar está reservado. Assista ao vídeo e entre no grupo do WhatsApp: é por lá que enviamos o link da aula, os lembretes e os materiais.",
    oferta: {
      titulo: "Oferta só nesta página: o curso completo",
      texto: "Leve também o curso Como Montar um Processo de Lavagem: 25 aulas gravadas para você consultar sempre que precisar e aplicar com a sua equipe depois da imersão.",
      preco: "R$ 290,83",
      link: "https://payfast.greenn.com.br/one-click/8250",
      botao: "Quero o curso completo em 1 clique",
    },
  },
};
const PADRAO: Produto = {
  kicker: "Spuma Academy",
  texto: "Sua compra foi confirmada. Assista ao vídeo de boas-vindas: o acesso ao conteúdo chega no seu e-mail e fica na sua área de membros.",
};

const WaIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 flex-none" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" /></svg>
);

function Obrigado() {
  const qs = new URLSearchParams(window.location.search);
  const prod = PRODUTOS[qs.get("p") ?? ""] ?? PADRAO;
  const video = qs.get("v") || VIDEO_ID;
  return (
    <main className="lp-dark flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <img src={logoUrl} alt="Spuma Academy" className="mb-6 h-16 w-auto" />
      <p className="section-kicker text-center">{prod.kicker}</p>
      <h1 className="section-title mt-2 text-center">Parabéns!</h1>
      <p className="section-copy mt-3 max-w-md text-center !text-ink-muted">{prod.texto}</p>
      <div className="mt-8 w-full max-w-xs"><div className="short-frame">
        <iframe src={`https://www.youtube.com/embed/${video}?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1`} title="Vídeo de boas-vindas" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
      </div></div>
      <div className="mt-10 flex w-full max-w-md flex-col items-stretch gap-3">
        {prod.grupo && <a className="whatsapp-band" href={prod.grupo} target="_blank" rel="noopener noreferrer"><WaIcon />{prod.grupoLabel}</a>}
        <a className="cta" href={MEMBROS_URL} target="_blank" rel="noopener noreferrer">Acessar a área de membros</a>
        {prod.oferta && <div className="mt-6 rounded-md border border-white/15 bg-white/5 p-5 text-center">
          <p className="section-kicker">{prod.oferta.titulo}</p>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">{prod.oferta.texto}</p>
          <p className="mt-4 text-3xl font-black">{prod.oferta.preco}</p>
          <p className="text-xs text-ink-muted">no mesmo cartão da compra, sem digitar nada</p>
          <a className="cta mt-4 inline-flex w-full justify-center" href={prod.oferta.link}>{prod.oferta.botao}</a>
        </div>}
        <a className="mt-2 text-center text-sm font-bold text-ink-muted underline" href={SUPORTE_WA} target="_blank" rel="noopener noreferrer">Problema com o acesso? Fale com a equipe</a>
      </div>
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<Obrigado />);
