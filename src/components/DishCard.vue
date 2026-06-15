<template>
  <div class="dish-card">
    <div class="dish-card__image" :style="{ background: dish.color }">
      <img 
        v-if="dish.image" 
        :src="dish.image" 
        :alt="dish.name"
        class="dish-card__photo"
        @load="onImageLoad"
        @error="onImageError"
      >
      <span v-if="showEmoji" class="dish-card__emoji">{{ getEmoji(dish.id) }}</span>
      <span class="dish-card__weight">{{ dish.weight }}</span>
    </div>
    <div class="dish-card__content">
      <h3 class="dish-card__name">{{ dish.name }}</h3>
      <p class="dish-card__desc">{{ dish.description }}</p>
      <div class="dish-card__footer">
        <span class="dish-card__price">{{ dish.price.toLocaleString() }} ₽</span>
        <button class="dish-card__btn" @click="openDetails">Подробнее</button>
      </div>
    </div>
  </div>

  <!-- Модальное окно -->
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="isOpen" class="modal-overlay" @click.self="closeDetails">
        <div class="modal-dish">
          <button class="modal-dish__close" @click="closeDetails">✕</button>
          
          <div class="modal-dish__image" :style="{ background: dish.color }">
            <img 
              v-if="dish.image && !showEmoji" 
              :src="dish.image" 
              :alt="dish.name"
              class="modal-dish__photo"
            >
            <span v-else class="modal-dish__emoji">{{ getEmoji(dish.id) }}</span>
          </div>
          
          <div class="modal-dish__content">
            <h2 class="modal-dish__name">{{ dish.name }}</h2>
            <span class="modal-dish__weight">{{ dish.weight }}</span>
            
            <p class="modal-dish__desc">{{ dish.description }}</p>
            
            <!-- Состав блюда -->
            <div class="modal-dish__section" v-if="dish.ingredients">
              <h3>📋 Состав</h3>
              <p>{{ dish.ingredients }}</p>
            </div>
            
            <!-- КБЖУ -->
            <div class="modal-dish__section" v-if="dish.calories">
              <h3>📊 КБЖУ в порции</h3>
              <div class="nutrition">
                <div class="nutrition__item">
                  <span class="nutrition__value">{{ dish.calories || '—' }}</span>
                  <span class="nutrition__label">Ккал</span>
                </div>
                <div class="nutrition__item">
                  <span class="nutrition__value">{{ dish.protein || '—' }}г</span>
                  <span class="nutrition__label">Белки</span>
                </div>
                <div class="nutrition__item">
                  <span class="nutrition__value">{{ dish.fat || '—' }}г</span>
                  <span class="nutrition__label">Жиры</span>
                </div>
                <div class="nutrition__item">
                  <span class="nutrition__value">{{ dish.carbs || '—' }}г</span>
                  <span class="nutrition__label">Углеводы</span>
                </div>
              </div>
            </div>
            
            <div class="modal-dish__footer">
              <span class="modal-dish__price">{{ dish.price.toLocaleString() }} ₽</span>
              <button class="btn btn--primary" @click="closeDetails">Закрыть</button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  dish: {
    type: Object,
    required: true
  }
})

const showEmoji = ref(false)
const isOpen = ref(false)

function openDetails() {
  isOpen.value = true
  document.body.style.overflow = 'hidden'
}

function closeDetails() {
  isOpen.value = false
  document.body.style.overflow = ''
}

function onImageLoad() {
  showEmoji.value = false
}

function onImageError() {
  showEmoji.value = true
}

function getEmoji(id) {
  const emojis = {
    1: '🐟', 2: '🫒', 3: '🧀', 4: '🍚',
    5: '🥟', 6: '🥩', 7: '🥭', 8: '🍫'
  }
  return emojis[id] || '🍽️'
}
</script>

<style scoped>
.dish-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0,0,0,0.06);
  transition: transform 0.3s;
}

.dish-card:hover {
  transform: translateY(-5px);
}

.dish-card__image {
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.dish-card__photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
}

.dish-card__emoji {
  font-size: 4rem;
  position: relative;
  z-index: 1;
}

.dish-card__weight {
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(0,0,0,0.6);
  color: white;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  z-index: 2;
}

.dish-card__content {
  padding: 20px;
}

.dish-card__name {
  font-size: 1.2rem;
  font-weight: 500;
  margin-bottom: 8px;
}

.dish-card__desc {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 15px;
  line-height: 1.6;
  white-space: pre-line;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.dish-card__footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.dish-card__price {
  font-size: 1.3rem;
  font-weight: 600;
  color: #602e99;
  white-space: nowrap;
}

.dish-card__btn {
  padding: 8px 20px;
  border: 1px solid #2E263C;
  background: white;
  color: #2E263C;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.3s;
  white-space: nowrap;
}

.dish-card__btn:hover {
  background: #a463eead;
  color: white;
  border: 1px solid #a463eead;
}

/* ===== МОДАЛЬНОЕ ОКНО ===== */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  padding: 20px;
  backdrop-filter: blur(5px);
}

.modal-dish {
  background: white;
  border-radius: 16px;
  max-width: 550px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
}

.modal-dish__close {
  position: absolute;
  top: 15px;
  right: 15px;
  background: rgba(0,0,0,0.5);
  border: none;
  color: white;
  width: 35px;
  height: 35px;
  border-radius: 50%;
  font-size: 1.2rem;
  cursor: pointer;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.3s;
}

.modal-dish__close:hover {
  background: rgba(0,0,0,0.8);
}

.modal-dish__image {
  height: 250px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.modal-dish__photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.modal-dish__emoji {
  font-size: 6rem;
}

.modal-dish__content {
  padding: 25px;
}

.modal-dish__name {
  font-size: 1.8rem;
  font-weight: 400;
  margin-bottom: 5px;
}

.modal-dish__weight {
  display: inline-block;
  background: var(--bg-warm);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-bottom: 15px;
}

.modal-dish__desc {
  font-size: 1rem;
  line-height: 1.7;
  color: #555;
  margin-bottom: 20px;
  white-space: pre-line;
}

.modal-dish__section {
  margin-bottom: 20px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.modal-dish__section h3 {
  font-size: 1rem;
  font-weight: 500;
  margin-bottom: 10px;
}

.modal-dish__section p {
  color: #666;
  line-height: 1.6;
}

.nutrition {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.nutrition__item {
  text-align: center;
  padding: 12px 8px;
  background: #7E659A;
  border-radius: 8px;
}

.nutrition__value {
  display: block;
  font-size: 1.3rem;
  font-weight: 600;
  color: #ffffff;
}

.nutrition__label {
  font-size: 1rem;
  color: #eaddfa;
}

.modal-dish__footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.modal-dish__price {
  font-size: 2rem;
  font-weight: 500;
  color: #602e99;
}

/* Анимации */
.modal-enter-active {
  transition: all 0.3s ease;
}
.modal-leave-active {
  transition: all 0.2s ease;
}
.modal-enter-from {
  opacity: 0;
}
.modal-leave-to {
  opacity: 0;
}

@media (max-width: 768px) {
  .dish-card__image {
    height: 150px;
  }
  
  .dish-card__emoji {
    font-size: 3rem;
  }
  
  .dish-card__footer {
    flex-direction: column;
    gap: 10px;
    align-items: flex-start;
  }
  
  .dish-card__btn {
    width: 100%;
    text-align: center;
  }
  
  .modal-dish__image {
    height: 200px;
  }
  
  .nutrition {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>