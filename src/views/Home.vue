<template>
  <div class="min-h-screen bg-cream-50">
    <Navigation />
    <Hero />
    <About />
    <Services />
    <Portfolio />
    <FreeGuide />
    <Footer />
  </div>
</template>

<script>
import Navigation from '../components/Navigation.vue'
import Hero from '../components/Hero.vue'
import About from '../components/About.vue'
import Services from '../components/Services.vue'
import Portfolio from '../components/Portfolio.vue'
import FreeGuide from '../components/FreeGuide.vue'
import Footer from '../components/Footer.vue'

export default {
  name: 'Home',
  components: {
    Navigation,
    Hero,
    About,
    Services,
    Portfolio,
    FreeGuide,
    Footer
  }
}
</script>