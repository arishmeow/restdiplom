<template>
  <div id="contacts" class="booking reveal">
    <h2 class="section-title">Забронировать стол</h2>
    
    <form @submit.prevent="handleSubmit" class="booking__form">
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Имя *</label>
          <input 
            v-model="store.booking.name" 
            type="text" 
            placeholder="Ваше имя"
            :class="{ 'input--error': errors.name }"
          >
          <span v-if="errors.name" class="error-msg">{{ errors.name }}</span>
        </div>
        
        <div class="form-group">
          <label class="form-label">Телефон *</label>
          <input 
            v-model="store.booking.phone" 
            type="tel" 
            placeholder="+7 (___) ___-__-__"
            :class="{ 'input--error': errors.phone }"
          >
          <span v-if="errors.phone" class="error-msg">{{ errors.phone }}</span>
        </div>
      </div>
      
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Дата *</label>
          <input 
            v-model="store.booking.date" 
            type="date"
            :min="today"
            :class="{ 'input--error': errors.date }"
          >
          <span v-if="errors.date" class="error-msg">{{ errors.date }}</span>
        </div>
        
        <div class="form-group">
          <label class="form-label">Время *</label>
          <input 
            v-model="store.booking.time" 
            type="time"
            min="10:00"
            max="23:00"
            :class="{ 'input--error': errors.time }"
          >
          <span v-if="errors.time" class="error-msg">{{ errors.time }}</span>
        </div>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Гости *</label>
          <select v-model="store.booking.guests" :class="{ 'input--error': errors.guests }">
            <option v-for="n in 12" :key="n" :value="n">{{ n }} {{ getGuestsText(n) }}</option>
          </select>
          <span v-if="errors.guests" class="error-msg">{{ errors.guests }}</span>
        </div>
      </div>

      <div class="form-group form-group--full">
        <label class="form-label">Особые пожелания</label>
        <textarea 
          v-model="store.booking.comment"
          placeholder="Аллергии, особые случаи, пожелания по столу..."
          rows="3"
          class="form-textarea"
        ></textarea>
      </div>
      
      <button 
        type="submit" 
        class="btn btn--primary btn--full"
        :disabled="isSubmitting"
      >
        <span v-if="isSubmitting" class="btn__loading">
          <span class="spinner"></span>
          Отправка...
        </span>
        <span v-else>Отправить заявку</span>
      </button>
      
      <Transition name="success">
        <div v-if="isSuccess" class="success-message">
          <span class="success-icon">✅</span>
          <div>
            <strong>Спасибо!</strong>
            <p>Мы с вами свяжемся для подтверждения брони.</p>
          </div>
        </div>
      </Transition>
    </form>

    <!-- АДМИН-ПАНЕЛЬ -->
    <div v-if="isAdmin" class="admin-panel">
      <div class="admin-panel__header">
        <h3>📋 Панель администратора</h3>
        <div>
          <span class="admin-badge">{{ bookings.length }} заявок</span>
          <button @click="logoutAdmin" class="btn btn--small">Выйти</button>
        </div>
      </div>
      
      <div v-if="bookings.length === 0" class="admin-empty">
        <p>📭 Пока нет ни одной брони</p>
      </div>
      
      <div v-else class="bookings-list">
        <div v-for="(booking, index) in bookings" :key="booking.id" class="booking-item">
          <div class="booking-item__header">
            <span class="booking-number">Бронь #{{ index + 1 }}</span>
            <span class="booking-status new">Новая</span>
            <button @click="deleteBooking(booking.id)" class="btn-delete">✕</button>
          </div>
          <div class="booking-item__body">
            <p><strong>👤</strong> {{ booking.name }}</p>
            <p><strong>📞</strong> {{ booking.phone }}</p>
            <p><strong>📅 Дата:</strong> {{ booking.date }}</p>
            <p><strong>⏰ Время:</strong> {{ booking.time }}</p>
            <p><strong>👥</strong> {{ booking.guests }} {{ getGuestsText(booking.guests) }}</p>
            <p v-if="booking.comment"><strong>💬</strong> {{ booking.comment }}</p>
          </div>
        </div>
      </div>
      
      <button v-if="bookings.length > 0" @click="clearAllBookings" class="btn btn--danger">
        🗑️ Очистить все брони
      </button>
    </div>

    <!-- Окно ввода пароля -->
    <Transition name="modal">
      <div v-if="showAdminPrompt && !isAdmin" class="modal-overlay" @click.self="showAdminPrompt = false">
        <div class="modal">
          <h3>🔐 Вход для администратора</h3>
          <input 
            v-model="adminPassword" 
            type="password" 
            placeholder="Введите пароль"
            @keyup.enter="checkAdminPassword(adminPassword)"
            class="modal__input"
          >
          <div class="modal__buttons">
            <button @click="checkAdminPassword(adminPassword)" class="btn btn--primary">Войти</button>
            <button @click="showAdminPrompt = false" class="btn btn--outline">Отмена</button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useBooking } from '@/composables/useBooking'
import { useRestaurantStore } from '@/stores/restaurant'

const store = useRestaurantStore()
const { 
  isSubmitting, 
  isSuccess, 
  errors, 
  bookings, 
  isAdmin, 
  showAdminPrompt,
  handleSubmit,
  checkAdminPassword,
  logoutAdmin,
  deleteBooking,
  clearAllBookings
} = useBooking()

const adminPassword = ref('')

const today = computed(() => new Date().toISOString().split('T')[0])

function showAdmin() {
  showAdminPrompt.value = true
}

onMounted(() => {
  window.addEventListener('show-admin', showAdmin)
})

onUnmounted(() => {
  window.removeEventListener('show-admin', showAdmin)
})

function getGuestsText(n) {
  if (n === 1) return 'гость'
  if (n >= 2 && n <= 4) return 'гостя'
  return 'гостей'
}
</script>

<style scoped>
.booking {
  width: 100%;
}

.booking__form {
  background: white;
  padding: 2.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group--full {
  margin-bottom: 1.5rem;
}

.form-label {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text-dark);
}

input, select, textarea {
  padding: 0.9rem 1rem;
  border: 1px solid #e0dbd2;
  border-radius: 6px;
  font-size: 1rem;
  font-family: inherit;
  transition: border-color 0.3s, box-shadow 0.3s;
  outline: none;
  background: white;
}

textarea {
  resize: vertical;
  min-height: 80px;
}

input:focus, select:focus, textarea:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(184, 146, 106, 0.1);
}

.input--error {
  border-color: #e74c3c;
}

.error-msg {
  color: #e74c3c;
  font-size: 0.8rem;
}

.btn--full {
  width: 100%;
  margin-top: 0.5rem;
  padding: 1rem;
  font-size: 1rem;
}

.btn__loading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
}

.spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.success-message {
  margin-top: 1.5rem;
  padding: 1.2rem;
  background: #d4edda;
  border-radius: 8px;
  color: #155724;
  display: flex;
  gap: 1rem;
  align-items: center;
}

.success-icon {
  font-size: 1.5rem;
}

.success-message strong {
  display: block;
  margin-bottom: 0.2rem;
}

.success-message p {
  font-size: 0.9rem;
  margin: 0;
}

.success-enter-active {
  transition: all 0.4s ease;
}

.success-leave-active {
  transition: all 0.3s ease;
}

.success-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.success-leave-to {
  opacity: 0;
}

/* Админ-панель */
.admin-panel {
  margin-top: 3rem;
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  border: 2px solid var(--accent);
}

.admin-panel__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #eee;
  flex-wrap: wrap;
  gap: 1rem;
}

.admin-panel__header h3 {
  font-size: 1.3rem;
  font-weight: 500;
}

.admin-badge {
  background: var(--accent);
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.85rem;
  margin-right: 1rem;
}

.admin-empty {
  text-align: center;
  padding: 2rem;
  color: var(--text-muted);
}

.bookings-list {
  display: grid;
  gap: 1rem;
  max-height: 500px;
  overflow-y: auto;
  margin-bottom: 1.5rem;
}

.booking-item {
  background: var(--bg-warm);
  border-radius: 8px;
  padding: 1rem;
}

.booking-item__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.booking-number {
  font-weight: 600;
}

.booking-status {
  font-size: 0.75rem;
  padding: 0.2rem 0.6rem;
  border-radius: 12px;
  background: #fff3cd;
  color: #856404;
}

.booking-status.new {
  background: #cce5ff;
  color: #004085;
}

.btn-delete {
  background: none;
  border: none;
  color: #e74c3c;
  cursor: pointer;
  font-size: 1.2rem;
  padding: 0.2rem 0.5rem;
}

.booking-item__body p {
  margin-bottom: 0.3rem;
  font-size: 0.9rem;
  color: var(--text-muted);
}

.btn--small {
  padding: 0.4rem 1rem;
  font-size: 0.8rem;
  background-color: #2E263C;
}

.btn--outline{
  background-color: #2E263C;
}

.btn--danger {
  background: #e74c3c;
  color: white;
  border-color: #e74c3c;
}

.btn--danger:hover {
  background: #c0392b;
}

/* Модальное окно */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  backdrop-filter: blur(5px);
}

.modal {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  width: 90%;
  max-width: 400px;
}

.modal h3 {
  margin-bottom: 1.5rem;
}

.modal__input {
  width: 100%;
  padding: 0.8rem 1rem;
  border: 1px solid #e0dbd2;
  border-radius: 6px;
  font-size: 1rem;
  margin-bottom: 1.5rem;
}

.modal__buttons {
  display: flex;
  gap: 1rem;
}

.modal-enter-active {
  transition: all 0.3s ease;
}

.modal-leave-active {
  transition: all 0.2s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

/* Мобильные */
@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .booking__form {
    padding: 1.5rem;
  }

  input, select, textarea {
    font-size: 16px;
  }
}

@media (max-width: 480px) {
  .booking__form {
    padding: 1.2rem;
  }
}
</style>