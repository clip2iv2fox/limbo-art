<template>
  <n-card class="artwork-card" :bordered="false">
    <div class="artwork-image-container">
      <img 
        :src="artwork.image" 
        :alt="artwork.title"
        class="artwork-image"
        :class="{ 'portrait': isPortrait }"
        ref="imageRef"
        @load="checkImageOrientation"
      />
    </div>
    
    <div class="artwork-info">
      <h3 class="artwork-title">{{ artwork.title }}</h3>
      <p class="artwork-price">{{ formatPrice(artwork.price) }}</p>
      <p class="artwork-materials">{{ artwork.materials }}</p>
      <p class="artwork-artist">{{ artwork.artist }}</p>
    </div>
  </n-card>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { NCard } from 'naive-ui'

const props = defineProps({
  artwork: {
    type: Object,
    required: true,
    validator: (value) => {
      return (
        typeof value.image === 'string' &&
        typeof value.title === 'string' &&
        typeof value.price === 'number' &&
        typeof value.materials === 'string' &&
        typeof value.artist === 'string'
      )
    }
  }
})

const imageRef = ref(null)
const isPortrait = ref(false)

// Проверка ориентации изображения
const checkImageOrientation = () => {
  if (imageRef.value) {
    const img = imageRef.value
    isPortrait.value = img.naturalHeight > img.naturalWidth
  }
}

// Форматирование цены
const formatPrice = (price) => {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price).replace('₽', 'руб.')
}

// Проверяем ориентацию при монтировании, если изображение уже загружено
onMounted(() => {
  if (imageRef.value && imageRef.value.complete) {
    checkImageOrientation()
  }
})
</script>

<style scoped>
.artwork-card {
  width: 100%;
  height: calc(100vh - 90px);
  max-width: 500px;
  margin: 0 auto;
  padding: 0;
  background: transparent;
  display: flex;
  flex-direction: column;
}

.artwork-image-container {
  flex: 1;
  min-height: 0; /* Важно для flex-контейнера */
  margin-bottom: 16px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.artwork-image {
  display: block;
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  transition: transform 0.3s ease;
}

/* Для портретных изображений (высота > ширины) */
.artwork-image.portrait {
  max-height: 100%;
  max-width: 100%;
}

.artwork-image:hover {
  transform: scale(1.02);
}

.artwork-info {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding: 0 4px;
}

.artwork-title {
  font-size: 20px;
  font-weight: 700;
  color: #000000;
  margin: 0;
  line-height: 1.3;
  font-family: Helvetica, Arial, sans-serif;
}

.artwork-price {
  font-size: 18px;
  font-weight: 400;
  color: #000000;
  margin: 0;
  line-height: 1.4;
  font-family: Helvetica, Arial, sans-serif;
}

.artwork-materials {
  font-size: 16px;
  color: #666666;
  margin: 0;
  line-height: 1.5;
  font-family: Helvetica, Arial, sans-serif;
}

.artwork-artist {
  font-size: 16px;
  color: #666666;
  margin: 0;
  line-height: 1.5;
  font-family: Helvetica, Arial, sans-serif;
}

/* Стили для карточки Naive UI */
:deep(.n-card) {
  background: transparent !important;
  height: 100%;
}

:deep(.n-card__content) {
  padding: 0 !important;
  height: 100%;
  display: flex;
  flex-direction: column;
}

/* Адаптация для мобильных */
@media (max-width: 768px) {
  .artwork-card {
    height: calc(100vh - 80px);
    max-width: 350px;
  }
}

@media (max-width: 375px) {
  .artwork-card {
    height: calc(100vh - 70px);
    max-width: 280px;
  }

  .artwork-title {
    font-size: 18px;
  }
  
  .artwork-price {
    font-size: 16px;
  }
  
  .artwork-materials,
  .artwork-artist {
    font-size: 14px;
  }
}
</style>