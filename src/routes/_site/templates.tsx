import { createFileRoute } from "@tanstack/react-router";
import { StorePage } from "../-pages/store-page";
export const Route = createFileRoute("/_site/templates")({ component: () => <StorePage kind="Templates" /> });
