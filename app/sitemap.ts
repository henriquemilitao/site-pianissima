import type { MetadataRoute } from 'next'
import { escola } from '@/lib/escola'
import { instrumentos, linkDoInstrumento } from '@/lib/instrumentos'

// Lista das páginas para o Google. /lista e /confra2026 ficam de fora de propósito.
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', ...instrumentos.map(linkDoInstrumento)].map((pagina) => ({ url: escola.site + pagina }))
}
