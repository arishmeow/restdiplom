import { ref } from 'vue'
import { useRestaurantStore } from '@/stores/restaurant'
import { addBooking, getBookings, deleteBooking as deleteBookingFromDB } from '@/firebase'

export function useBooking() {
  const store = useRestaurantStore()
  const isSubmitting = ref(false)
  const isSuccess = ref(false)
  const errors = ref({})
  const bookings = ref([])
  const isAdmin = ref(false)
  const showAdminPrompt = ref(false)

  // Загружаем брони из Firebase при открытии
  async function loadBookings() {
    bookings.value = await getBookings()
  }

  // Загружаем сразу
  loadBookings()

  function validateForm() {
    errors.value = {}
    
    if (!store.booking.name.trim()) {
      errors.value.name = 'Введите имя'
    } else if (store.booking.name.trim().length < 2) {
      errors.value.name = 'Имя должно быть не короче 2 букв'
    }
    
    if (!store.booking.phone.trim()) {
      errors.value.phone = 'Введите телефон'
    } else if (!store.booking.phone.match(/^\+?[\d\s\-\(\)]{10,}$/)) {
      errors.value.phone = 'Введите корректный телефон (10+ цифр)'
    }
    
    if (!store.booking.date) {
      errors.value.date = 'Выберите дату'
    }
    
    if (!store.booking.time) {
      errors.value.time = 'Выберите время'
    }
    
    if (!store.booking.guests || store.booking.guests < 1 || store.booking.guests > 12) {
      errors.value.guests = 'Укажите количество гостей (1-12)'
    }
    
    return Object.keys(errors.value).length === 0
  }

  async function handleSubmit() {
    if (!validateForm()) {
      const errorText = Object.values(errors.value).join('\n')
      alert('⚠️ Исправьте ошибки:\n\n' + errorText)
      return
    }
    
    isSubmitting.value = true
    
    try {
      const bookingRecord = {
        name: store.booking.name.trim(),
        phone: store.booking.phone.trim(),
        date: store.booking.date,
        time: store.booking.time,
        guests: store.booking.guests,
        comment: store.booking.comment.trim(),
        status: 'new'
      }
      
      // Отправляем в Firebase
      const result = await addBooking(bookingRecord)
      
      if (result.success) {
        // Обновляем локальный список
        await loadBookings()
        
        alert(
          `✅ Бронь успешно создана!\n\n` +
          `👤 Имя: ${bookingRecord.name}\n` +
          `📞 Телефон: ${bookingRecord.phone}\n` +
          `📅 Дата: ${bookingRecord.date}\n` +
          `⏰ Время: ${bookingRecord.time}\n` +
          `👥 Гостей: ${bookingRecord.guests}\n\n` +
          `Номер брони: ${result.id}\n` +
          `⏰ Мы свяжемся с вами для подтверждения!`
        )
        
        isSuccess.value = true
        
        setTimeout(() => {
          isSuccess.value = false
          store.booking = {
            date: '',
            time: '',
            guests: 2,
            name: '',
            phone: '',
            email: '',
            comment: ''
          }
        }, 3000)
      } else {
        alert('❌ Ошибка отправки. Попробуйте позже.')
      }
      
    } catch (error) {
      console.error('❌ Ошибка:', error)
      alert('Произошла ошибка. Позвоните нам: +7 (495) 123-45-67')
    } finally {
      isSubmitting.value = false
    }
  }

  function checkAdminPassword(password) {
    if (password === 'admin2024') {
      isAdmin.value = true
      showAdminPrompt.value = false
      loadBookings() // Обновляем список при входе
      return true
    }
    alert('❌ Неверный пароль')
    return false
  }

  function logoutAdmin() {
    isAdmin.value = false
  }

  async function deleteBooking(id) {
    const success = await deleteBookingFromDB(id)
    if (success) {
      await loadBookings()
    }
  }

  async function clearAllBookings() {
    if (confirm('Удалить ВСЕ брони из базы данных?')) {
      for (const booking of bookings.value) {
        await deleteBookingFromDB(booking.id)
      }
      await loadBookings()
    }
  }

  return {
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
  }
}