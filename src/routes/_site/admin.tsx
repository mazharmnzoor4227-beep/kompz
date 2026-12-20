import { createFileRoute } from "@tanstack/react-router";
import { AdminPage } from "../-pages/store-page";
export const Route = createFileRoute("/_site/admin")({ component: AdminPage });
