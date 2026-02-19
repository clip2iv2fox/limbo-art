import { createRouter, createWebHistory } from "vue-router";

// Ленивая загрузка страниц (будем добавлять по мере создания)
const Home = () => import("../pages/Home.vue");
const Catalog = () => import("../pages/Catalog.vue");
const Artist = () => import("../pages/Artist.vue");
const Painting = () => import("../pages/Painting.vue");

const routes = [
  {
    path: "/",
    name: "home",
    component: Home,
    meta: { title: "LIMBO" },
  },
  {
    path: "/catalog",
    name: "catalog",
    component: Catalog,
    meta: { title: "Каталог" },
  },
  {
    path: "/catalog/:id",
    name: "painting",
    component: Painting,
    meta: { title: "Работа" },
  },
  {
    path: "/artist/:id",
    name: "artist",
    component: Artist,
    meta: { title: "Художник" },
  },
  // Редирект для всех несуществующих маршрутов на главную
  {
    path: "/:pathMatch(.*)*",
    redirect: "/"
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // Скроллим к началу страницы при переходе
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  },
});

// Глобальный guard для установки заголовка страницы
router.beforeEach((to, from, next) => {
  document.title = to.meta.title || "LIMBO";
  next();
});

export default router;