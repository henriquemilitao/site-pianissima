'use client'

// Botão fixo no rodapé do celular. Substitui a bolinha verde, que ficava por cima dos
// textos e do botão de play. Só aparece enquanto não há outro botão do WhatsApp por perto:
// some no início da página e no convite final.

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { LinkWhatsApp } from './link-whatsapp'

export function BarraWhatsApp() {
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    const naTela = new Set<Element>()
    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach(({ target, isIntersecting }) => (isIntersecting ? naTela.add(target) : naTela.delete(target)))
      setVisivel(naTela.size === 0)
    })
    for (const id of ['inicio', 'rodape']) {
      const secao = document.getElementById(id)
      if (secao) observador.observe(secao)
    }
    return () => observador.disconnect()
  }, [])

  return (
    <div
      inert={!visivel}
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 border-t border-linha bg-marfim/95 px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-sm transition-transform duration-300 lg:hidden',
        visivel ? 'translate-y-0' : 'translate-y-full',
      )}
    >
      <LinkWhatsApp mensagem="Olá, gostaria de saber mais sobre as aulas da Pianíssima." className="min-h-12 w-full py-2">
        Falar no WhatsApp
      </LinkWhatsApp>
    </div>
  )
}
