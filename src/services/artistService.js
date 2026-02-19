// Импортируем JSON данные
import artistsData from '@/data/artists.json'
import fallbackImage from '@/assets/images/limbo.png'

const images = import.meta.glob('@/assets/images/**/*.{png,jpg,jpeg,gif,svg,webp,PNG,JPG}', {
  eager: true // eager: true для синхронной загрузки
})

function getImageUrl(path) {
  if (!path) return fallbackImage
  
  // Формируем ключ для поиска в images
  const imagePath = `/src/assets/images/${path}`
  
  // Ищем изображение в предзагруженных
  const imageModule = images[imagePath]
  
  if (imageModule) {
    return imageModule.default
  }
  
  console.warn(`Image not found: ${path}`)
  return fallbackImage
}

class ArtistService {
  constructor() {
    this.artists = artistsData.artists
  }

  // Получить всех художников с полными данными
  getAllArtists() {
    return this.artists.map(artist => ({
      ...artist,
      portrait: getImageUrl(artist.portrait),
      works: artist.works.map(work => ({
        ...work,
        image: getImageUrl(work.image)
      }))
    }))
  }

  // Получить всех художников для карусели (сокращенная версия)
  getAllArtistsForCarousel() {
    return this.artists.map(artist => ({
      id: artist.id,
      slug: artist.slug,
      name: artist.name,
      image: getImageUrl(artist.portrait),
      bio: this.getShortBio(artist.artistStatement)
    }))
  }

  // Получить все работы всех художников для карусели
  getAllWorksForCarousel() {
    const allWorks = []
    this.artists.forEach(artist => {
      artist.works.forEach(work => {
        allWorks.push({
          id: work.id,
          slug: work.slug,
          title: work.title,
          image: getImageUrl(work.image),
          price: work.price,
          materials: work.technique,
          artist: artist.name,
          artistId: artist.id,
          artistSlug: artist.slug
        })
      })
    })
    return allWorks
  }

  // Получить художника по slug с полными данными и правильными путями к изображениям
  getArtistBySlug(slug) {
    const artist = this.artists.find(a => a.slug === slug)
    if (!artist) return null
    
    return {
      ...artist,
      portrait: getImageUrl(artist.portrait),
      works: artist.works.map(work => ({
        ...work,
        image: getImageUrl(work.image)
      }))
    }
  }

  // Получить работу по slug
  getWorkBySlug(slug) {
    for (const artist of this.artists) {
      const work = artist.works.find(w => w.slug === slug)
      if (work) {
        return {
          ...work,
          image: getImageUrl(work.image),
          artistName: artist.name,
          artistSlug: artist.slug,
          telegram: artist.telegram,
          artistPortrait: getImageUrl(artist.portrait)
        }
      }
    }
    return null
  }

  getShortBio(statement) {
    if (!statement) return ''
    
    const paragraphs = statement.split('\n\n')
    
    const firstParagraph = paragraphs[0]
    
    const lines = firstParagraph.split('\n')
    
    const firstFiveLines = lines.slice(0, 5).join('\n')
    
    if (lines.length <= 5 && paragraphs.length === 1) {
      return firstFiveLines
    }
    return firstFiveLines + '...'
  }
}

export default new ArtistService()