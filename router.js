import { createRouter, createWebHistory } from 'vue-router'
import Home from './views/Home.vue'
import Login from './views/Login.vue'
import Register from './views/Register.vue'
import Articles from './views/Articles.vue'
import Documents from './views/Documents.vue'
import Discussion from './views/Discussion.vue'
import Profile from './views/Profile.vue'
import GoogleCallback from './views/GoogleCallback.vue'

// Import untuk admin opd dan user
import ViewAdOpd from './views/viewsAdOpd/viewsAdOpd.vue'
import ViewUser from './views/viewsUser/viewsUser.vue'

// Import komponen artikel detail
import ArticleDetail from './components/ArticleDetail.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/login', name: 'Login', component: Login },
  { path: '/register', name: 'Register', component: Register },
  { path: '/articles', name: 'Articles', component: Articles },
  { path: '/articles/:id', name: 'ArticleDetail', component: ArticleDetail }, // Tambahkan route detail artikel
  { path: '/documents', name: 'Documents', component: Documents },
  { path: '/discussion', name: 'Discussion', component: Discussion },
  { path: '/profile', name: 'Profile', component: Profile },
  { path: '/google-callback', name: 'GoogleCallback', component: GoogleCallback },

  // Halaman Unauthorized
  {
    path: '/unauthorized',
    name: 'Unauthorized',
    component: () => import('./views/Unauthorized.vue')
  },

  // Admin OPD - Menggantikan Admin Kabupaten
  {
    path: '/admin-opd',
    name: 'ViewAdOpd',
    component: ViewAdOpd,
    meta: { requiresAuth: true, requiresAdmin: 'admin_opd' }
  },

  // User biasa
  {
    path: '/user',
    name: 'ViewUser',
    component: ViewUser,
    meta: { requiresAuth: true, requiresAdmin: 'user' }
  },

  // Fallback jika tidak ada route
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('./views/NotFound.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation guard
router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true'
  const userRole = localStorage.getItem('userRole') || 'user'

  if (to.meta.requiresAuth && !isAuthenticated) {
    next('/login')
  } else if (to.meta.requiresAdmin && userRole !== to.meta.requiresAdmin) {
    next('/unauthorized')
  } else {
    next()
  }
})

export default router