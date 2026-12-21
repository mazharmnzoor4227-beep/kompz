import { createFileRoute } from "@tanstack/react-router";
import { loaderHead } from "@/lib/head";
import { CategoryPage, loadCategoryPage } from "../../-pages/category-page";

export const Route = createFileRoute("/_site/hero-sections/")({
  loader: () => loadCategoryPage({ category: "hero-sections" }),
  head: loaderHead,
  component: function Page() {
    return <CategoryPage data={Route.useLoaderData()} />;
  },
});
