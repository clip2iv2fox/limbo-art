<template>
  <div class="app">
    <div class="phone-container">
      <!-- Основной контент -->
      <main class="main-content" :class="{ 'no-header': isHomePage }">
        <router-view />
      </main>

      <!-- Предупреждение об Instagram -->
      <div class="instagram-warning" >
        * Instagram принадлежит компании Meta, признанной экстремистской организацией и запрещенной на территории РФ
      </div>
      <!-- Футер -->
      <footer class="footer">
        <div v-if="isHomePage" class="footer-content home-footer">
          <div class="footer-section">
            <h4>CONTACTS</h4>
            <p class="text-small">
              <a 
                :href="instagramLinks.izvekov" 
                target="_blank" 
                rel="noopener noreferrer"
                class="instagram-link"
              >
                ИЗВЕКОВ ИВАН
              </a>
            </p>
            <p class="text-small">
              <a 
                :href="instagramLinks.kravchenko" 
                target="_blank" 
                rel="noopener noreferrer"
                class="instagram-link"
              >
                АННА КРАВЧЕНКО
              </a>
            </p>
            <p class="text-small">
              <a 
                :href="instagramLinks.shavaleev" 
                target="_blank" 
                rel="noopener noreferrer"
                class="instagram-link"
              >
                РУСЛАН ШАВАЛЕЕВ
              </a>
            </p>
            <p class="text-small">
              <a 
                :href="instagramLinks.andreySoul" 
                target="_blank" 
                rel="noopener noreferrer"
                class="instagram-link"
              >
                ANDREY SOUL
              </a>
            </p>
            <p class="text-small">
              <a 
                :href="instagramLinks.yavorsky" 
                target="_blank" 
                rel="noopener noreferrer"
                class="instagram-link"
              >
                МАРК ЯВОРСКИЙ
              </a>
            </p>
            <p class="text-small">
              <a 
                :href="instagramLinks.borodina" 
                target="_blank" 
                rel="noopener noreferrer"
                class="instagram-link"
              >
                КАТО БОРОДИНА
              </a>
            </p>
          </div>

          <div class="footer-section">
            <h4>LOCATION</h4>
            <p class="text-small">fabula hq</p>
            <p class="text-small">Самокатная 4с1</p>
            <p class="text-small">19.02.2026 - 19:00</p>
          </div>

          <div class="footer-section">
            <p class="text-small instagram">@ IZVEKOV</p>
          </div>
        </div>
        
        <!-- Бегущая строка LIMBO с бесконечной прокруткой -->
        <router-link to="/">
          <div class="marquee-container">
            <div class="marquee-content">
              <!-- Дублируем текст много раз для плавной бесконечной прокрутки -->
              <div class="marquee-text">LIMBO</div>
              <div class="marquee-text">LIMBO</div>
              <div class="marquee-text">LIMBO</div>
              <div class="marquee-text">LIMBO</div>
              <div class="marquee-text">LIMBO</div>
              <div class="marquee-text">LIMBO</div>
              <div class="marquee-text">LIMBO</div>
              <div class="marquee-text">LIMBO</div>
              <div class="marquee-text">LIMBO</div>
              <div class="marquee-text">LIMBO</div>
              <div class="marquee-text">LIMBO</div>
              <div class="marquee-text">LIMBO</div>
              <div class="marquee-text">LIMBO</div>
              <div class="marquee-text">LIMBO</div>
              <div class="marquee-text">LIMBO</div>
              <div class="marquee-text">LIMBO</div>
              <div class="marquee-text">LIMBO</div>
              <div class="marquee-text">LIMBO</div>
              <div class="marquee-text">LIMBO</div>
              <div class="marquee-text">LIMBO</div>
              <div class="marquee-text">LIMBO</div>
              <div class="marquee-text">LIMBO</div>
            </div>
          </div>
        </router-link>
      </footer>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const pageTitle = ref('Выставка')

const isHomePage = computed(() => route.path === '/')

// Instagram ссылки для футера
const instagramLinks = {
  izvekov: 'https://www.instagram.com/izvekov.iv?igsh=MWZyb3ExZXE1NDNzZw==',
  kravchenko: 'https://www.instagram.com/annakravchenkophoto?igsh=YmJtamt2OHptZWRq&utm_source=qr',
  shavaleev: 'https://www.instagram.com/shavaleev?igsh=MXg4eWFmeXpwbDkwZg==',
  andreySoul: 'https://www.instagram.com/andrey__soul?igsh=cTVvb3o1enJwZWsw',
  yavorsky: 'https://www.instagram.com/markyavorsky?igsh=anU5OTRrZGowMGo=',
  borodina: 'https://www.instagram.com/katoborodina?igsh=MTJ5bHhlOHRwc3J1Mw=='
}

// Обновление заголовка при изменении маршрута
watch(
  () => route.path,
  (newPath) => {
    const titles = {
      '/catalog': 'Каталог',
      '/artist': 'Художник',
      '/painting': 'Картина'
    }

    if (newPath === '/catalog') {
      pageTitle.value = titles['/catalog']
    } else if (newPath.startsWith('/artist')) {
      pageTitle.value = titles['/artist']
    } else if (newPath.startsWith('/painting')) {
      pageTitle.value = titles['/painting']
    }
  },
  { immediate: true }
)
</script>

<style scoped>
.app {
  display: flex;
  justify-content: center;
  min-height: 100vh;
}

.header {
  padding: var(--spacing-md);
  background-color: var(--background-color);
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 0;
  z-index: 10;
}

.back-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary-color);
}

.placeholder {
  width: 30px;
}

.placeholder.hidden {
  opacity: 0;
}

.main-content {
  flex: 1;
  padding: var(--spacing-md);
}

.main-content.no-header {
  padding: 0;
}

.footer {
  background-color: #fafafa;
  border-top: 1px solid var(--border-color);
  padding: var(--spacing-lg) var(--spacing-md);
  overflow: hidden;
}

.footer-content {
  font-family: Helvetica, Arial, sans-serif;
  color: var(--primary-color);
  margin-bottom: 10px;
}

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

.home-footer {
  display: flex;
  flex-direction: row;
  align-items: top;
  justify-content: space-between;
  gap: var(--spacing-lg);
}

.footer-section h3 {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: var(--spacing-xs);
}

.footer-section h4 {
  font-size: 12px;
  font-weight: 600;
  margin-bottom: var(--spacing-xs);
  color: var(--secondary-color);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.footer-section p {
  margin: 2px 0;
}

.instagram {
  font-weight: 600;
  color: var(--primary-color);
  margin-top: var(--spacing-xs);
}

.instagram-link {
  color: inherit;
  transition: opacity 0.3s ease;
  display: inline-block;
}

.instagram-link:hover {
  opacity: 0.7;
  text-decoration: underline;
}

.footer-section .text-small {
  margin: 2px 0;
}

.footer-section .text-small a {
  color: inherit;
}

/* Контейнер для бегущей строки */
.marquee-container {
  width: 100%;
  overflow: hidden;
}

.marquee-content {
  display: inline-flex;
  flex-direction: row;
  white-space: nowrap;
  animation: marquee 5s linear infinite;
  will-change: transform;
}

.marquee-text {
  font-family: Helvetica, Arial, sans-serif;
  font-size: 24px;
  font-weight: 800;
  color: #000;
  letter-spacing: 2px;
  padding: 0 20px;
}

/* Анимация для бесконечной прокрутки */
@keyframes marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.simple-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-xs) 0;
}

.footer-logo {
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 1px;
}

.footer-instagram {
  color: var(--secondary-color);
}

@media (max-width: 375px) {
  .footer {
    padding: var(--spacing-lg) var(--spacing-sm);
  }

  .home-footer {
    gap: var(--spacing-md);
  }
  
  .marquee-text {
    font-size: 20px;
  }
}
</style>