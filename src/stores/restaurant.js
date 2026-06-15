import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useRestaurantStore = defineStore('restaurant', () => {
  const menu = ref([
    {
      id: 'appetizers',
      name: 'Закуски',
      dishes: [
        {
          id: 1,
          name: 'Лосось шеф-посола',
          description: 'Засолен по секретному рецепту шефа!',
          price: 830,
          weight: '120 г',
          image: '/images/dishes/salmon.jpg',
          color: '#FF6B6B',
          ingredients: 'Лосось, соль, сахар, лимон, оливки, маслины, зелень.',
          calories: 170,
          protein: 22,
          fat: 8.5,
          carbs: 1
        },
        {
          id: 2,
          name: 'Долма',
          description: 'Гармония нежности и пряности',
          price: 640,
          weight: '230 г',
          image: '/images/dishes/dolma.jpg',
          color: '#C9A96E',
          ingredients: 'Соленые виноградные листья, фарш (молотая говядина, лук, рис, томаты, кориандр, соль, перец), сметана.',
          calories: 430,
          protein: 19,
          fat: 30,
          carbs: 21
        },
        {
          id: 3,
          name: 'Сырное ассорти',
          description: 'Путешествие во вкус Европы',
          price: 950,
          weight: '210 г',
          image: '/images/dishes/assortisir.jpg',
          color: '#C9A36E',
          ingredients: 'Маасдам, сыр камамбер, сыр гауда, сыр Горгонзола (с благородной голубой плесенью), виноград, орехи, мед',
          calories: 690,
          protein: 28,
          fat: 39,
          carbs: 55
        }
      ]
    },
    {
      id: 'hot',
      name: 'Горячее',
      dishes: [
        {
          id: 4,
          name: 'Плов Сказка',
          description: 'Настоящий плов по–узбекски',
          price: 590,
          weight: '300 г',
          image: '/images/dishes/plov.jpg',
          color: '#E67E22',
          ingredients: 'Рис Лазер, говядина, нут, морковь желтая, морковь оранжевая, лук, соль, перец, зира.',
          calories: 680,
          protein: 24,
          fat: 37,
          carbs: 62
        },
        {
          id: 5,
          name: 'Хинкали',
          description: '- с говядиной\n - с бараниной',
          price: 470,
          weight: '360 г',
          image: '/images/dishes/hinkals.jpg',
          color: '#3498DB',
          ingredients: 'Тесто: мука, вода, яйцо, соль. Начинка: молотая говядина/баранина, лук, соль, перец, уцхо-сунели, кинза, кориандр, паприка, чеснок. Подаются с соусом мацони',
          calories: 760,
          protein: 40,
          fat: 15,
          carbs: 115
        },
        {
          id: 6,
          name: 'Говядина «Сказка»',
          description: 'Особый подбор специй и точное время обжарки',
          price: 790,
          weight: '300 г',
          image: '/images/dishes/govadinaskazka.jpg',
          color: '#C0392B',
          ingredients: 'Говядина, лук репчатый, сыр сулугуни, соль, перец, кориандр, картофель.',
          calories: 320,
          protein: 30,
          fat: 15,
          carbs: 16
        }
      ]
    },
    {
      id: 'desserts',
      name: 'Десерты',
      dishes: [
        {
          id: 7,
          name: 'Манго-банан',
          description: 'Банановый десерт с манговой намелокой, кокосовым кремом и маковым бисквитом',
          price: 390,
          weight: '170 г',
          image: '/images/dishes/mangobanana.jpg',
          color: '#F39C12',
          ingredients: 'Уточните у официанта.',
          calories: 250,
          protein: 3.5,
          fat: 10.6,
          carbs: 32.3
        },
        {
          id: 8,
          name: 'Шоколадный фондан',
          description: 'Шоколадный десерт с хрустящей корочкой, тающим шоколадом и шариком мороженого',
          price: 370,
          weight: '150 г',
          image: '/images/dishes/fondant.jpg',
          color: '#5D4037',
          ingredients: 'Уточните у официанта',
          calories: 470,
          protein: 8.2,
          fat: 30,
          carbs: 45
        }
      ]
    },
    {
      id: 'drinks',
      name: 'Напитки',
      dishes: [
        {
          id: 9,
          name: 'Юдзу — алоэ',
          description: 'Освежающий, яркий, необычный',
          price: 790,
          weight: '1 л',
          image: '/images/dishes/limonad.jpg',
          color: '#27AE60',
          ingredients: 'Сироп юдзу, сироп алоэ, цитрусы, мята, газировка'
        },
        {
          id: 10,
          name: 'Рэй Брэдбери',
          description: 'Мягкий, ароматный и лёгкий',
          price: 590,
          weight: '350 мл',
          image: '/images/dishes/reibredberry.jpg',
          color: '#8B4513',
          ingredients: 'Ванильная водка, грейпфрутовый сок, морс'
        },
        {
          id: 11,
          name: 'Ташкенский чай',
          description: 'Тот самый восточный вкус',
          price: 420,
          weight: '600 мл',
          image: '/images/dishes/tea.jpg',
          color: '#2ECC71',
          ingredients: 'Чай узбексий №95, чай ассам, лимон, апельсин, мята, нават'
        }
      ]
    }
  ])

  const booking = ref({
    date: '',
    time: '',
    guests: 2,
    name: '',
    phone: '',
    email: '',
    comment: ''
  })

  const activeCategory = ref('appetizers')

  const currentMenu = computed(() => {
    return menu.value.find(cat => cat.id === activeCategory.value)
  })

  function setCategory(categoryId) {
    activeCategory.value = categoryId
  }

  return {
    menu,
    booking,
    activeCategory,
    currentMenu,
    setCategory
  }
})