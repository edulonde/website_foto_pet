<template>
  <nav class="fixed w-full bg-white/90 backdrop-blur-sm z-50 shadow-sm transition-all duration-300">
    <div class="container mx-auto px-6 py-4">
      <div class="flex justify-between items-center">
        <!-- Logo -->
        <router-link to="/" class="font-serif text-2xl text-amber-900 font-semibold hover:text-amber-700 transition-colors">
          Marina Costa
        </router-link>

        <!-- Desktop Menu -->
        <div class="hidden md:flex space-x-8">
          <a 
            v-for="item in navigation" 
            :key="item.name" 
            :href="item.href"
            @click.prevent="handleNavigation(item.href)"
            class="text-amber-800 hover:text-amber-600 transition-colors duration-300 font-medium cursor-pointer"
            :class="{ 'text-amber-600 font-semibold': isActiveLink(item.href) }"
          >
            {{ item.name }}
          </a>
        </div>

        <!-- Mobile Menu Button -->
        <button 
          @click="toggleMobileMenu"
          class="md:hidden text-amber-800 hover:text-amber-600 transition-colors p-2 rounded-lg"
          aria-label="Abrir menu"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path 
              v-if="!mobileMenuOpen"
              stroke-linecap="round" 
              stroke-linejoin="round" 
              stroke-width="2" 
              d="M4 6h16M4 12h16M4 18h16"
            />
            <path 
              v-else
              stroke-linecap="round" 
              stroke-linejoin="round" 
              stroke-width="2" 
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <!-- Mobile Menu -->
      <div 
        v-if="mobileMenuOpen"
        class="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-sm shadow-lg border-t border-amber-100"
      >
        <div class="container mx-auto px-6 py-4">
          <div class="flex flex-col space-y-4">
            <a 
              v-for="item in navigation" 
              :key="item.name" 
              :href="item.href"
              @click.prevent="handleNavigation(item.href)"
              class="text-amber-800 hover:text-amber-600 transition-colors duration-300 font-medium py-2 px-4 rounded-lg hover:bg-amber-50 cursor-pointer"
              :class="{ 'text-amber-600 font-semibold bg-amber-50': isActiveLink(item.href) }"
            >
              {{ item.name }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'Navigation',
  data() {
    return {
      mobileMenuOpen: false,
      navigation: [
        { name: 'Início', href: '/' },
        { name: 'Sobre', href: '/#sobre' },
        { name: 'Serviços', href: '/#servicos' },
        { name: 'Portfólio', href: '/portfolio-completo' },
        { name: 'Contato', href: '/#contato' }
      ]
    }
  },
  methods: {
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen
    },
    closeMobileMenu() {
      this.mobileMenuOpen = false
    },
    handleNavigation(href) {
      this.closeMobileMenu()
      
      if (href === '/') {
        // Se for a home, navega normalmente
        this.$router.push('/')
      } else if (href.includes('#')) {
        // Se tem âncora, faz scroll suave
        const [path, anchor] = href.split('#')
        
        if (this.$route.path !== path) {
          // Se não está na página certa, navega primeiro
          this.$router.push(path).then(() => {
            this.scrollToAnchor(anchor)
          })
        } else {
          // Já está na página certa, só faz scroll
          this.scrollToAnchor(anchor)
        }
      } else {
        // Navegação normal
        this.$router.push(href)
      }
    },
    scrollToAnchor(anchor) {
      setTimeout(() => {
        const element = document.getElementById(anchor)
        if (element) {
          const offset = 80 // Altura da navbar
          const elementPosition = element.offsetTop - offset
          
          window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
          })
        }
      }, 100)
    },
    isActiveLink(href) {
      if (href === '/') {
        return this.$route.path === '/'
      }
      
      if (href.includes('#')) {
        const [path, anchor] = href.split('#')
        return this.$route.path === path && window.location.hash === `#${anchor}`
      }
      
      return this.$route.path === href
    }
  },
  watch: {
    '$route'() {
      this.closeMobileMenu()
    }
  }
}
</script>