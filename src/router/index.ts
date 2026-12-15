import type { RouteRecordRaw, RouterScrollBehavior } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

export const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/work', name: 'work', component: () => import('@/views/WorkView.vue') },
  {
    path: '/case-studies/:slug',
    name: 'case-study',
    component: () => import('@/views/CaseStudyView.vue'),
  },
  { path: '/services', name: 'services', component: () => import('@/views/ServicesView.vue') },
  {
    path: '/prototypes',
    name: 'prototypes',
    component: () => import('@/views/PrototypesView.vue'),
  },
  { path: '/about', name: 'about', component: () => import('@/views/AboutView.vue') },
  {
    path: '/dallas-fort-worth',
    name: 'dallas-fort-worth',
    component: () => import('@/views/DallasFortWorthView.vue'),
  },
  { path: '/book', name: 'book', component: () => import('@/views/BookView.vue') },
  { path: '/privacy', name: 'privacy', component: () => import('@/views/PrivacyView.vue') },
  // Old URLs from the previous site (static redirect pages also exist in /public for direct visits)
  { path: '/contact', redirect: '/book' },
  { path: '/experience', redirect: '/about' },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
  },
]

export const scrollBehavior: RouterScrollBehavior = (to, _from, saved) => {
  if (saved) return saved
  if (to.hash) return { el: to.hash }
  return { top: 0 }
}
