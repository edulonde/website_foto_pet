<template>
  <section id="guia" class="py-20 bg-gradient-to-br from-amber-100 to-rose-100">
    <div class="container mx-auto px-6">
      <div class="max-w-4xl mx-auto text-center">
        <h2 class="font-serif text-4xl md:text-5xl text-amber-900 mb-6">
          Guia Gratuito: 5 Dicas para Fotos Incríveis do seu Pet
        </h2>
        <p class="text-xl text-amber-700 mb-8 leading-relaxed">
          Aprenda técnicas simples para capturar a personalidade única do seu companheiro usando apenas seu celular
        </p>
        <div class="bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto">
          <form @submit.prevent="downloadGuide" class="space-y-6">
            <div class="grid md:grid-cols-2 gap-4">
              <input 
                v-model="form.name" 
                type="text" 
                placeholder="Seu nome" 
                class="px-4 py-3 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
              <input 
                v-model="form.email" 
                type="email" 
                placeholder="Seu melhor e-mail" 
                class="px-4 py-3 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
            </div>
            <button 
              type="submit" 
              class="w-full bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-lg font-medium transition-colors duration-300 transform hover:scale-105"
            >
              Baixar Guia Gratuito
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'FreeGuide',
  data() {
    return {
      form: {
        name: '',
        email: ''
      }
    }
  },
  methods: {
    downloadGuide() {
      if (this.form.name && this.form.email) {
        alert(`Obrigada, ${this.form.name}! Seu guia será enviado para: ${this.form.email}`);
        this.form.name = '';
        this.form.email = '';
      } else {
        alert('Por favor, preencha todos os campos.');
      }
    }
  }
}
</script>