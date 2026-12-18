import urban from '../../assets/adiclub/urban-sneakers.webp'
import runner from '../../assets/adiclub/runner.webp'
import studio from '../../assets/adiclub/studio-sneaker.webp'
import lifestyle from '../../assets/adiclub/sportswear.webp'
const defaults = { subtitle: '', video: null, poster: null, duration: 4 }

export const shippingScene = {
  ...defaults, id: 'free-shipping', heading: 'ALWAYS', subtitle: 'free shipping', icon: 'shipping', poster: urban,
}

export const clubScenes = [
  shippingScene,
  { ...defaults, id: 'enjoy', heading: 'ENJOY', icon: 'gift', poster: runner },
  { ...defaults, id: 'swap', heading: 'SWAP', icon: 'swap', poster: studio },
  { ...defaults, id: 'access', heading: 'ACCESS', icon: 'lock', poster: lifestyle },
]

