export interface HeroSlide {
  id: string
  titleLines: string[]
  description: string
  image: string
}

export function useHeroSlides() {
  const slides: HeroSlide[] = [
    {
      id: 'hero1',
      titleLines: ['Nowoczesna aranżacja', 'Twojego ogrodu'],
      description: 'Marka GiardDesign to wieloletnie doświadczenie i wysoka estetyka realizacji. Oferujemy kompleksowy zakres usług z indywidualnym podejściem do każdego projektu.',
      image: '/images/hero/hero1.webp',
    },
    {
      id: 'hero2',
      titleLines: ['Ponadczasowa Harmonia', 'w zgodzie z naturą'],
      description: 'Tworzymy unikalne przestrzenie, które łączą funkcjonalność z pięknem. Zadbamy o każdy detal, aby Twój ogród stał się prawdziwą oazą spokoju i relaksu.',
      image: '/images/hero/hero2.webp',
    },
    {
      id: 'hero3',
      titleLines: ['Piękno,', 'które trwa przez lata'],
      description: 'Od koncepcji aż po realizację – nasz zespół specjalistów przekształci Twoją wizję w rzeczywistość. Zaufaj ekspertom od nowoczesnej architektury krajobrazu.',
      image: '/images/hero/hero3.webp',
    },
  ]

  return { slides }
}
