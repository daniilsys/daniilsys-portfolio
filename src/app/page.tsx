import Home from "@/components/home/Home";
import { LocaleTitle } from "@/lib/i18n";
import { projects } from "@/lib/projects";
import { getAllProjectStats } from "@/lib/stats";
import { SITE_TITLE } from "@/lib/site";

// GitHub / crates.io numbers are refreshed at most once an hour (ISR).
export const revalidate = 3600;

export default async function Page() {
  const stats = await getAllProjectStats(projects);
  return (
    <>
      <LocaleTitle titles={SITE_TITLE} />
      <Home stats={stats} />
    </>
  );
}
