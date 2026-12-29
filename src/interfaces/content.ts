export interface NavLink {
  href: string
  label: string
}

export interface Picture {
  label: string
  src?: string
  alt?: string
}

export interface GalleryItem extends Picture {
  shape: 'feature' | 'portrait' | 'square' | 'banner'
}

export interface FlashDesign extends Picture {
  name: string
  price: string
  tilt: number
}

export interface Fact {
  title: string
  text: string
}

export interface ProcessStep {
  title: string
  text: string
}

export interface Review {
  quote: string
  author: string
}
