import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import PortfolioCompleto from '../views/PortfolioCompleto.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/portfolio-completo',
    name: 'PortfolioCompleto',
    component: PortfolioCompleto
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router