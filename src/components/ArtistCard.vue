<template>
  <div class="artist-card">
    <div class="artist-image-container">
      <img 
        :src="artist.image" 
        :alt="artist.name"
        class="artist-image"
        :class="{ 'portrait': isPortrait }"
        ref="imageRef"
        @load="checkImageOrientation"
      />
    </div>
    
    <div class="artist-info">
      <h3 class="artist-name">{{ artist.name }}</h3>
      <p class="artist-bio">{{ artist.bio }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  artist: {
    type: Object,
    required: true,
    validator: (value) => {
      return (
        typeof value.image === 'string' &&
        typeof value.name === 'string' &&
        typeof value.bio === 'string'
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

// Проверяем ориентацию при монтировании, если изображение уже загружено
onMounted(() => {
  if (imageRef.value && imageRef.value.complete) {
    checkImageOrientation()
  }
})
</script>

<style scoped>
.artist-card {
  width: 100%;
  height: calc(100vh - 90px);
  max-width: 500px;
  margin: 0 auto;
  background: transparent;
  display: flex;
  flex-direction: column;
}

.artist-image-container {
  flex: 1;
  min-height: 0; /* Важно для flex-контейнера */
  margin-bottom: 16px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.artist-image {
  display: block;
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  transition: transform 0.3s ease;
}

/* Для портретных изображений (высота > ширины) */
.artist-image.portrait {
  max-height: 100%;
  max-width: 100%;
}

/* Для альбомных изображений (широкие) */
.artist-image:not(.portrait) {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
}

.artist-image:hover {
  transform: scale(1.02);
}

.artist-info {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding: 0 4px;
}

.artist-name {
  font-size: 20px;
  font-weight: 700;
  color: #000000;
  margin: 0;
  line-height: 1.3;
  font-family: Helvetica, Arial, sans-serif;
}

.artist-bio {
  font-size: 16px;
  color: #666666;
  margin: 0;
  line-height: 1.5;
  font-family: Helvetica, Arial, sans-serif;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Адаптация для мобильных */
@media (max-width: 768px) {
  .artist-card {
    height: calc(100vh - 80px);
    max-width: 350px;
  }
}

@media (max-width: 375px) {
  .artist-card {
    height: calc(100vh - 70px);
    max-width: 280px;
  }

  .artist-name {
    font-size: 18px;
  }
  
  .artist-bio {
    font-size: 14px;
  }
}
</style>