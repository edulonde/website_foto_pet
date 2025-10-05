<template>
  <section id="servicos" class="py-20 bg-amber-50">
    <div class="container mx-auto px-6">
      <div class="text-center mb-16">
        <h2 class="font-serif text-4xl md:text-5xl text-amber-900 mb-4">Como Posso Imortalizar seu Pet</h2>
        <p class="text-xl text-amber-700 max-w-2xl mx-auto">Pacotes cuidadosamente criados para atender cada momento especial</p>
      </div>
      <div class="grid md:grid-cols-3 gap-8">
        <div 
          v-for="service in services" 
          :key="service.name" 
          class="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
        >
          <div class="h-48 overflow-hidden">
            <img :src="service.image" :alt="service.name" class="w-full h-full object-cover">
          </div>
          <div class="p-8">
            <h3 class="font-serif text-2xl text-amber-900 mb-4">{{ service.name }}</h3>
            <p class="text-amber-700 mb-6 leading-relaxed">{{ service.description }}</p>
            <ul class="space-y-3 mb-6">
              <li 
                v-for="feature in service.features" 
                :key="feature" 
                class="flex items-center text-amber-600"
              >
                <svg class="w-5 h-5 text-amber-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                {{ feature }}
              </li>
            </ul>
            <div class="text-center">
              <button class="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-full w-full transition-colors duration-300">
                Saiba Mais
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Services',
  data() {
    return {
      services: [
        {
          name: 'Pacote "Descoberta"',
          description: 'Ideal para capturar a energia contagiante dos filhotes ou uma sessão rápida e descontraída.',
          image: 'https://images.unsplash.com/photo-1447684808650-354ae64db5b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80',
          features: [
            '1 hora de ensaio',
            '15 imagens editadas em alta resolução',
            'Download online em galeria digital',
            'Local a combinar'
          ]
        },
        {
          name: 'Pacote "Companheiro"',
          description: 'Nosso pacote mais popular, perfeito para contar a história completa do seu pet.',
          image: 'https://images.unsplash.com/photo-1642303009474-851f1dd5195f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80',
          features: [
            'Até 2 horas de ensaio',
            '25 imagens editadas em alta resolução',
            '5 fotos impressas 15x21cm',
            'Galeria digital online'
          ]
        },
        {
          name: 'Pacote "Família"',
          description: 'Celebre o amor incondicional entre você e seu pet com fotos que registram esse laço.',
          image: 'https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80',
          features: [
            'Ensaio focado na interação',
            '30 imagens editadas em alta resolução',
            '1 foto de moldura 20x25cm',
            'Até 2 horas de ensaio'
          ]
        }
      ]
    }
  }
}
</script>