<template>
  <div class="home">
    <HeroSection />
    <MenuTabs />
    <AboutSection />
    <section class="contacts-section section">
      <div class="container">
        <BookingForm />
        <ContactInfo />
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useScrollReveal } from '@/composables/useScrollReveal'
import HeroSection from '@/components/HeroSection.vue'
import MenuTabs from '@/components/MenuTabs.vue'
import AboutSection from '@/components/AboutSection.vue'
import BookingForm from '@/components/BookingForm.vue'
import ContactInfo from '@/components/ContactInfo.vue'

useScrollReveal()

onMounted(() => {
  window.scrollTo(0, 0)
})
</script>

<style scoped>
.home {
  width: 100%;
}

.contacts-section .container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
}

/* Планшеты */
@media (max-width: 1024px) {
  .contacts-section .container {
    gap: 3rem;
  }
}

/* Мобильные устройства */
@media (max-width: 768px) {
  .contacts-section .container {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
}
</style>