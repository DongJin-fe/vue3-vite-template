import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import { appRoutes } from '@/router/app-routes.ts'


const routes: Array<RouteRecordRaw> = appRoutes

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
})



// router.afterEach( async (to: any, from: any) => {
//
// })

router.beforeEach(async (to: any, from: any) => {
    console.log('to', to)
    console.log('from', from)
    if (to.matched.some((record: any) => record.meta.requiresAuth)) {


        await router.push({ name: from.name })

    }

})

export default router
