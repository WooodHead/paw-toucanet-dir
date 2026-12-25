import { createFileRoute } from "@tanstack/react-router";
import { DirectoryView } from "../components/directory";
import { SiteShell } from "../components/shell";
import { PROD_ORIGIN } from "../lib/constants";
import en from "../lib/i18n/en";
import { buildNoImageSeoHead } from "../lib/seo-head";

export const Route = createFileRoute("/")({
  head: () =>
    buildNoImageSeoHead({
      origin: PROD_ORIGIN,
      pathname: "/",
      locale: "en",
      title: en.metaTitle,
      description: en.metaDesc,
    }),
  component: () => (
    <SiteShell locale="en" t={en}>
      <DirectoryView locale="en" t={en} />
    </SiteShell>
  ),
});
