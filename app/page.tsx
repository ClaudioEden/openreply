import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  CheckIcon,
} from "@/components/site/icons";
import {
  DmBubbles,
  DmPanel,
  InboxList,
  InstagramDm,
  InstagramPost,
} from "@/components/site/instagram";
import { Carousel } from "@/components/site/carousel";
import { Faq } from "@/components/site/faq";
import { Reveal, TaglineReveal } from "@/components/site/reveal";
import { SiteFooter, SiteHeader, siteClass } from "@/components/site/shell";
import "./site.css";

export const metadata: Metadata = {
  title: "W3Pulse - Automação de comentários e DMs do Instagram",
  description:
    "Transforme comentários com palavra-chave no Instagram em respostas privadas automáticas, com links rastreados, inbox e relatórios. Pela API oficial do Instagram.",
};

const faqs: Array<{ q: string; a: React.ReactNode }> = [
  {
    q: "Quais contas do Instagram posso conectar?",
    a: "Contas profissionais: Business ou Creator. Contas pessoais não são suportadas, porque a API oficial do Instagram só atende contas profissionais.",
  },
  {
    q: "Preciso passar a senha do meu Instagram?",
    a: "Não. A conexão é feita pelo login oficial da Meta. O W3Pulse nunca pede nem guarda a sua senha.",
  },
  {
    q: "O W3Pulse funciona com TikTok, Facebook ou WhatsApp?",
    a: "Não. O W3Pulse é feito só para o Instagram: comentários em posts e reels, mensagens diretas e respostas a Stories.",
  },
  {
    q: "Por que algumas mensagens não são enviadas?",
    a: "O Instagram tem regras próprias. Uma resposta privada só pode ser enviada uma vez por comentário, e uma DM comum só pode ir para quem falou com a sua conta nas últimas 24 horas. O registro de entregas mostra o motivo de cada envio que não saiu.",
  },
  {
    q: "Posso responder publicamente no comentário também?",
    a: "Sim. Cada campanha pode publicar uma resposta no próprio comentário, além da mensagem privada, com variações para não repetir sempre o mesmo texto.",
  },
];

export default function Home() {
  return (
    <div id="top" className={siteClass}>
      <a className="skip button-sm" href="#main">
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <main id="main">
        {/* Hero */}
        <section className="wrap hero">
          <h1 className="heading-1">
            Transforme comentários
            <br className="desktop-break" /> em conversas no direct.
          </h1>
          <p className="hero-sub body-3">
            Quando alguém comenta uma palavra-chave no seu post ou reel, o
            W3Pulse envia uma mensagem privada na hora, com o link que a pessoa
            pediu.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary btn-lg button-md" href="/login">
              Começar agora <ArrowUpRightIcon />
            </Link>
            <a className="link button-sm" href="#how">
              Veja como funciona <ArrowDownIcon />
            </a>
          </div>

          <div
            className="stage"
            role="group"
            aria-label="Um comentário num post do Instagram vira uma mensagem privada"
          >
            <Carousel className="stage-track" label="Comentário e resposta">
              <div className="stage-col stage-col-left">
                <div className="stage-wrap">
                  <InstagramPost />
                </div>
                <div className="stage-cap">
                  <span className="stage-chip caption-4">
                    Palavra-chave <code>GUIDE</code> encontrada
                  </span>
                </div>
              </div>
              <div className="stage-mid">
                <span className="stage-chip caption-4">
                  Palavra-chave <code>GUIDE</code> encontrada
                </span>
                <span className="stage-line" aria-hidden="true" />
                <span className="stage-chip caption-4">Resposta privada</span>
                <span className="stage-note caption-5">
                  Enviada pela API oficial do Instagram
                </span>
              </div>
              <div className="stage-col stage-col-right">
                <div className="stage-wrap">
                  <InstagramDm />
                </div>
                <div className="stage-cap">
                  <span className="stage-chip caption-4">Resposta privada</span>
                  <span className="stage-note caption-5">
                    Enviada pela API oficial do Instagram
                  </span>
                </div>
              </div>
            </Carousel>
          </div>

          <p className="hero-support caption-4">
            Só Instagram. Funciona com contas Business e Creator, em comentários
            de posts e reels, DMs e respostas a Stories.
          </p>
          <ul className="hero-proof">
            <li>API oficial do Instagram</li>
            <li>Sem compartilhar senha</li>
            <li>Links rastreados</li>
            <li>Relatórios por campanha</li>
          </ul>
        </section>

        {/* Tagline reveal */}
        <section className="tagline wrap" aria-label="O que o W3Pulse faz">
          <TaglineReveal
            lines={[
              "Alguém comenta GUIDE.",
              "O link já está no direct",
              "antes de a pessoa rolar para o próximo post.",
            ]}
          />
        </section>

        {/* How it works */}
        <section id="how" className="section wrap" style={{ scrollMarginTop: 96 }}>
          <Reveal className="section-head">
            <h2 className="heading-4">Como funciona</h2>
            <p className="body-3">
              Mande o link do produto ou o seu material mais recente quando
              alguém comentar. Você decide o que inicia a conversa e o que
              acontece depois.
            </p>
          </Reveal>
          <div className="steps">
            <Reveal className="step">
              <div className="step-visual">
                <div className="app-card">
                  <div className="app-row">
                    <span className="app-avatar caption-3">S</span>
                    <div>
                      <span className="title-4">@sunday.studio</span>
                      <span className="caption-5 sub">Instagram Business</span>
                    </div>
                    <span className="app-pill app-pill-ok caption-4">
                      <CheckIcon /> Conectada
                    </span>
                  </div>
                </div>
              </div>
              <div className="step-text">
                <h3 className="heading-6">1. Conecte sua conta</h3>
                <p className="body-6">
                  Entre com o seu e-mail e conecte uma conta Business ou Creator
                  do Instagram pelo login oficial da Meta.
                </p>
              </div>
            </Reveal>
            <Reveal className="step" delay={80}>
              <div className="step-visual">
                <div className="app-card">
                  <div className="app-row">
                    <span className="app-thumb" aria-hidden="true">
                      <i />
                    </span>
                    <div>
                      <span className="title-4">Campanha: Lançamento</span>
                      <span className="caption-5 sub">@sunday.studio</span>
                    </div>
                  </div>
                  <div>
                    <p className="app-label">Palavras-chave</p>
                    <div className="app-chips">
                      <span className="app-chip">QUERO</span>
                      <span className="app-chip">LINK</span>
                    </div>
                  </div>
                  <div>
                    <p className="app-label">Resposta privada</p>
                    <div className="app-field caption-2">
                      Oi {"{username}"}! Aqui está o link 👇
                    </div>
                  </div>
                </div>
              </div>
              <div className="step-text">
                <h3 className="heading-6">2. Crie uma campanha</h3>
                <p className="body-6">
                  Escolha um post ou reel, adicione palavras-chave e escreva a
                  resposta privada. Se quiser, inclua uma resposta pública e
                  botões com links rastreados.
                </p>
              </div>
            </Reveal>
            <Reveal className="step" delay={160}>
              <div className="step-visual">
                <div className="app-card log-table">
                  {[
                    ["maya.creates", "QUERO! preciso", "Enviada", "ok"],
                    ["jordan.wells", "quero por favor", "Enviada", "ok"],
                    ["tessa.lin", "Amei isso", "Ignorado", "warn"],
                    ["rafael.n", "QUERO", "Tentando de novo", "warn"],
                  ].map(([name, text, status, tone]) => (
                    <div key={name} className="log-row">
                      <div>
                        <strong className="title-4">{name}</strong>
                        <span className="caption-5 sub">{text}</span>
                      </div>
                      <span
                        className={`app-pill caption-4 ${
                          tone === "ok" ? "app-pill-ok" : "app-pill-warn"
                        }`}
                      >
                        {status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="step-text">
                <h3 className="heading-6">3. O W3Pulse cuida do resto</h3>
                <p className="body-6">
                  Cada comentário novo aciona as suas campanhas. Os envios
                  entram numa fila que respeita os limites do Instagram, tenta
                  de novo quando falha e registra tudo.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Features */}
        <section
          id="features"
          className="section wrap"
          style={{ scrollMarginTop: 96, paddingTop: 16 }}
        >
          <Reveal className="section-head">
            <h2 className="heading-4">Recursos</h2>
          </Reveal>
          <Carousel className="bento" label="Recursos">
            <Reveal className="cell cell-a">
              <div className="cell-visual cell-visual-split">
                <DmPanel>
                  <DmBubbles variant="buttons" />
                </DmPanel>
                <DmPanel>
                  <DmBubbles variant="follow" />
                </DmPanel>
              </div>
              <div className="cell-text">
                <h3 className="heading-6">Mensagens personalizadas</h3>
                <p className="body-6">
                  Escreva as suas mensagens, personalize com o nome de usuário e
                  use até dois botões com links rastreados.
                </p>
              </div>
            </Reveal>
            <Reveal className="cell cell-b" delay={80}>
              <div className="cell-visual">
                <DmPanel>
                  <DmBubbles variant="story" />
                </DmPanel>
              </div>
              <div className="cell-text">
                <h3 className="heading-6">Vários gatilhos</h3>
                <p className="body-6">
                  Dispare campanhas por comentários, por DMs recebidas e por
                  respostas em texto aos seus Stories.
                </p>
              </div>
            </Reveal>
            <Reveal className="cell cell-c">
              <div className="cell-visual">
                <InboxList />
              </div>
              <div className="cell-text">
                <h3 className="heading-6">Caixa de entrada</h3>
                <p className="body-6">
                  Leia as conversas e responda pelo W3Pulse, dentro da janela de
                  mensagens do Instagram.
                </p>
              </div>
            </Reveal>
            <Reveal className="cell cell-d" delay={80}>
              <div className="cell-visual cell-visual-split">
                <div className="app-card log-table" style={{ width: "100%" }}>
                  {[
                    ["Enviada", "maya.creates", "9:41", "ok"],
                    ["Ignorado", "Sem palavra-chave", "9:38", "warn"],
                    ["Falhou", "Fora da janela de 24 horas", "9:12", "bad"],
                    ["Enviada", "jordan.wells", "9:09", "ok"],
                  ].map(([status, detail, time, tone], i) => (
                    <div key={i} className="log-row">
                      <div>
                        <strong className="title-4">{detail}</strong>
                        <span className="caption-5 sub">{time}</span>
                      </div>
                      <span
                        className={`app-pill caption-4 ${
                          tone === "ok"
                            ? "app-pill-ok"
                            : tone === "warn"
                              ? "app-pill-warn"
                              : "app-pill-bad"
                        }`}
                      >
                        {status}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="app-card" style={{ width: "100%" }}>
                  <div className="app-row">
                    <p className="app-label" style={{ margin: 0, flex: 1 }}>
                      Links rastreados
                    </p>
                    <span className="caption-5 muted">Campanha: Lançamento</span>
                  </div>
                  {[
                    ["Compre a coleção", "Botão 1", "128", "9,4%"],
                    ["Leia o guia", "Botão 2", "47", "3,5%"],
                  ].map(([label, button, clicks, ctr]) => (
                    <div key={label} className="log-row">
                      <div>
                        <strong className="title-4">{label}</strong>
                        <span className="caption-5 sub">{button}</span>
                      </div>
                      <div className="stat">
                        <strong className="title-4">{clicks} cliques</strong>
                        <span className="caption-5 sub">{ctr} CTR</span>
                      </div>
                    </div>
                  ))}
                  <p className="caption-5 muted">1.362 respostas privadas enviadas</p>
                </div>
              </div>
              <div className="cell-text">
                <h3 className="heading-6">Registro de entregas</h3>
                <p className="body-6">
                  Veja o que foi enviado, ignorado ou falhou, com o motivo. Acompanhe
                  os cliques nos links de cada campanha.
                </p>
              </div>
            </Reveal>
          </Carousel>
        </section>

        {/* FAQ */}
        <section id="faq" className="section wrap" style={{ scrollMarginTop: 96, paddingTop: 16 }}>
          <div className="faq">
            <Reveal>
              <h2 className="heading-4">Perguntas frequentes</h2>
            </Reveal>
            <Reveal delay={80}>
              <Faq items={faqs} />
            </Reveal>
          </div>
        </section>

        {/* Closing */}
        <section className="closing wrap">
          <Reveal>
            <h2 className="heading-3">Crie a sua primeira campanha</h2>
            <p className="body-3">
              Conecte o Instagram, escolha um post e escreva a sua primeira
              resposta.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary btn-lg button-md" href="/login">
                Começar agora <ArrowUpRightIcon />
              </Link>
            </div>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
