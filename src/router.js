import { createRouter, createWebHistory } from 'vue-router'

//importar los componentes
import Ingresopagos from './components/Ingresopagos.vue'
import Respuestas from './components/Respuestas.vue'

const routes = [
    //definición de la ruta raíz
    { path: '/', redirect: '/ingresopagos' },

    //definición de las rutas activas
    { path: '/ingresopagos', component: Ingresopagos },
    { path: '/respuestas', component: Respuestas },

    //definición de las rutas no existentes
    { path: '/:pathmatch(.*)*', redirect: '/ingresopagos' },

]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router