<template>
  <div class="page catalog">
    <!-- Заголовок страницы с ссылкой на главную -->
    <SectionTitle title="← КАТАЛОГ" to="/" />
    
    <!-- Перебираем всех художников -->
    <div 
      v-for="artist in artists" 
      :key="artist.id" 
      class="artist-section"
    >
      <!-- Черная линия над именем художника -->
      <div class="artist-divider"></div>
      
      <!-- Имя художника как заголовок со ссылкой -->
      <div class="artist-header">
        <SectionTitle 
          :title="artist.name + ' →'" 
          :to="`/artist/${artist.slug}`"
          class="artist-title"
        />
      </div>
      
      <!-- Сетка с работами художника -->
      <div class="works-grid">
        <div 
          v-for="work in getArtistWorks(artist.id)" 
          :key="work.id"
          class="work-item"
          @click="goToWorkPage(work)"
        >
          <ArtworkCard :artwork="work" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import SectionTitle from "@/components/SectionTitle.vue"
import ArtworkCard from "@/components/ArtworkCard.vue"
import artistService from '@/services/artistService'

const router = useRouter()
const artists = ref([])
const worksByArtist = ref({})

// Загрузка данных
onMounted(() => {
  // Получаем всех художников
  artists.value = artistService.getAllArtists()
  
  // Группируем работы по художникам
  artists.value.forEach(artist => {
    worksByArtist.value[artist.id] = artist.works.map(work => ({
      id: work.id,
      slug: work.slug,
      title: work.title,
      image: work.image,
      price: work.price,
      materials: work.technique,
      artist: artist.name,
      artistId: artist.id,
      artistSlug: artist.slug
    }))
  })
})

// Получить работы художника по его ID
const getArtistWorks = (artistId) => {
  return worksByArtist.value[artistId] || []
}

// Переход на страницу работы
const goToWorkPage = (work) => {
  router.push(`/catalog/${work.slug}`)
}
</script>

<style scoped>
.catalog {
  min-height: 200px;
  margin: 0 auto;
}

.artist-section {
  margin-bottom: 60px;
}

.artist-divider {
  width: 100%;
  height: 2px;
  background-color: #000;
  margin-bottom: 20px;
}

.artist-header {
  margin-bottom: 30px;
}

.artist-title {
  font-size: 24px;
  font-weight: 700;
  text-transform: uppercase;
}

.works-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
  justify-items: center;
}

.work-item {
  width: 100%;
  max-width: 400px;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.work-item:hover {
  transform: translateY(-5px);
}

/* Адаптация для мобильных */
@media (max-width: 768px) {
  
  .works-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 20px;
  }
  
  .artist-title {
    font-size: 20px;
  }
}

@media (max-width: 375px) {
  .catalog {
    padding: 10px;
  }
  
  .works-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  
  .artist-section {
    margin-bottom: 40px;
  }
}
</style>