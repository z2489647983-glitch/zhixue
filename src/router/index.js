import { createRouter, createWebHashHistory } from "vue-router";

const routes = [
  { path: "/", redirect: "/student/dashboard" },
  {
    path: "/student/dashboard",
    component: () => import("../views/student/DashBoard.vue"),
  },
  {
    path: "/student/mistakes",
    component: () => import("../views/student/Mistakes.vue"),
  },
  {
    path: "/teacher/grading",
    component: () => import("../views/teacher/Grading.vue"),
  },
  {
    path: "/teacher/analytics",
    component: () => import("../views/teacher/Analytics.vue"),
  },
];

export const router = createRouter({
  history: createWebHashHistory(),
  routes,
});
