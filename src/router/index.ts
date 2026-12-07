import { createRouter, createWebHashHistory } from "vue-router";
import Domus from "../paginae/domus/Domus.vue";
import Batman from "../paginae/batman/Batman.vue";
import Primus from "../paginae/simpsons/Primus.vue";
import Responsum from "../paginae/responsum/Responsum.vue";
import Layout from "@/paginae/simpsons/Layout.vue";
import Circa from "@/paginae/simpsons/Circa.vue";
import Collectione from "@/paginae/simpsons/Collectione.vue";
import Character from "@/paginae/simpsons/Character.vue";
import Canvas from "@/paginae/canvas/Canvas.vue";









export const router = createRouter ({
    history: createWebHashHistory(import.meta.env.BASE_URL),        // (import.meta.env.BASE_URL) siempre se pone
    routes: [
        {
            path: "/",
            name: "home",
            component: Domus
        },
        {
            path: "/canvas",
            name: "canvas",
            component: Canvas
        },
        {
            path: "/batman",
            name: "batman",
            component: Batman
        },
        {
            path: "/simpsons",
            children:[
                {
                    path:'',  // /simpsons
                    name: 'simpsons',
                    component: Primus
                },
                {
                    path:'about',
                    component: Layout,
                    children:[
                        {
                            path:'',  // /simpsons/about
                            name:'simpsons-about',
                            component: Circa
                        }
                    ]
                },
                {
                    path:'gallery',
                    component: Layout,
                    children:[
                        {
                            path:'',  // /simpsons/gallery
                            name:'simpsons-characters',
                            component: Collectione
                        },
                        {
                            path:':id',  // /simpsons/gallery/el personaje que pongas
                            name:'simpsons-character',
                            component: Character
                        }
                    ]
                }

            ]
        },
        {
            path: "/indecision",
            name: "indecision",
            component: Responsum
        },
       
         {
            path: "/:pathMatch(.*)*",
            redirect:"/",
        }
    ]
})