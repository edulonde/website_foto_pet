<template>
  <section id="portfolio" class="py-20 bg-white">
    <div class="container mx-auto px-6">
      <div class="text-center mb-16">
        <h2 class="font-serif text-4xl md:text-5xl text-amber-900 mb-4">Galeria de Emoções</h2>
        <p class="text-xl text-amber-700 max-w-2xl mx-auto">Cada imagem conta uma história única de amor e companheirismo</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div 
          v-for="category in portfolio" 
          :key="category.name" 
          class="relative group overflow-hidden rounded-2xl shadow-lg cursor-pointer h-80 md:h-96"
        >
          <img 
            :src="category.image" 
            :alt="category.name" 
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          >
          <div class="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-all duration-300"></div>
          <div class="absolute bottom-6 left-6 text-white">
            <h3 class="font-serif text-2xl font-semibold mb-2">{{ category.name }}</h3>
            <p class="text-white/90">{{ category.description }}</p>
          </div>
        </div>
      </div>

      <!-- Botão para página do portfolio completo -->
      <div class="text-center">
        <router-link 
          to="/portfolio-completo"
          class="inline-flex items-center gap-3 bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          <span>Ver Portfolio Completo</span>
          <svg class="w-5 h-5 transition-transform duration-300 hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
          </svg>
        </router-link>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Portfolio',
  data() {
    return {
      portfolio: [
        {
          name: 'Alegria em Movimento',
          description: 'A energia pura e contagiante dos pets',
          image: 'https://images.unsplash.com/photo-1554456854-55a089fd4cb2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=500&q=80'
        },
        {
          name: 'Olhares que Falam',
          description: 'Cada olhar conta uma história única',
          image: 'https://images.unsplash.com/photo-1660561236676-13382352d8b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=500&q=80'
        },
        {
          name: 'Conexão Pura',
          description: 'O amor incondicional entre tutores e pets',
          image: 'https://images.unsplash.com/photo-1577831111734-8a06d98d25b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=500&q=80'
        },
        {
          name: 'Vida de Gato',
          description: 'A elegância e mistério felino',
          image: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=500&q=80'
        }
      ]
    }
  }
}
</script>