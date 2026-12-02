import Link from "next/link";
import type { ReactNode } from "react";
import { geist, inter } from "./font";
import { LogoMark } from "./logo";
import { SiteNav, type NavLink } from "./nav";
import "@/app/site.css";

export const siteClass = `site ${geist.className} ${inter.variable}`;

export async function SiteHeader({ active }: { active?: string }) {
  const links: NavLink[] = [
    { label: "Como funciona", href: "/#how" },
    { label: "Recursos", href: "/#features" },
    { label: "Modelos", href: "/templates", current: active === "templates" },
    { label: "Perguntas", href: "/#faq" },
  ];
  return <SiteNav links={links} />;
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <Link href="/" className="wordmark">
              <LogoMark className="wordmark-mark" />
              <span>W3Insta</span>
            </Link>
            <p className="caption-5">
              Automação de comentários e DMs do Instagram.
            </p>
          </div>
          <nav className="footer-cols" aria-label="Navegação do rodapé">
            <div className="footer-col">
              <h4>Produto</h4>
              <Link href="/#how">Como funciona</Link>
              <Link href="/templates">Modelos</Link>
              <Link href="/login">Entrar</Link>
            </div>
            <div className="footer-col">
              <h4>Legal</h4>
              <Link href="/privacy">Privacidade</Link>
              <Link href="/terms">Termos</Link>
              <Link href="/data-deletion">Exclusão de dados</Link>
            </div>
          </nav>
        </div>
        <div className="footer-bottom caption-5">
          <span>© {new Date().getFullYear()} W3Insta · W3PD</span>
        </div>
      </div>
    </footer>
  );
}

export function SitePage({
  children,
  active,
}: {
  children: ReactNode;
  active?: string;
}) {
  return (
    <div className={siteClass}>
      <a className="skip button-sm" href="#main">
        Pular para o conteúdo
      </a>
      <SiteHeader active={active} />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  );
}
