import { heroPhotos } from './content.js'
import { photos, photoSources } from './photos.js'

export const homeHeroSizes = '(min-width: 1000px) max(100vw, 178vh), max(100vw, 195vh)'
export const pageHeroSizes = '(min-width: 768px) 100vw, 190vw'

const firstVisitLimit = 3000
const navigationLimit = 1800

const requests = new Map()
const ready = new Set()

export const isPhotoReady = (photo) => ready.has(photo)

const preloadPhoto = (photo, sizes, priority = 'high') => {
  if (requests.has(photo)) {
    const pending = requests.get(photo)
    if (priority === 'high') pending.image.fetchPriority = 'high'
    return pending.done
  }
  const image = new Image()
  const { src, srcSet } = photoSources(photo)
  image.fetchPriority = priority
  image.sizes = sizes
  image.srcset = srcSet
  image.src = src
  const done = image.decode().then(
    () => { ready.add(photo) },
    () => { requests.delete(photo) },
  )
  requests.set(photo, { image, done })
  return done
}

let visited = false

export const heroLoader = (photo, sizes = pageHeroSizes) => async () => {
  const limit = visited ? navigationLimit : firstVisitLimit
  visited = true
  if (!ready.has(photo)) {
    await Promise.race([preloadPhoto(photo, sizes), new Promise((resolve) => setTimeout(resolve, limit))])
  }
  return null
}

export const homeLoader = heroLoader(heroPhotos[0].photo, homeHeroSizes)

export const preloadPages = async () => {
  if (navigator.connection?.saveData) return
  const pages = [photos.services, photos.memberships, photos.about, photos.contact]
  await Promise.all(pages.map((photo) => preloadPhoto(photo, pageHeroSizes, 'low')))
  await preloadPhoto(heroPhotos[0].photo, homeHeroSizes, 'low')
}
