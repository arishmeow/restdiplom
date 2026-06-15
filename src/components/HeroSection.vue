<template>
  <section id="hero" class="hero">
    <div class="hero__overlay"></div>
    <div class="container hero__content">
      <h1 class="hero__title reveal">Ресторан «Сказка»</h1>
      <p class="hero__subtitle reveal">
        Восточная кухня в атмосфере волшебства<br>
        <span class="hero__accent">Искусство вкуса с 2013 года</span>
      </p>
      <div class="hero__buttons reveal">
        <button @click="scrollToMenu" class="btn btn--primary hero__btn">
          Смотреть меню
        </button>
        <button @click="scrollToContacts" class="btn hero__btn--outline">
          Забронировать стол
        </button>
      </div>
      <div class="hero__scroll">
        <span>Листайте вниз</span>
        <div class="hero__scroll-icon">↓</div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'
import gsap from 'gsap'

function scrollToMenu() {
  document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })
}

function scrollToContacts() {
  document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' })
}

onMounted(() => {
  const tl = gsap.timeline()
  
  tl.fromTo('.hero__title', 
    { y: 60, opacity: 0 },
    { y: 0, opacity: 1, duration: 1.2, delay: 0.3, ease: 'power3.out' }
  )
  .fromTo('.hero__subtitle',
    { y: 40, opacity: 0 },
    { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
    '-=0.8'
  )
  .fromTo('.hero__btn, .hero__btn--outline',
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.2 },
    '-=0.6'
  )
  .fromTo('.hero__scroll',
    { opacity: 0, y: -10 },
    { opacity: 1, y: 0, duration: 1 },
    '-=0.3'
  )
})
</script>

<style scoped>
.hero {
  height: 100vh;
  min-height: 600px;
  max-height: 900px;
  /* ← ВОТ ЗДЕСЬ ВАШЕ ФОТО */
  background: url('/images/restaurant-bg.jpg') center/cover no-repeat;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}

/* Если фото нет - покажет этот цвет */
.hero {
  background-color: #1a1a2e;
}

.hero__overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5); /* Затемнение, чтобы текст был читаемым */
}

.hero__content {
  position: relative;
  z-index: 1;
  max-width: 800px;
  padding: 0 1rem;
}

.hero__title {
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  font-weight: 300;
  color: white;
  margin-bottom: 1.5rem;
  letter-spacing: 0.05em;
  line-height: 1.2;
}

.hero__subtitle {
  font-size: clamp(1rem, 2vw, 1.4rem);
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 3rem;
  line-height: 1.8;
  font-weight: 300;
}

.hero__accent {
  color: #E3B217;
  font-weight: 400;
}

.hero__buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 3rem;
}

.hero__btn,
.hero__btn--outline {
  padding: 1rem 2.5rem;
  font-size: 1rem;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;
  border: 2px solid transparent;
}

.hero__btn {
  background: #2e263cc2;
  color: white;
  border-color: #a463eeb2;
}

.hero__btn--outline {
  background: transparent;
  color: white;
  border-color: white;
}

.hero__btn:hover {
  background: #a463eeb2;
  border-color: #a463eeb2;
  transform: translateY(-3px);
}

.hero__btn--outline:hover {
  background: rgba(255, 255, 255, 0.74);
  color: var(--text-dark);
  transform: translateY(-3px);
}

.hero__scroll {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.85rem;
}

.hero__scroll-icon {
  font-size: 1.2rem;
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(-10px); }
  60% { transform: translateY(-5px); }
}

@media (max-width: 768px) {
  .hero {
    height: 100vh;
    min-height: 100vh;
  }

  .hero__buttons {
    flex-direction: column;
    align-items: center;
  }

  .hero__btn,
  .hero__btn--outline {
    width: 100%;
    max-width: 280px;
  }

  .hero__scroll {
    display: none;
  }
}
</style>