// Dados da escola usados na página inicial.
// Mudou telefone, endereço ou a data de início das aulas? É só aqui.

export const escola = {
  site: 'https://pianissima.com.br',
  telefone: '67 98104-7995',
  whatsapp: '5567981047995',
  rua: 'R. Rio Brilhante, 331',
  bairro: 'Vila São Jorge da Lagoa',
  cidade: 'Campo Grande - MS',
  cep: '79095-071',
  // O app dos alunos e professores: pelo navegador e, no Android, pela Google Play
  app: 'https://pianissima.expo.app',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.henrique_militao.pianissima',
  mapa:
    'https://www.google.com/maps/dir/?api=1&destination=' +
    encodeURIComponent('Pianíssima Aqui Tem Música, R. Rio Brilhante, 331, Campo Grande - MS'),
  // O Perfil da Empresa no Google (o que aparece no mapa). Mudou lá, mude aqui.
  google: {
    nome: 'Pianíssima Aqui Tem Música',
    nota: '5,0',
    perfil: 'https://www.google.com/maps/search/?api=1&query=Pian%C3%ADssima&query_place_id=ChIJR9tDrnPlhpQRlTny0f9KHf8',
    avaliacoes: 'https://search.google.com/local/reviews?placeid=ChIJR9tDrnPlhpQRlTny0f9KHf8',
    coordenadas: { latitude: -20.5295782, longitude: -54.6641294 },
    horarios: [
      { dias: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], abre: '08:00', fecha: '20:00' },
      { dias: ['Friday'], abre: '08:00', fecha: '16:00' },
    ],
  },
}

// Até o início das aulas, a página mostra "Matrículas 2027 abertas" e a data.
// Depois disso esses avisos somem sozinhos: a página é refeita uma vez por dia
// (ver `revalidate` em app/page.tsx).
export const anoLetivo = {
  ano: 2027,
  inicio: '2027-01-11T00:00:00-04:00',
  inicioPorExtenso: '11 de janeiro',
}

export const aulasJaComecaram = () => Date.now() >= Date.parse(anoLetivo.inicio)

export const linkWhatsApp = (mensagem: string) =>
  `https://wa.me/${escola.whatsapp}?text=${encodeURIComponent(mensagem)}`
