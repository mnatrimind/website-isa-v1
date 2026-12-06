'use client'

import Image from 'next/image'
import Container from '@/components/layout/Container'
import Button from '@/components/ui/Button'
import { REGISTER_URL, openDemoModal } from '@/lib/constants'

export default function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[90vh] flex items-center" style={{ background: 'linear-gradient(160deg, #f0f7ff 0%, #dbeafe 100%)' }}>
      <div className="absolute inset-0 overflow-hidden">
        {/* Primary blue glow — top right */}
        <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[130%]" style={{
          background: 'radial-gradient(ellipse at 65% 40%, rgba(37,99,235,0.28) 0%, rgba(37,99,235,0.10) 45%, transparent 70%)',
          filter: 'blur(56px)',
        }} />
        {/* Cyan accent — bottom left */}
        <div className="absolute -bottom-[10%] -left-[5%] w-[50%] h-[60%]" style={{
          background: 'radial-gradient(ellipse at 30% 70%, rgba(14,165,233,0.18) 0%, transparent 65%)',
          filter: 'blur(48px)',
        }} />
        {/* Subtle noise */}
        <div className="absolute inset-0 opacity-[0.025]" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
          backgroundSize: '128px 128px',
        }} />
      </div>

      <Container className="relative py-28 md:py-36 lg:py-44 lg:!max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-14 lg:gap-20 items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-white px-3 py-1.5 text-sm font-semibold text-primary shadow-sm mb-5 entrance d1">
              <span aria-hidden="true" className="flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] text-white">✓</span>
              Exclusivo para quem usa Domínio Web
            </p>
            <h1 className="font-heading text-[1.75rem] md:text-[2rem] lg:text-[2.2rem] font-extrabold leading-tight text-primary entrance d2">
              O sistema que ganha tempo para seu escritório contábil
            </h1>
            <p className="text-secondary text-base md:text-lg max-w-lg mt-6 leading-relaxed entrance d3">
              Conecte extratos bancários ao balancete contábil, identifique correspondências automaticamente e reduza drasticamente o trabalho manual. A IA chegou à sua rotina contábil.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 entrance d4">
              <a href={REGISTER_URL} className="inline-flex items-center justify-center rounded-[8px] font-medium transition-all duration-200 cursor-pointer whitespace-nowrap bg-accent text-white hover:bg-accent-hover shadow-sm hover:shadow-md px-7 py-3 text-base">
                Experimente Grátis
              </a>
              <Button variant="secondary" size="lg" onClick={() => openDemoModal()}>Fale com Especialista</Button>
            </div>
            <p className="mt-3 flex items-center gap-2 text-sm text-secondary entrance d4">
              <span aria-hidden="true" className="flex h-4 w-4 items-center justify-center rounded-full bg-green text-[10px] text-white">✓</span>
              Compatível com Domínio Web
            </p>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 entrance d5">
              {[
                { v: 'RAPIDEZ', l: 'na conciliação diária em até 99%' },
                { v: 'AGILIDADE', l: 'com menos erros e consistência entre lançamentos e saldos' },
                { v: 'CRESCIMENTO', l: 'mais escala sem aumentar custos fixos' },
              ].map(m => (
                <div key={m.l} className="min-w-0">
                  <p className="text-lg font-bold text-accent">{m.v}</p>
                  <p className="text-xs text-muted mt-0.5">{m.l}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden lg:block entrance d4">
            <Image
              src="/dashboard-screenshot.png"
              alt="Painel inicial do ISAConcilia"
              width={1901}
              height={910}
              className="h-auto w-full rounded-lg shadow-2xl shadow-black/[0.15]"
              priority
            />
          </div>
        </div>
      </Container>
    </section>
  )
}
