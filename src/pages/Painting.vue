<template>
  <div class="page painting">
    <!-- Заголовок с названием работы -->
    <SectionTitle :title="`← ${work?.title || ''}`" to="/catalog" />
    
    <div v-if="work" class="painting-content">
      <!-- Фото работы -->
      <div class="painting-image-container">
        <img 
          :src="work.image" 
          :alt="work.title"
          class="painting-image"
        />
      </div>
      
      <!-- Информация о работе в две колонки -->
      <div class="painting-info">
        <!-- Левая колонка - цена -->
        <div class="info-left">
          <p class="painting-price">{{ formatPrice(work.price) }}</p>
        </div>
        
        <!-- Правая колонка - остальная информация -->
        <div class="info-right">
          <div class="info-row">
            <span class="info-label">Художник</span>
            <router-link :to="`/artist/${work.artistSlug}`" class="info-value artist-link">
              {{ work.artistName }}
            </router-link>
          </div>
          
          <div class="info-row">
            <span class="info-label">Серия</span>
            <span class="info-value">{{ work.series || '—' }}</span>
          </div>
          
          <div class="info-row">
            <span class="info-label">Год</span>
            <span class="info-value">{{ work.year }}</span>
          </div>
          
          <div class="info-row">
            <span class="info-label">Техника</span>
            <span class="info-value">{{ work.technique }}</span>
          </div>
          
          <div class="info-row">
            <span class="info-label">Размер</span>
            <span class="info-value">{{ work.size }}</span>
          </div>
        </div>
      </div>
      
      <!-- Описание работы -->
      <div class="painting-description">
        <p>{{ work.description }}</p>
      </div>
      
      <!-- Разделительная линия -->
      <div class="divider"></div>
      
      <!-- Форма заявки -->
      <div class="request-form">
        <h3 class="form-title">Оставить заявку на приобретение</h3>
        
        <form @submit.prevent="submitForm">
          <!-- ФИО (обязательное) -->
          <div class="form-group">
            <label for="fullName">ФИО *</label>
            <input 
              type="text" 
              id="fullName" 
              v-model="form.fullName"
              required
              placeholder="Иванов Иван Иванович"
            />
          </div>
          
          <!-- Телефон (обязательное) -->
          <div class="form-group">
            <label for="phone">Телефон *</label>
            <input 
              type="tel" 
              id="phone" 
              v-model="form.phone"
              required
              placeholder="+7 (999) 123-45-67"
            />
          </div>
          
          <!-- Telegram -->
          <div class="form-group">
            <label for="telegram">Telegram</label>
            <input 
              type="text" 
              id="telegram" 
              v-model="form.telegram"
              placeholder="@username"
            />
          </div>
          
          <!-- Комментарий -->
          <div class="form-group">
            <label for="comment">Комментарий</label>
            <textarea 
              id="comment" 
              v-model="form.comment"
              rows="4"
              placeholder="Ваш комментарий к заявке..."
            ></textarea>
          </div>
          
          <!-- Кнопка отправки -->
          <button type="submit" class="submit-btn" :disabled="isSubmitting">
            {{ isSubmitting ? 'Отправка...' : 'Отправить заявку' }}
          </button>
        </form>
        
        <!-- Сообщение об успешной отправке -->
        <div v-if="showSuccess" class="success-message">
          Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.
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
import { ref, reactive, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SectionTitle from "@/components/SectionTitle.vue"
import artistService from '@/services/artistService'

const route = useRoute()
const work = ref(null)
const isSubmitting = ref(false)
const showSuccess = ref(false)

// Ключ для localStorage
const STORAGE_KEY = 'user-contact-info'

// Форма заявки
const form = reactive({
  fullName: '',
  phone: '',
  telegram: '',
  comment: ''
})

// Загрузка данных из localStorage при монтировании
onMounted(() => {
  loadFormFromCache()
  loadWorkData()
})

// Загрузка данных о работе
const loadWorkData = () => {
  const workSlug = route.params.id
  console.log('Looking for work with slug:', workSlug)
  
  // Получаем работу из сервиса
  const foundWork = artistService.getWorkBySlug(workSlug)
  
  if (foundWork) {
    work.value = foundWork
    console.log('Loaded work:', work.value)
  } else {
    console.log('Work not found')
    // Можно добавить редирект на 404
  }
}

// Загрузка данных формы из localStorage
const loadFormFromCache = () => {
  const savedData = localStorage.getItem(STORAGE_KEY)
  if (savedData) {
    try {
      const parsed = JSON.parse(savedData)
      form.fullName = parsed.fullName || ''
      form.phone = parsed.phone || ''
      form.telegram = parsed.telegram || ''
      // Комментарий не сохраняем, так как он обычно разовый
    } catch (e) {
      console.error('Error loading form data:', e)
    }
  }
}

// Сохранение данных в localStorage
const saveFormToCache = () => {
  const dataToSave = {
    fullName: form.fullName,
    phone: form.telegram ? form.phone : '', // Сохраняем телефон только если есть telegram? 
    telegram: form.telegram
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave))
}

// Отправка формы
const submitForm = async () => {
  // Проверка обязательных полей
  if (!form.fullName || !form.phone) {
    alert('Пожалуйста, заполните обязательные поля (ФИО и телефон)')
    return
  }
  
  isSubmitting.value = true
  
  // Сохраняем данные в кэш
  saveFormToCache()
  
  // Подготовка данных для отправки
  const requestData = {
    workId: work.value.id,
    workTitle: work.value.title,
    artistName: work.value.artistName,
    artistUsername: work.value.artistUsername,
    price: work.value.price,
    customer: {
      fullName: form.fullName,
      phone: form.phone,
      telegram: form.telegram,
      comment: form.comment
    }
  }
  console.log('Sending request:', requestData)
  
  // Здесь будет реальная отправка на сервер
  // Сейчас просто имитируем задержку
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  // Очищаем только комментарий
  form.comment = ''
  
  isSubmitting.value = false
  showSuccess.value = true
  
  // Скрываем сообщение об успехе через 5 секунд
  setTimeout(() => {
    showSuccess.value = false
  }, 5000)
}

// Форматирование цены
const formatPrice = (price) => {
  if (!price) return 'Цена по запросу'
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price).replace('₽', 'руб.')
}

// Следим за изменениями полей для автосохранения
watch([() => form.fullName, () => form.phone, () => form.telegram], () => {
  // Автоматически сохраняем при изменении (можно добавить debounce при желании)
  saveFormToCache()
})
</script>

<style scoped>
.painting {
  min-height: 100vh;
}

.painting-content {
  display: flex;
  flex-direction: column;
  gap: 30px;
  margin-top: 30px;
}

/* Фото работы */
.painting-image-container {
  width: 100%;
  max-width: 800px;
  max-height: calc(100vh - 140px);
  margin: 0 auto;
  overflow: hidden;
  border-radius: 4px;
}

.painting-image {
  width: 100%;
  max-height: calc(100vh - 140px);
  display: block;
  object-fit: contain;
}

/* Информация о работе */
.painting-info {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 10px;
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  font-family: Helvetica, Arial, sans-serif;
}

.info-left {
  text-align: left;
}

.painting-price {
  font-size: 24px;
  font-weight: 600;
  color: #000000;
  margin: 0;
}

.info-right {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.info-row {
  display: grid;
  grid-template-columns: 100px 1fr;
  gap: 20px;
  font-size: 16px;
}

.info-label {
  color: #666666;
  font-weight: 400;
}

.info-value {
  color: #000000;
  font-weight: 400;
}

.artist-link {
  color: #000000;
}

.artist-link:hover {
  color: #666666;
  text-decoration: underline;
}

/* Описание */
.painting-description {
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  font-family: Helvetica, Arial, sans-serif;
  font-size: 16px;
  line-height: 1.6;
  color: #333333;
  white-space: pre-line;
}

.painting-description p {
  margin: 0;
}

/* Разделитель */
.divider {
  width: 100%;
  height: 2px;
  background-color: #000000;
  margin: 20px 0;
}

/* Форма заявки */
.request-form {
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  font-family: Helvetica, Arial, sans-serif;
}

.form-title {
  font-size: 20px;
  font-weight: 600;
  color: #000000;
  margin: 0 0 20px 0;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #333333;
  margin-bottom: 5px;
}

.form-group label[for$="*"]::after {
  content: " *";
  color: #ff0000;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #cccccc;
  font-size: 16px;
  font-family: Helvetica, Arial, sans-serif;
  transition: border-color 0.3s ease;
  resize: none;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #000000;
}

.form-group input[required],
.form-group textarea[required] {
  border-left: 3px solid #ff0000;
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: #999999;
  font-size: 14px;
}

.submit-btn {
  width: 100%;
  padding: 12px 20px;
  background-color: #000000;
  color: #ffffff;
  border: none;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.submit-btn:hover:not(:disabled) {
  background-color: #333333;
}

.submit-btn:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}

.success-message {
  margin-top: 20px;
  padding: 15px;
  background-color: #84bd86;
  color: white;
  text-align: center;
  font-size: 14px;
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
  .painting {
    padding: 15px;
  }
  
  .painting-info {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  
  .info-left {
    text-align: left;
  }
  
  .painting-price {
    font-size: 20px;
  }
  
  .info-row {
    grid-template-columns: 80px 1fr;
    font-size: 14px;
  }
  
  .painting-description {
    font-size: 14px;
  }
  
  .form-title {
    font-size: 18px;
  }
}

@media (max-width: 375px) {
  .painting {
    padding: 10px;
  }
  
  .info-row {
    grid-template-columns: 70px 1fr;
    gap: 10px;
    font-size: 13px;
  }
  
  .form-group input,
  .form-group textarea {
    font-size: 14px;
    padding: 8px 10px;
  }
  
  .submit-btn {
    padding: 10px 16px;
    font-size: 14px;
  }
}
</style>