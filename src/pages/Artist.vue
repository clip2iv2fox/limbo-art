<template>
  <SectionTitle :title="`← ${artist?.name || ''}`" to="/" />
  <div class="page artist">
    <!-- Заголовок с именем художника и ссылкой назад -->
    
    <div v-if="artist" class="artist-content">
      <!-- Фото художника -->
      <div class="artist-photo-container">
        <img 
          :src="artist.portrait" 
          :alt="artist.name"
          class="artist-photo"
        />
      </div>
      
      <!-- Социальные ссылки -->
      <div class="artist-social">
        <a 
          v-if="artist.telegram" 
          :href="`https://t.me/${artist.telegram.replace('@', '')}`" 
          target="_blank"
          rel="noopener noreferrer"
          class="social-link telegram"
        >
          telegram
        </a>
        <span v-else class="social-placeholder"></span>
        
        <a 
          v-if="artist.instagram" 
          :href="`${artist.instagram}`" 
          target="_blank"
          rel="noopener noreferrer"
          class="social-link instagram"
        >
          inst*
        </a>
        <span v-else class="social-placeholder"></span>
      </div>
      
      <!-- Artist statement -->
      <div class="artist-statement">
        <p>{{ artist.artistStatement }}</p>
      </div>
      
      <!-- Разделитель -->
      <div class="works-divider"></div>
      
      <!-- Заголовок работ -->
      <h2 class="works-title">РАБОТЫ</h2>
      
      <!-- Сетка с работами художника -->
      <div class="works-grid">
        <div 
          v-for="work in artist.works" 
          :key="work.id"
          class="work-item"
          @click="goToWorkPage(work)"
        >
          <ArtworkCard :artwork="formatWorkForCard(work)" />
        </div>
      </div>
    </div>
    
    <!-- Состояние загрузки -->
    <div v-else class="loading">
      Загрузка...
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SectionTitle from "@/components/SectionTitle.vue"
import ArtworkCard from "@/components/ArtworkCard.vue"
import artistService from '@/services/artistService'

const route = useRoute()
const router = useRouter()
const artist = ref(null)

// Загрузка данных художника
onMounted(() => {
  const artistSlug = route.params.id
  console.log(artistSlug)
  artist.value = artistService.getArtistBySlug(artistSlug)
  console.log('Loaded artist:', artist.value)
})

// Форматирование работы для карточки
const formatWorkForCard = (work) => {
  return {
    id: work.id,
    slug: work.slug,
    title: work.title,
    image: work.image,
    price: work.price,
    materials: work.technique,
    artist: artist.value.name,
    artistId: artist.value.id,
    artistSlug: artist.value.slug
  }
}

// Переход на страницу работы
const goToWorkPage = (work) => {
  router.push(`/catalog/${work.slug}`)
}
</script>

<style scoped>
.artist {
  min-height: 100vh;
}

.artist-content {
  display: flex;
  flex-direction: column;
  gap: 30px;
  margin-top: 30px;
}

/* Фото художника */
.artist-photo-container {
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  overflow: hidden;
  border-radius: 4px;
}

.artist-photo {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
}

/* Социальные ссылки */
.artist-social {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  font-family: Helvetica, Arial, sans-serif;
  font-size: 16px;
  color: #666666;
}

.social-link {
  color: #666666;
  transition: color 0.3s ease;
  cursor: pointer;
}

.social-link:hover {
  color: #000000;
}

.social-placeholder {
  width: 100px; /* Для сохранения пространства между ссылками */
}

/* Artist statement */
.artist-statement {
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  font-family: Helvetica, Arial, sans-serif;
  font-size: 18px;
  line-height: 1.6;
  color: #333333;
  white-space: pre-line;
}

.artist-statement p {
  margin: 0;
}

/* Разделитель */
.works-divider {
  width: 100%;
  height: 2px;
  background-color: #000000;
  margin: 20px 0;
}

/* Заголовок работ */
.works-title {
  font-size: 24px;
  font-weight: 700;
  color: #000000;
  margin: 0 0 20px 0;
  font-family: Helvetica, Arial, sans-serif;
}

/* Сетка работ */
.works-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
  justify-items: center;
  margin-bottom: 40px;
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

/* Предупреждение об Instagram */
.instagram-warning {
  font-size: 12px;
  color: #999999;
  text-align: center;
  margin: 40px 0 20px;
  font-family: Helvetica, Arial, sans-serif;
  line-height: 1.4;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

.loading {
  text-align: center;
  font-size: 18px;
  color: #666;
  font-family: Helvetica, Arial, sans-serif;
  margin-top: 50px;
}

/* Адаптация для мобильных */
@media (max-width: 768px) {
  .artist {
    padding: 15px;
  }
  
  .artist-statement {
    font-size: 16px;
  }
  
  .works-title {
    font-size: 20px;
  }
  
  .works-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 20px;
  }
  
  .artist-social {
    font-size: 14px;
  }
}

@media (max-width: 375px) {
  .artist {
    padding: 10px;
  }
  
  .artist-statement {
    font-size: 14px;
  }
  
  .works-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  
  .instagram-warning {
    font-size: 10px;
    margin: 30px 0 15px;
  }
  
  .artist-social {
    flex-direction: column;
    gap: 10px;
    align-items: flex-start;
  }
  
  .social-placeholder {
    display: none;
  }
}
</style>