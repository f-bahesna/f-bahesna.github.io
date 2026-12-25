import {createRouter, createWebHistory} from "vue-router";
import Home from '/src/components/Home.vue'
import About from '/src/view/About.vue'

const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home,
    },
    {
        path: '/about',
        name: 'About',
        component: About
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition
        }
        if (to.hash) {
            const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
            return {
                el: to.hash,
                top: 56, // height of the sticky navbar
                behavior: reduceMotion ? 'auto' : 'smooth',
            }
        }
        return { top: 0 }
    },
})

export default router
