<template>
  <section id="about" class="about section">
    <div class="container">
      <div class="about__grid">
        <div class="about__content reveal">
          <h2 class="section-title">О ресторане</h2>
          <div class="about__text">
            <p>«Сказка» — это ресторан, расположенный на набережной реки Волхов в Великом Новгороде. Он предлагает своим гостям широкий выбор блюд восточной кухни, а также пиццу, суши и роллы.</p>
            <p>Хамид - не просто шеф-повар. Ни одно блюдо не готовится без его чуткого внимания. Коронное блюдо Хамида – плов. Работал в ресторанах Узбекистана, Испании, Польши, но его сердце принадлежит Великому Новгороду.</p>
            <p>Интерьер ресторана изобилует восточными мотивами: разноцветными коврами, ярким текстилем с национальными узорами, мягкими диванами, посудой и настенными украшениями с традиционными орнаментами.</p>
          </div>
          <!-- Подпись шефа убрана -->
        </div>
        <div class="about__image reveal">
          <div class="about__image-container">
            <img 
              src="/images/letka.jpg" 
              alt="Интерьер ресторана Сказка"
              class="about__photo"
              @error="handleImageError"
            >
            <div v-if="showPlaceholder" class="about__image-placeholder">
              <div class="placeholder-icon">🍽️</div>
              <span>Ресторан «Сказка»</span>
              <span class="placeholder-subtitle">Уютная атмосфера</span>
            </div>
            <div class="about__image-decoration"></div>
          </div>
          <div class="about__stats">
            <div class="stat">
              <span class="stat__number">13</span>
              <span class="stat__label">лет опыта</span>
            </div>
            <div class="stat">
              <span class="stat__number">100+</span>
              <span class="stat__label">посадочных мест</span>
            </div>
            <div class="stat">
              <span class="stat__number">∞</span>
              <span class="stat__label">довольных гостей</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import gsap from 'gsap'

const showPlaceholder = ref(false)

function handleImageError() {
  showPlaceholder.value = true
}

onMounted(() => {
  gsap.fromTo('.about__photo, .about__image-placeholder',
    { scale: 0.9, opacity: 0 },
    {
      scale: 1,
      opacity: 1,
      duration: 1.2,
      scrollTrigger: {
        trigger: '#about',
        start: 'top 70%'
      }
    }
  )
})
</script>

<style scoped>
.about {
  background: white;
}

.about__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5rem;
  align-items: center;
}

.about__text p {
  font-size: 1.1rem;
  line-height: 1.9;
  color: var(--text-muted);
  margin-bottom: 1.5rem;
}

/* Блок с подписью убран из стилей */

.about__image {
  position: relative;
}

.about__image-container {
  position: relative;
}

.about__photo {
  width: 100%;
  height: 400px;
  object-fit: cover;
  border-radius: 8px;
  position: relative;
  z-index: 1;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.about__image-placeholder {
  width: 100%;
  height: 400px;
  background: linear-gradient(135deg, #2C2C2C 0%, #3a3a3a 100%);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  gap: 0.5rem;
  position: relative;
  z-index: 1;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.placeholder-icon {
  font-size: 3rem;
  margin-bottom: 0.5rem;
}

.about__image-placeholder span {
  font-size: 1.2rem;
  font-weight: 300;
  letter-spacing: 0.05em;
}

.placeholder-subtitle {
  font-size: 0.9rem !important;
  color: var(--accent);
}

.about__image-decoration {
  position: absolute;
  top: -20px;
  right: -20px;
  width: 100%;
  height: 100%;
  border: 2px solid var(--accent);
  border-radius: 8px;
  z-index: 0;
}

.about__stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-top: 2rem;
  position: relative;
  z-index: 1;
}

.stat {
  text-align: center;
  padding: 1.2rem 0.5rem;
  background: var(--bg-warm);
  border-radius: 8px;
}

.stat__number {
  display: block;
  font-size: 2rem;
  font-weight: 600;
  color: var(--accent);
  line-height: 1;
  margin-bottom: 0.3rem;
}

.stat__label {
  font-size: 0.8rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

@media (max-width: 768px) {
  .about__grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .about__image-decoration {
    display: none;
  }

  .about__photo,
  .about__image-placeholder {
    height: 300px;
  }
}
</style>