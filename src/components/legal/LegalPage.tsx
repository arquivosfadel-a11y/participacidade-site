import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

// Layout comum das páginas legais (Política de Privacidade, Termos de Uso e
// Exclusão de conta), com a mesma paleta de src/app/page.tsx.
export const C = {
  yellow: "#F5A623",
  green: "#8DC63F",
  dark: "#2D2D2D",
  hero: "#1A1A2E",
  bg: "#FAFAFA",
  white: "#FFFFFF",
  muted: "#6B7280",
} as const;

function SimpleHeader() {
  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{ background: `${C.white}F5`, backdropFilter: "blur(12px)", borderColor: "rgba(45,45,45,0.08)" }}
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex-shrink-0">
          <Image
            src="/logoparticipa2.png"
            alt="Participa Cidade"
            width={160}
            height={48}
            className="h-9 w-auto object-contain"
            priority
          />
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold cursor-pointer transition-colors"
          style={{ color: C.dark }}
        >
          <ArrowLeft size={15} />
          Voltar ao site
        </Link>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="py-10 border-t" style={{ background: C.hero, borderColor: "rgba(255,255,255,0.06)" }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
          <Image
            src="/logoparticipa2.png"
            alt="Participa Cidade"
            width={140}
            height={42}
            className="h-9 w-auto object-contain"
          />
          <p className="text-sm text-center" style={{ color: "rgba(255,255,255,0.35)" }}>
            Desenvolvido por{" "}
            <a
              href="https://www.vetechsystems.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors cursor-pointer"
              style={{ color: "rgba(255,255,255,0.6)" }}
            >
              VETech Systems
            </a>{" "}
            · © 2026 Todos os direitos reservados
          </p>
          <div className="flex flex-wrap justify-center gap-5 text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
            <Link href="/politica-de-privacidade" className="hover:text-white/60 transition-colors cursor-pointer">
              Política de Privacidade
            </Link>
            <Link href="/termos-de-uso" className="hover:text-white/60 transition-colors cursor-pointer">
              Termos de Uso
            </Link>
            <Link href="/excluir-conta" className="hover:text-white/60 transition-colors cursor-pointer">
              Excluir conta
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="text-2xl sm:text-3xl font-black mt-14 mb-5 pb-3 border-b first:mt-0"
      style={{ color: C.dark, borderColor: "rgba(45,45,45,0.08)" }}
    >
      {children}
    </h2>
  );
}

export function H3({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-lg sm:text-xl font-bold mt-8 mb-3" style={{ color: C.dark }}>
      {children}
    </h3>
  );
}

export function P({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-base leading-relaxed mb-4" style={{ color: C.muted }}>
      {children}
    </p>
  );
}

export function UL({ children }: { children: React.ReactNode }) {
  return <ul className="space-y-2.5 mb-6">{children}</ul>;
}

export function LI({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-base leading-relaxed" style={{ color: C.muted }}>
      <span className="mt-2.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: C.yellow }} />
      <span>{children}</span>
    </li>
  );
}

export function Strong({ children }: { children: React.ReactNode }) {
  return <strong style={{ color: C.dark, fontWeight: 700 }}>{children}</strong>;
}

// Tabela simples de duas ou mais colunas.
export function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="overflow-x-auto mb-6 rounded-2xl border" style={{ borderColor: "rgba(45,45,45,0.08)" }}>
      <table className="w-full text-sm">
        <thead style={{ background: `${C.yellow}12` }}>
          <tr>
            {head.map((h) => (
              <th key={h} className="text-left font-bold px-4 py-3" style={{ color: C.dark }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t align-top" style={{ borderColor: "rgba(45,45,45,0.06)" }}>
              {r.map((cell, j) => (
                <td key={j} className="px-4 py-3 leading-relaxed" style={{ color: C.muted }}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Caixa de destaque (contato, aviso).
export function Box({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl p-5 sm:p-6 my-6" style={{ background: `${C.yellow}0E`, border: `1px solid ${C.yellow}30` }}>
      {children}
    </div>
  );
}

export default function LegalPage({
  eyebrow,
  title,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <SimpleHeader />
      <main style={{ background: C.bg }} className="min-h-screen">
        <div className="py-16 sm:py-20" style={{ background: C.white }}>
          <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
            <div className="inline-flex items-center gap-2.5 mb-6">
              <div className="h-px w-8" style={{ background: C.yellow }} />
              <span className="text-xs font-bold tracking-[0.2em] uppercase" style={{ color: C.yellow }}>
                {eyebrow}
              </span>
              <div className="h-px w-8" style={{ background: C.yellow }} />
            </div>
            <h1 className="font-black leading-tight" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: C.dark }}>
              {title}
            </h1>
            <p className="text-base mt-4" style={{ color: C.muted }}>
              Última atualização: <Strong>{updated}</Strong>
            </p>
          </div>
        </div>
        <article className="max-w-4xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
          <div
            className="rounded-3xl p-7 sm:p-12"
            style={{ background: C.white, boxShadow: "0 4px 32px rgba(0,0,0,0.05)", border: "1px solid rgba(45,45,45,0.06)" }}
          >
            {children}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
