<template>
  <div class="min-h-screen bg-cream-50">
    <Navigation />
    
    <!-- Header com destaque -->
    <header class="relative bg-gradient-to-br from-amber-50 to-rose-50 py-16 md:py-24">
      <div class="container mx-auto px-6 text-center">
        <h1 class="font-serif text-4xl md:text-6xl text-amber-900 mb-6 leading-tight">
          Portfolio Completo
        </h1>
        <p class="text-xl md:text-2xl text-amber-700 max-w-3xl mx-auto leading-relaxed">
          Uma jornada visual pelos momentos mais especiais que tive a honra de eternizar
        </p>
        
        <!-- Filtros -->
        <div class="flex flex-wrap justify-center gap-4 mt-8">
          <button
            v-for="filter in filters"
            :key="filter"
            @click="activeFilter = filter"
            :class="[
              'px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105',
              activeFilter === filter
                ? 'bg-amber-600 text-white shadow-lg'
                : 'bg-white text-amber-700 border border-amber-200 hover:bg-amber-50'
            ]"
          >
            {{ filter }}
          </button>
        </div>
      </div>
    </header>

    <!-- Gallery Grid -->
    <main class="container mx-auto px-6 py-12">
      <!-- Loading State -->
      <div v-if="loading" class="flex justify-center items-center py-20">
        <div class="animate-spin rounded-full h-16 w-16 border-b-2 border-amber-600"></div>
      </div>

      <!-- Grid de Fotos -->
      <div 
        v-else
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <div
          v-for="(photo, index) in filteredPhotos"
          :key="photo.id"
          class="relative group overflow-hidden rounded-2xl shadow-lg cursor-pointer bg-white transform transition-all duration-500 hover:scale-105 hover:shadow-2xl"
          @click="openLightbox(index)"
        >
          <!-- Imagem -->
          <img
            :src="photo.url"
            :alt="photo.alt"
            class="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          
          <!-- Overlay com informações -->
          <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end">
            <div class="p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
              <h3 class="font-serif text-xl font-semibold mb-2">{{ photo.title }}</h3>
              <p class="text-white/90 text-sm">{{ photo.description }}</p>
              <div class="flex items-center gap-2 mt-3">
                <span class="inline-block px-3 py-1 bg-amber-600 rounded-full text-xs font-medium">
                  {{ photo.category }}
                </span>
              </div>
            </div>
          </div>
          
          <!-- Ícone de zoom -->
          <div class="absolute top-4 right-4 bg-white/90 rounded-full p-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">
            <svg class="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3-3H7"></path>
            </svg>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="!loading && filteredPhotos.length === 0" class="text-center py-20">
        <div class="text-amber-400 mb-4">
          <svg class="w-24 h-24 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
          </svg>
        </div>
        <h3 class="font-serif text-2xl text-amber-900 mb-2">Nenhuma foto encontrada</h3>
        <p class="text-amber-600">Tente selecionar outra categoria</p>
      </div>
    </main>

    <!-- Lightbox Modal -->
    <div 
      v-if="showLightbox" 
      class="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
      @click.self="closeLightbox"
    >
      <div class="relative max-w-6xl max-h-full w-full">
        <!-- Botão fechar (X) -->
        <button
          @click="closeLightbox"
          class="absolute -top-16 right-0 text-white hover:text-amber-300 transition-colors duration-300 z-10 bg-black/50 hover:bg-black/70 rounded-full p-3"
          aria-label="Fechar lightbox"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>

        <!-- Container da imagem -->
        <div class="relative bg-black/30 rounded-lg p-2">
          <!-- Imagem do lightbox -->
          <img
            :src="currentPhoto.url"
            :alt="currentPhoto.alt"
            class="max-w-full max-h-[80vh] object-contain rounded-lg"
          />
          
          <!-- Navegação - Anterior -->
          <button
            v-if="filteredPhotos.length > 1"
            @click.stop="prevPhoto"
            class="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
            aria-label="Foto anterior"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
            </svg>
          </button>
          
          <!-- Navegação - Próximo -->
          <button
            v-if="filteredPhotos.length > 1"
            @click.stop="nextPhoto"
            class="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
            aria-label="Próxima foto"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>
        </div>

        <!-- Informações da foto -->
        <div class="text-white mt-6 text-center bg-black/30 rounded-lg p-4 backdrop-blur-sm">
          <h3 class="font-serif text-2xl font-semibold">{{ currentPhoto.title }}</h3>
          <p class="text-white/80 mt-2 max-w-2xl mx-auto">{{ currentPhoto.description }}</p>
          <div class="flex justify-center items-center gap-4 mt-3">
            <span class="inline-block px-4 py-1 bg-amber-600 rounded-full text-sm font-medium">
              {{ currentPhoto.category }}
            </span>
            <span class="text-white/60 text-sm">
              {{ currentLightboxIndex + 1 }} / {{ filteredPhotos.length }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Back to Top Button -->
    <button
      v-show="showBackToTop"
      @click="scrollToTop"
      class="fixed bottom-8 right-8 bg-amber-600 hover:bg-amber-700 text-white p-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 z-40"
      aria-label="Voltar ao topo"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
      </svg>
    </button>

    <Footer />
  </div>
</template>

<script>
import Navigation from '../components/Navigation.vue'
import Footer from '../components/Footer.vue'

export default {
  name: 'PortfolioCompleto',
  components: {
    Navigation,
    Footer
  },
  data() {
    return {
      loading: true,
      activeFilter: 'Todos',
      showLightbox: false,
      currentLightboxIndex: 0,
      showBackToTop: false,
      filters: ['Todos', 'Cachorros', 'Gatos', 'Família', 'Filhotes', 'Ação'],
      photos: [
        {
          id: 1,
          url: 'https://images.unsplash.com/photo-1554456854-55a089fd4cb2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
          alt: 'Cachorro feliz correndo no parque',
          title: 'Alegria em Movimento',
          description: 'Golden Retriever aproveitando o dia no parque',
          category: 'Ação'
        },
        {
          id: 2,
          url: 'https://images.unsplash.com/photo-1660561236676-13382352d8b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
          alt: 'Close de olhar de cachorro',
          title: 'Olhar Profundo',
          description: 'Momentos de conexão através do olhar',
          category: 'Cachorros'
        },
        {
          id: 3,
          url: 'https://images.unsplash.com/photo-1577831111734-8a06d98d25b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
          alt: 'Família com pet',
          title: 'Laços Eternos',
          description: 'O amor incondicional entre tutores e seus pets',
          category: 'Família'
        },
        {
          id: 4,
          url: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
          alt: 'Gato elegante',
          title: 'Elegância Felina',
          description: 'A sofisticação natural dos gatos',
          category: 'Gatos'
        },
        {
          id: 5,
          url: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
          alt: 'Filhote de cachorro',
          title: 'Inocência',
          description: 'Os primeiros meses de descobertas',
          category: 'Filhotes'
        },
        {
          id: 6,
          url: 'https://images.unsplash.com/photo-1679056400648-0191730ec32c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
          alt: 'Cachorro brincando na água',
          title: 'Diversão Aquática',
          description: 'Momentos de pura alegria no verão',
          category: 'Ação'
        },
        {
          id: 7,
          url: 'https://images.unsplash.com/photo-1551334787-21e6bd3ab135?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
          alt: 'Filhote dormindo',
          title: 'Sono Tranquilo',
          description: 'A paz de um filhote descansando',
          category: 'Filhotes'
        },
        {
          id: 8,
          url: 'https://images.unsplash.com/photo-1489777404823-acccdc7d9994?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
          alt: 'Gato curioso',
          title: 'Curiosidade',
          description: 'Explorando o mundo com olhos atentos',
          category: 'Gatos'
        },
        {
          id: 9,
          url: 'https://images.unsplash.com/photo-1748792709556-aa7fdd0b2a2a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
          alt: 'Gato preto elegante',
          title: 'Mistério Negro',
          description: 'A elegância misteriosa dos gatos pretos',
          category: 'Gatos'
        },
        {
          id: 10,
          url: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
          alt: 'Cachorro pastor',
          title: 'Guardião Fiel',
          description: 'A lealdade de um pastor alemão',
          category: 'Cachorros'
        },
        {
          id: 11,
          url: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
          alt: 'Cachorro labrador',
          title: 'Amigo Leal',
          description: 'A energia contagiante de um labrador',
          category: 'Cachorros'
        },
        {
          id: 12,
          url: 'https://images.unsplash.com/photo-1655761167947-cb93277c192c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
          alt: 'Família com pets',
          title: 'Família Completa',
          description: 'O amor que une todos os membros da família',
          category: 'Família'
        }
      ]
    }
  },
  computed: {
    filteredPhotos() {
      if (this.activeFilter === 'Todos') {
        return this.photos
      }
      return this.photos.filter(photo => photo.category === this.activeFilter)
    },
    currentPhoto() {
      return this.filteredPhotos[this.currentLightboxIndex] || {}
    }
  },
  mounted() {
    // Simular loading
    setTimeout(() => {
      this.loading = false
    }, 1000)

    // Back to top button
    window.addEventListener('scroll', this.handleScroll)
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll)
    document.removeEventListener('keydown', this.handleKeydown)
  },
  methods: {
    openLightbox(index) {
      this.currentLightboxIndex = index
      this.showLightbox = true
      document.body.style.overflow = 'hidden'
      // Adicionar listener para tecla ESC
      document.addEventListener('keydown', this.handleKeydown)
    },
    closeLightbox() {
      this.showLightbox = false
      document.body.style.overflow = 'auto'
      // Remover listener da tecla ESC
      document.removeEventListener('keydown', this.handleKeydown)
    },
    handleKeydown(event) {
      // Fechar com ESC
      if (event.key === 'Escape') {
        this.closeLightbox()
      }
      // Navegação com setas (opcional)
      if (event.key === 'ArrowRight') {
        this.nextPhoto()
      }
      if (event.key === 'ArrowLeft') {
        this.prevPhoto()
      }
    },
    nextPhoto() {
      this.currentLightboxIndex = (this.currentLightboxIndex + 1) % this.filteredPhotos.length
    },
    prevPhoto() {
      this.currentLightboxIndex = this.currentLightboxIndex === 0 
        ? this.filteredPhotos.length - 1 
        : this.currentLightboxIndex - 1
    },
    handleScroll() {
      this.showBackToTop = window.scrollY > 500
    },
    scrollToTop() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    }
  }
}
</script>

<style scoped>
/* Animações suaves para o lightbox */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Scroll personalizado */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #fef3c7;
}

::-webkit-scrollbar-thumb {
  background: #f59e0b;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #d97706;
}
</style>