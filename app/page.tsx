// Página inicial. Cada seção é um arquivo em components/landing:
// para tirar uma ou mudar a ordem, mexa só na lista abaixo.

import type { Metadata } from 'next'
import { AppDaEscola } from '@/components/landing/app-da-escola'
import { Aulas } from '@/components/landing/aulas'
import { Avaliacoes } from '@/components/landing/avaliacoes'
import { BarraWhatsApp } from '@/components/landing/barra-whatsapp'
import { Cabecalho } from '@/components/landing/cabecalho'
import { DadosParaOGoogle } from '@/components/landing/dados-para-o-google'
import { Duvidas } from '@/components/landing/duvidas'
import { Endereco } from '@/components/landing/endereco'
import { FaixaMatriculas } from '@/components/landing/faixa-matriculas'
import { Inicio } from '@/components/landing/inicio'
import { Instrumentos } from '@/components/landing/instrumentos'
import { Recital } from '@/components/landing/recital'
import { Rodape } from '@/components/landing/rodape'

export const metadata: Metadata = { alternates: { canonical: '/' } }

// Refaz a página uma vez por dia, para os avisos de matrícula sumirem na data certa (ver lib/escola.ts)
export const revalidate = 86400

export default function Page() {
  return (
    <div className="min-h-screen bg-marfim text-ebano">
      <DadosParaOGoogle />
      <FaixaMatriculas />
      <Cabecalho />
      <main>
        <Inicio />
        <Instrumentos />
        <Avaliacoes />
        <Aulas />
        <Recital />
        <AppDaEscola />
        <Endereco />
        <Duvidas />
      </main>
      <Rodape />
      <BarraWhatsApp />
    </div>
  )
}
