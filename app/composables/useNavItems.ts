export interface NavOfferItem {
  label: string
  to: string
  icon: string
}

export interface NavLinkItem {
  label: string
  to: string
}

export const useNavItems = () => {
  const offerItems: NavOfferItem[] = [
    { label: 'Projektowanie wnętrz', to: '/', icon: 'i-heroicons-home-modern' },
    { label: 'Aranżacja przestrzeni', to: '/', icon: 'i-heroicons-swatch' },
    { label: 'Nadzór autorski', to: '/', icon: 'i-heroicons-clipboard-document-check' },
  ]

  const navLinks: NavLinkItem[] = [
    { label: 'O firmie', to: '/' },
    { label: 'Realizacje', to: '/' },
    { label: 'Kontakt', to: '/' },
  ]

  return { offerItems, navLinks }
}
