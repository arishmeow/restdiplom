<template>
  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__grid">
        <div class="footer__brand">
          <router-link to="/" class="logo">
        <img src="C:\Users\User\Desktop\diplom\restaurant-spa\public\logo.png" alt="Сказка" class="logo__image">
      </router-link>
          <p>Ресторан с восточной душой</p>
        </div>
        
        <div class="footer__links">
          <h4>Навигация</h4>
          <a href="#hero">Главная</a>
          <a href="#menu">Меню</a>
          <a href="#about">О нас</a>
          <a href="#contacts">Контакты</a>
        </div>

        <div class="footer__contacts">
          <h4>Контакты</h4>
          <p>Большая Власьевская улица, 1, Великий Новгород</p>
          <p>+7 (816) 228-03-41</p>
          <p>info@skazka-restaurant.ru</p>
        </div>

        <div class="footer__hours">
          <h4>Часы работы</h4>
          <p>Ежедневно</p>
          <p>10:00 – 00:00</p>
        </div>
      </div>
      
      <div class="footer__bottom">
        <p>
          &copy; 2024 Сказка. Все права защищены
          <span class="admin-dot" @click="handleSecretClick">.</span>
        </p>
        <p class="footer__made">Сделано с ❤️</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
const CLICKS_NEEDED = 7
let clickTimer = null

function handleSecretClick() {
  if (!clickTimer) {
    clickTimer = {
      count: 1,
      timeout: setTimeout(() => {
        clickTimer = null
      }, 2000)
    }
  } else {
    clickTimer.count++
    clearTimeout(clickTimer.timeout)
    clickTimer.timeout = setTimeout(() => {
      clickTimer = null
    }, 2000)
  }
  
  if (clickTimer && clickTimer.count >= CLICKS_NEEDED) {
    window.dispatchEvent(new CustomEvent('show-admin'))
    clickTimer = null
  }
}
</script>

<style scoped>
.footer {
  background: #2C2C2C;
  color: #cccccc;
  padding: 4rem 0 2rem;
}

.footer__grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 3rem;
  margin-bottom: 3rem;
}

.footer__logo {
  font-size: 1.8rem;
  font-weight: 500;
  color: var(--accent);
  display: block;
  margin-bottom: 0.5rem;
}

.footer__brand p {
  color: #999;
  line-height: 1.6;
}

.footer__links h4,
.footer__contacts h4,
.footer__hours h4 {
  color: white;
  margin-bottom: 1rem;
  font-weight: 500;
}

.footer__links {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.footer__links a {
  color: #999;
  text-decoration: none;
  transition: color 0.3s;
}

.footer__links a:hover {
  color: var(--accent);
}

.footer__contacts p,
.footer__hours p {
  color: #999;
  margin-bottom: 0.5rem;
}

.footer__bottom {
  padding-top: 2rem;
  border-top: 1px solid #444;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}

.footer__made {
  color: #666;
}

/* Секретная точка */
.admin-dot {
  cursor: default;
  color: #444;
  transition: color 0.3s;
  user-select: none;
}

.admin-dot:hover {
  color: var(--accent);
  cursor: pointer;
}

@media (max-width: 1024px) {
  .footer__grid {
    grid-template-columns: 1fr 1fr;
    gap: 2.5rem;
  }
}

@media (max-width: 768px) {
  .footer {
    padding: 3rem 0 1.5rem;
  }

  .footer__grid {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }

  .footer__links {
    align-items: center;
  }

  .footer__bottom {
    flex-direction: column;
    text-align: center;
  }
}

@media (max-width: 480px) {
  .footer {
    padding: 2.5rem 0 1.5rem;
  }

  .footer__logo {
    font-size: 1.5rem;
  }
}
</style>