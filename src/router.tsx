import { QueryClient } from "@tanstack/react-query";
import { createRouter, type Router } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

let router: Router | undefined;

export const getRouter = (): Router => {
  if (!router) {
    const queryClient = new QueryClient();
    router = createRouter({
      routeTree,
      context: { queryClient },
      scrollRestoration: true,
      defaultPreloadStaleTime: 0,
    });
  }
  return router;
};
