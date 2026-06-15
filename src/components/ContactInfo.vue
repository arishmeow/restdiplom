<template>
  <div class="contact-info reveal">
    <h2 class="section-title">Контакты</h2>
    
    <div class="contact-info__card">
      <div class="contact-item">
        <div class="contact-item__icon">📍</div>
        <div class="contact-item__content">
          <h4>Адрес</h4>
          <p>Большая Власьевская улица, 1, Великий Новгород</p>
        </div>
      </div>
      
      <div class="contact-item">
        <div class="contact-item__icon">🕐</div>
        <div class="contact-item__content">
          <h4>Часы работы</h4>
          <p>Ежедневно</p>
          <p>10:00 – 00:00</p>

        </div>
      </div>
      
      <div class="contact-item">
        <div class="contact-item__icon">📞</div>
        <div class="contact-item__content">
          <h4>Телефон</h4>
          <a href="tel:+74951234567" class="contact-link">+7 (816) 228-03-41</a>
        </div>
      </div>
      
      <div class="contact-item">
        <div class="contact-item__icon">✉️</div>
        <div class="contact-item__content">
          <h4>Email</h4>
          <a href="mailto:info@skazka-restaurant.ru" class="contact-link">info@skazka-restaurant.ru</a>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
.contact-info__card {
  background: white;
  padding: 2.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
}

.contact-item {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 2rem;
  align-items: flex-start;
}

.contact-item:last-child {
  margin-bottom: 0;
}

.contact-item__icon {
  font-size: 1.8rem;
  min-width: 2.5rem;
  text-align: center;
  line-height: 1;
}

.contact-item__content h4 {
  font-weight: 500;
  margin-bottom: 0.3rem;
  color: var(--text-dark);
  font-size: 1rem;
}

.contact-item__content p {
  color: var(--text-muted);
  line-height: 1.6;
  margin: 0;
}

.contact-item__note {
  color: #999;
  font-size: 0.9rem;
}

.contact-link {
  color: var(--accent);
  text-decoration: none;
  transition: color 0.3s;
}

.contact-link:hover {
  color: var(--accent-hover);
  text-decoration: underline;
}

/* Планшеты */
@media (max-width: 1024px) {
  .contact-info__card {
    padding: 2rem;
  }
}

/* Мобильные устройства */
@media (max-width: 768px) {
  .contact-item {
    gap: 1.2rem;
    margin-bottom: 1.5rem;
  }

  .contact-item__icon {
    font-size: 1.5rem;
    min-width: 2rem;
  }

  .contact-info__card {
    padding: 1.5rem;
  }
}

/* Маленькие мобильные */
@media (max-width: 480px) {
  .contact-item {
    gap: 1rem;
  }

  .contact-info__card {
    padding: 1.2rem;
  }
}
</style>