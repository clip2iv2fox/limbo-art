<template>
  <div class="home">
    <!-- Фиксированная надпись LIMBO -->
    <div class="fixed-logo">LIMBO</div>

    <!-- Первый блок - полноэкранное изображение -->
    <div class="fullscreen-image">
      <img
        :src="posterImage"
        alt="Выставка Limbo"
        class="poster-image"
        ref="posterImageRef"
      />
    </div>

    <!-- Второй блок - контент после постера (плитка) -->
    <div class="content-grid">
      <SectionTitle title="РАЗВЕСКА" />

      <div class="grid-area">
        <div class="grid-item stats-item">
          <div class="stats-section">
            <router-link to="/artist/ivan-izvekov" class="stat-number">1</router-link>
            <router-link to="/catalog/goodbye-horses-1" class="stat-number">2</router-link>
            <router-link to="/catalog/tverdyj-predmet-1" class="stat-number">3</router-link>
            <router-link to="/catalog/semenov" class="stat-number">4</router-link>
            <router-link to="/catalog/galushkina" class="stat-number">5</router-link>
            <router-link to="/catalog/kim" class="stat-number">6</router-link>
            <router-link to="/catalog/gosha" class="stat-number">7</router-link>
          </div>
        </div>

        <!-- Изображение по центру -->
        <div class="grid-item location-item">
          <img :src="locationImage" alt="Location" class="location-img" />
        </div>

        <!-- Второй блок с цифрами 9-15 -->
        <div class="grid-item stats-item">
          <div class="stats-section">
            <router-link to="/catalog/let-go" class="stat-number">8</router-link>
            <router-link to="/catalog/goodbye-horses-2" class="stat-number">9</router-link>
            <router-link to="/catalog/goodbye-horses-3" class="stat-number">10</router-link>
            <router-link to="/catalog/goodbye-horses-4" class="stat-number">11</router-link>
            <router-link to="/artist/anna-kravchenko" class="stat-number">12</router-link>
            <router-link to="/catalog/goodbye-horses-5" class="stat-number">13</router-link>
            <router-link to="/artist/mark-yavorsky" class="stat-number">14𝄞</router-link>
          </div>
        </div>
      </div>
    </div>

    <!-- Блок с текстом о выставке -->
    <div class="exhibition-area">
      <div class="about-ex">
      <SectionTitle title="О ВЫСТАВКЕ" />
        <a 
          href="/@/assets/images/Limbo.pdf" 
          download="Limbo.pdf"
          class="download-button"
          title="Скачать каталог"
        >
          <span class="download-icon">↓</span>
        </a>
      </div>
      <p class="exhibition-text">{{ exhibitionText }}</p>
        <a 
                href='https://www.instagram.com/katoborodina?igsh=MTJ5bHhlOHRwc3J1Mw=='
                target="_blank" 
                rel="noopener noreferrer"
                class="link-item"
              >
              куратор Като Бородина
        </a>
    </div>

    <!-- Блок с ссылкой на каталог и каруселью работ -->
    <div class="catalog-section">
      <SectionTitle title="КАТАЛОГ →" to="/catalog" />
      
      <!-- Карусель с карточками ArtworkCard -->
      <div class="carousel-wrapper">
        <n-carousel
          v-if="works.length"
          autoplay
          draggable
          :space-between="20"
          :loop="true"
          :centered-slides="true"
          :show-dots="false"
        >
          <n-carousel-item
            v-for="work in works"
            :key="work.id"
            class="carousel-item"
            @click="goToWorkPage(work)"
          >
            <ArtworkCard :artwork="work" />
          </n-carousel-item>
        </n-carousel>
        <div v-else class="loading">Загрузка работ...</div>
      </div>
    </div>

    <!-- Блок с художниками и каруселью художников -->
    <div class="catalog-section">
      <SectionTitle title="ХУДОЖНИКИ"/>
      
      <!-- Карусель с карточками ArtistCard -->
      <div class="carousel-wrapper">
        <n-carousel
          v-if="artists.length"
          autoplay
          draggable
          :space-between="20"
          :loop="true"
          :centered-slides="true"
          :show-dots="false"
        >
          <n-carousel-item
            v-for="artist in artists"
            :key="artist.id"
            class="carousel-item"
            @click="goToArtistPage(artist)"
          >
            <ArtistCard :artist="artist" />
          </n-carousel-item>
        </n-carousel>
        <div v-else class="loading">Загрузка художников...</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { NCarousel, NCarouselItem } from 'naive-ui'
import posterImage from "@/assets/images/poster.png"
import locationImage from "@/assets/images/image.png"
import SectionTitle from "@/components/SectionTitle.vue"
import ArtworkCard from "@/components/ArtworkCard.vue"
import ArtistCard from "@/components/ArtistCard.vue"
import artistService from '@/services/artistService'

const router = useRouter()
const posterImageRef = ref(null)

// Реактивные данные
const works = ref([])
const artists = ref([])

// Текст о выставке
const exhibitionText = `Междисциплинарный проект, который исследует грани повседневности и обыденности, возникающий как реакция на изменения социальных ролей, которые происходят между людьми. Художники погружаются в рефлексию, где привычные ритуалы и паттерны подменяются новыми состояниями и формами, что выстраивает совершенно иные модели повседневности. 

Зачастую общественное поведение склоняется к определенным форматам и условной бытовой ритуалистике. Поскольку наша современность — мегаадаптивная, чрезмерно скоростная, на которую накладываются технологии, экономика, новая этика, — в этом бесконечно меняющемся сумбуре отмирают прошлые привычные сценарии. Социум уже не существует в привычных шаблонах. И вот в этой бесконечной гонке реакций художники пытаются осмыслить свое выживание в этом мире. 

Таким образом, проект не дает ответов, но предлагает интенсивное проживание момента исчезновения старого и обретение нового, фиксируя сам процесс поиска опоры.`

// Загрузка данных при монтировании компонента
onMounted(() => {
  // Получаем все работы для карусели
  works.value = artistService.getAllWorksForCarousel()
  
  // Получаем всех художников для карусели
  artists.value = artistService.getAllArtistsForCarousel()
  
  console.log('Загружено работ:', works.value.length)
  console.log('Загружено художников:', artists.value.length)
})

// Функции перехода
const goToWorkPage = (work) => {
  router.push(`/catalog/${work.id}`)
}

const goToArtistPage = (artist) => {
  router.push(`/artist/${artist.slug}`)
}
</script>

<style scoped>
.home {
  width: 100%;
  position: relative;
}

/* Фиксированная надпись LIMBO */
.fixed-logo {
  position: fixed;
  top: 24px;
  right: 20px;
  font-size: 24px;
  font-weight: 800;
  color: white;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
  z-index: 90;
  letter-spacing: 2px;
  mix-blend-mode: difference;
  pointer-events: none;
}

/* Первый блок - полноэкранное изображение */
.fullscreen-image {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  z-index: 100;
}

.poster-image {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: bottom center;
  z-index: 101;
}

.content-grid {
  display: flex;
  flex-direction: column;
  height: 100vh;
  gap: 5px;
  background: transparent;
  padding: 0;
  margin-top: 5px;
  position: relative;
  z-index: 80;
}

.grid-area {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 45px ;
  padding: 0 10px;
}

.grid-item {
  max-width: 500px;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.location-img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: contain;
}

.stats-item {
  width: 100%;
  min-height: 60px;
}

.stats-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  gap: 20px;
}

.stat-number {
  font-size: 24px;
  font-weight: 700;
  color: #000;
  position: relative;
  text-decoration: underline;
  cursor: pointer;
  text-decoration-thickness: 3px;
  text-underline-offset: 8px;
}

.link-item {
  font-size: 28px;
  font-weight: 600;
  color: #000;
  position: relative;
  text-decoration: underline;
  cursor: pointer;
  text-decoration-thickness: 2px;
  text-underline-offset: 8px;
  margin: 0px 0px 10px 20px;
}

/* Блок с текстом о выставке */
.exhibition-area {
  width: 100%;
  height: 100%;
  margin: 30px 0;
}

.about-ex{
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: baseline;
}

.about-ex{
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: baseline;
}

.exhibition-text {
  font-size: 16px;
  line-height: 1.6;
  color: #333;
  white-space: pre-line;
  font-family: Helvetica;
  margin: 20px 20px;
}

/* Секция с каталогом и каруселью */
.catalog-section {
  width: 100%;
  height: 100vh;
}

.download-button{
  padding-right: 16px;
  font-size: 32px;
    font-weight: 1000;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: #000;
    cursor: pointer;
        text-decoration: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: 8px;
}

.carousel-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: top;
  width: 100%;
  padding: 0 20px;
}

.carousel-wrapper-artists {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 0 20px;
}

.loading {
  text-align: center;
  font-size: 18px;
  color: #666;
  font-family: Helvetica, Arial, sans-serif;
}

/* Стили для карусели */
:deep(.n-carousel) {
  height: auto !important;
}

:deep(.n-carousel__slides) {
  gap: 20px;
}

:deep(.n-carousel__slide) {
  width: auto !important;
  margin-right: 0 !important;
  transition: transform 0.3s ease;
}

:deep(.n-carousel__slide:hover) {
  transform: translateY(-5px);
}

.carousel-item {
  cursor: pointer;
  width: 100% !important;
}

/* Скрываем хедер на главной странице */
:global(.header) {
  display: none;
}

/* Корректируем отступы */
:global(.main-content) {
  padding: 0 !important;
}

/* Для очень высоких экранов */
@media (min-aspect-ratio: 1/1) {
  .poster-image {
    object-position: center 90%;
  }
}

</style>