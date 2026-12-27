import { escola } from '@/lib/escola'
import { instrumentos, linkDoInstrumento } from '@/lib/instrumentos'

// Os dados da escola num formato que o Google lê (schema.org). Não aparecem na página.
// Nome, endereço, telefone e horário têm de ser os mesmos do Perfil da Empresa no Google.
export function DadosParaOGoogle() {
  const dados = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'EducationalOrganization'],
    '@id': `${escola.site}/#escola`,
    name: 'Pianíssima',
    alternateName: escola.google.nome,
    description: 'Escola de música em Campo Grande - MS, com aulas individuais na escola e online.',
    url: escola.site,
    logo: `${escola.site}/apple-icon.png`,
    image: [`${escola.site}/og.jpg`, `${escola.site}/fotos/turma.jpg`, `${escola.site}/fotos/professores.jpg`],
    telephone: `+${escola.whatsapp}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${escola.rua} - ${escola.bairro}`,
      addressLocality: 'Campo Grande',
      addressRegion: 'MS',
      postalCode: escola.cep,
      addressCountry: 'BR',
    },
    geo: { '@type': 'GeoCoordinates', ...escola.google.coordenadas },
    hasMap: escola.google.perfil,
    areaServed: { '@type': 'City', name: 'Campo Grande' },
    openingHoursSpecification: escola.google.horarios.map(({ dias, abre, fecha }) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: dias,
      opens: abre,
      closes: fecha,
    })),
    makesOffer: instrumentos.map((instrumento) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: `Aulas de ${instrumento.nome}`,
        url: escola.site + linkDoInstrumento(instrumento),
      },
    })),
  }

  return (
    <script
      type="application/ld+json"
      // `<` escapado: nenhum texto daqui consegue fechar a etiqueta do script
      dangerouslySetInnerHTML={{ __html: JSON.stringify(dados).replace(/</g, '\\u003c') }}
    />
  )
}
