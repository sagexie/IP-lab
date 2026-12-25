import { createRouter, createWebHistory, type RouteRecordRaw, type RouterHistory } from "vue-router";
import { useSessionStore } from "../stores/session";
import EventsPage from "../pages/EventsPage.vue";

declare module "vue-router" {
  interface RouteMeta {
    organiserOnly?: boolean;
  }
}

export const routes: RouteRecordRaw[] = [
  { path: "/", name: "events", component: EventsPage },
  // Lazy-loaded: each page is a separate file, downloaded only when it is first opened
  {
    path: "/events/new",
    name: "event-new",
    component: () => import("../pages/NewEventPage.vue"),
    meta: { organiserOnly: true },
  },
  // Only digits match, so "/events/abc" falls through to the not-found page
  {
    path: "/events/:id(\\d+)",
    name: "event-detail",
    component: () => import("../pages/EventDetailPage.vue"),
    props: true,
  },
  { path: "/my-bookings", name: "my-bookings", component: () => import("../pages/MyBookingsPage.vue") },
  { path: "/:pathMatch(.*)*", name: "not-found", component: () => import("../pages/NotFoundPage.vue") },
];

export function makeRouter(history: RouterHistory = createWebHistory()) {
  const router = createRouter({ history, routes });

  // Runs before every navigation. Returning a route redirects there.
  router.beforeEach(to => {
    if (to.meta.organiserOnly && !useSessionStore().isOrganiser) {
      return { name: "events", query: { denied: "1" } };
    }
  });

  return router;
}
