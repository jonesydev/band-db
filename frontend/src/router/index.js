import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth.js'
import HomeView from '@/views/HomeView.vue'
import ArtistView from '@/views/ArtistView.vue'
import AlbumView from '@/views/AlbumView.vue'
import LabelView from '@/views/LabelView.vue'
import PersonnelView from '@/views/PersonnelView.vue'
import AboutView from '@/views/AboutView.vue'
import LoginView from '@/views/LoginView.vue'


const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/api/', name: 'home', component: HomeView },
    { path: '/api/about', name: 'about', component: AboutView },
    { path: '/api/login', name: 'login', component: LoginView },
    { path: '/api/artist', name: 'artist', component: ArtistView, requireAuth: true },
    { path: '/api/album', name: 'album', component: AlbumView , requireAuth: true },
    { path: '/api/label', name: 'label', component: LabelView, requireAuth: true },
    { path: '/api/personnel', name: 'personnel', component: PersonnelView, requireAuth: true },    
  ]
})

router.beforeEach((to, from) => {
  const authStore = useAuthStore();
  if (to.meta.requireAuth && !authStore.isAuthenticated && to.name !== 'login') {
    return { name: 'login' }
  } 
});

export default router
