import { createFileRoute } from "@tanstack/react-router";
import { loaderHead } from "@/lib/head";
import { CategoryPage, loadCategoryPage } from "../../-pages/category-page";

export const Route = createFileRoute("/_site/sections/")({
  loader: () => loadCategoryPage({ category: "sections" }),
  head: loaderHead,
  component: function Page() {
    return <CategoryPage data={Route.useLoaderData()} />;
  },
});
