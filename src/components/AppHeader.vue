<template>
  <header :class="['header', { 'header--scrolled': isScrolled }]">
    <div class="container header__inner">
      <router-link to="/" class="logo">
        <img src="C:\Users\User\Desktop\diplom\restaurant-spa\public\logo.png" alt="Сказка" class="logo__image">
      </router-link>

      <nav :class="['nav', { 'nav--open': isMenuOpen }]">
        <ul class="nav__list">
          <li><a href="#hero" @click.prevent="scrollToSection('hero')" class="nav__link">Главная</a></li>
          <li><a href="#menu" @click.prevent="scrollToSection('menu')" class="nav__link">Меню</a></li>
          <li><a href="#about" @click.prevent="scrollToSection('about')" class="nav__link">О нас</a></li>
          <li><a href="#contacts" @click.prevent="scrollToSection('contacts')" class="nav__link">Контакты</a></li>
          <li class="nav__booking">
            <button @click="scrollToSection('contacts')" class="btn btn--primary">
              Забронировать стол
            </button>
          </li>
        </ul>
      </nav>

      <button 
        :class="['burger', { 'burger--active': isMenuOpen }]"
        @click="toggleMenu"
        aria-label="Меню"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'

const isScrolled = ref(false)
const isMenuOpen = ref(false)

function handleScroll() {
  isScrolled.value = window.scrollY > 50
}

function scrollToSection(id) {
  const element = document.getElementById(id)
  if (element) {
    const headerHeight = 80
    const elementPosition = element.getBoundingClientRect().top
    const offsetPosition = elementPosition + window.pageYOffset - headerHeight

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    })
  }
  isMenuOpen.value = false
}

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
  document.body.style.overflow = isMenuOpen.value ? 'hidden' : ''
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  
  gsap.fromTo('.header', 
    { y: -100, opacity: 0 },
    { y: 0, opacity: 1, duration: 1, delay: 0.5 }
  )
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  document.body.style.overflow = ''
})
</script>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  padding: 1.5rem 0;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  background: transparent;
}

.header--scrolled {
  background: #2e263cc2;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.05);
  padding: 1rem 0;
}

.header__inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  text-decoration: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 1001;
}

.logo__image {
  height: 50px;          /* ← ВЫСОТА ЛОГОТИПА */
  width: auto;           /* ← ШИРИНА АВТОМАТИЧЕСКИ */
  transition: all 0.3s;
}

.logo__text {
  font-size: 1.8rem;
  font-weight: 500;
  color: #d5c0fa;
  letter-spacing: 0.05em;
  transition: color 0.3s;
}

.logo__subtitle {
  font-size: 0.7rem;
  color: var(--text-muted);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.nav__list {
  display: flex;
  list-style: none;
  gap: 2rem;
  align-items: center;
}

.nav__link {
  text-decoration: none;
  color: #ffffff;
  font-weight: 400;
  transition: color 0.3s;
  font-size: 0.95rem;
  position: relative;
}

.nav__link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: #D4A433;
  transition: width 0.3s ease;
}

.nav__link:hover {
  color: #D4A433;
}

.nav__link:hover::after {
  width: 100%;
}

.burger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 10px;
  z-index: 1001;
}

.burger span {
  display: block;
  width: 28px;
  height: 2px;
  background: #D4A433;
  transition: all 0.3s ease;
  transform-origin: center;
}

.burger--active span:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
  
}

.burger--active span:nth-child(2) {
  opacity: 0;
  transform: scaleX(0);
}

.burger--active span:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

/* Планшеты */
@media (max-width: 1024px) {
  .nav__list {
    gap: 1.5rem;
  }
  
  .nav__link {
    font-size: 0.9rem;
  }
}

/* Мобильные устройства */
@media (max-width: 768px) {
  .burger {
    display: flex;
  }

  .logo__image {
    height: 40px;
  }
  .nav {
    position: fixed;
    top: 0;
    right: -100%;
    width: 100%;
    height: 100vh;
    background: #7E659A;
    transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    padding: 6rem 2rem;
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .nav--open {
    right: 0;
  }

  .nav__list {
    flex-direction: column;
    align-items: center;
    gap: 2.5rem;
    text-align: center;
  }

  .nav__link {
    font-size: 1.5rem;
    font-weight: 300;
  }

  .nav__booking {
    margin-top: 1.5rem;
  }

  .nav__booking .btn {
    font-size: 1.1rem;
    padding: 1rem 2.5rem;
  }
}

/* Маленькие мобильные */
@media (max-width: 480px) {
  .header {
    padding: 1rem 0;
  }

  .logo__text {
    font-size: 1.5rem;
  }

  .nav__link {
    font-size: 1.3rem;
  }

  .nav__list {
    gap: 2rem;
  }
}
</style>