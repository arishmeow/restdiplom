import { initializeApp } from 'firebase/app'
import { getFirestore, collection, addDoc, getDocs, deleteDoc, doc, query, orderBy } from 'firebase/firestore'

// ВАШИ ДАННЫЕ ИЗ FIREBASE (замените на свои!)
const firebaseConfig = {
  apiKey: "AIzaSy...ваш_ключ",
  authDomain: "skazka-restaurant.firebaseapp.com",
  projectId: "skazka-restaurant",
  storageBucket: "skazka-restaurant.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123..."
}

// Инициализация
const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

// Функции для работы с бронью
export async function addBooking(booking) {
  try {
    const docRef = await addDoc(collection(db, 'bookings'), {
      ...booking,
      createdAt: new Date().toISOString()
    })
    console.log('✅ Бронь сохранена в Firebase, ID:', docRef.id)
    return { success: true, id: docRef.id }
  } catch (error) {
    console.error('❌ Ошибка сохранения:', error)
    return { success: false, error: error.message }
  }
}

export async function getBookings() {
  try {
    const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'))
    const snapshot = await getDocs(q)
    const bookings = []
    snapshot.forEach(doc => {
      bookings.push({ id: doc.id, ...doc.data() })
    })
    return bookings
  } catch (error) {
    console.error('❌ Ошибка загрузки:', error)
    return []
  }
}

export async function deleteBooking(id) {
  try {
    await deleteDoc(doc(db, 'bookings', id))
    console.log('✅ Бронь удалена:', id)
    return true
  } catch (error) {
    console.error('❌ Ошибка удаления:', error)
    return false
  }
}

export { db }