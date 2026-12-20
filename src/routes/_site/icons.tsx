import { createFileRoute } from "@tanstack/react-router";
import { IconsPage } from "../-pages/icons-page";
export const Route = createFileRoute("/_site/icons")({ component: () => <IconsPage /> });
