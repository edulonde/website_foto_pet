<template>
  <section id="sobre" class="py-20 bg-white">
    <div class="container mx-auto px-6">
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div class="relative">
          <div class="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=800&q=80" 
              alt="Marina Costa" 
              class="w-full h-[500px] object-cover"
            >
          </div>
          <div class="absolute -bottom-6 -right-6 w-48 h-48 bg-amber-200 rounded-full z-0"></div>
        </div>
        <div class="space-y-6">
          <h2 class="font-serif text-4xl md:text-5xl text-amber-900">Olá, eu sou a Marina</h2>
          <p class="text-lg text-amber-700 leading-relaxed">
            Sou uma apaixonada por capturar os momentos mais puros e genuínos da vida: 
            aqueles que compartilhamos com nossos animais de estimação.
          </p>
          <p class="text-amber-600 leading-relaxed">
            Minha jornada na fotografia começou com um amor profundo por contar histórias 
            através das imagens. Decidi transformar essa paixão em minha profissão, 
            investindo em uma formação completa em fotografia.
          </p>
          <div class="grid grid-cols-2 gap-4 pt-6">
            <div 
              v-for="stat in stats" 
              :key="stat.label" 
              class="text-center p-4 bg-amber-50 rounded-lg"
            >
              <div class="font-serif text-2xl text-amber-600 font-semibold">{{ stat.value }}</div>
              <div class="text-amber-700 text-sm">{{ stat.label }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'About',
  data() {
    return {
      stats: [
        { value: '100+', label: 'Pets Fotografados' },
        { value: '5+', label: 'Anos de Experiência' },
        { value: '98%', label: 'Clientes Satisfeitos' },
        { value: '∞', label: 'Amor por Animais' }
      ]
    }
  }
}
</script>
