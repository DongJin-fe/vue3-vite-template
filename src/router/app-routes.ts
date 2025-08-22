import {
    parentRouterPath,
    RouterName,
    RouterPath,
} from '@/types/router-type.ts'
import NotFound from '@/views/NotFound.vue'
import LoginLayout from '@/components/layout/LoginLayout.vue'
import AppLayout from '@/components/layout/AppLayout.vue'


export const appRoutes: any[] = [
    {
        path: '/',
        redirect: `/${parentRouterPath.App}/${RouterPath.Home}`
    },
    {
        path: `/${parentRouterPath.App}/${RouterPath.Home}`,
        name: RouterName.Home,
        component: () => import('@/views/HomeView.vue'),
        meta: {
            layout: AppLayout,
            requiresAuth: false,
        },
        props: (route: any) => ({...route.params, query: route.query}),
    },
    {
        path: '/not-found',
        name: RouterName.NotFound,
        component: NotFound,
        meta: {
            layout: LoginLayout,
        },
    },
    {
        path: '/:pathMatch(.*)*',
        component: NotFound,
        // component: () => import('@/views/invalid/NotFound.vue'),
        meta: {
            layout: LoginLayout,
        },
    },

    // 관리자 메뉴 START
    // {
    //     path: '/admin',
    //     name: RouterName.Admin,
    //     redirect: '/admin/user',
    //     component: () => import('@/views/admin/Admin.vue'),
    //     meta: {
    //         layout: AdminLayout,
    //         requiresAuth: true,
    //         menu: { target: '_blank' },
    //     },
    //     children: adminRoutes,
    // },
    // 관리자 메뉴 END

]
