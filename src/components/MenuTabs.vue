<template>
  <section id="menu" class="menu section">
    <div class="container">
      <h2 class="section-title">Наше меню</h2>
      
      <div class="tabs">
        <button
          v-for="category in store.menu"
          :key="category.id"
          :class="['tab', { 'tab--active': activeTab === category.id }]"
          @click="activeTab = category.id"
        >
          {{ category.name }}
        </button>
      </div>

      <div class="menu-grid">
        <DishCard 
          v-for="dish in currentDishes" 
          :key="dish.id"
          :dish="dish"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRestaurantStore } from '@/stores/restaurant'
import DishCard from './DishCard.vue'

const store = useRestaurantStore()
const activeTab = ref('appetizers')

const currentDishes = computed(() => {
  const category = store.menu.find(cat => cat.id === activeTab.value)
  return category ? category.dishes : []
})
</script>

<style scoped>
.menu {
  background: var(--bg-warm);
  min-height: 400px;
}

.tabs {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
}

.tab {
  padding: 0.8rem 2rem;
  border: 1px solid #2E263C;
  background: #ffffff;
  color: #2E263C;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  border-radius: 4px;
}

.tab--active {
  background: #7E659A;
  color: white;
}

.tab:hover {
  background: #7E659A;
  color: white;
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

@media (max-width: 768px) {
  .tabs {
    gap: 0.5rem;
    margin-bottom: 2rem;
  }

  .tab {
    padding: 0.7rem 1.2rem;
    font-size: 0.9rem;
  }

  .menu-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}
</style>