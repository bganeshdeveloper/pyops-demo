import { Cta, PageHero } from "@/components/ui";
import { meta } from "@/lib/seo";
import { getJobs } from "@/lib/content";
import { site } from "@/lib/site";

export const generateMetadata = () => meta("/careers", "Careers", "Careers at PyOps Tech Solutions.");

export default async function Page() {
  const jobs = await getJobs();
  return (
    <>
      <PageHero title="Careers" intro="Build useful software with us." crumbs={[["Careers", "/careers"]]} />
      <div className="wrap section space-y-5">
        {jobs.length ? jobs.map((j) => <section key={j.slug} className="card"><h2 className="text-xl font-semibold">{j.title}</h2><p className="text-sm text-cobalt">{j.location}</p><p className="mt-2 text-muted">{j.summary}</p><div className="mt-3 whitespace-pre-line text-sm">{j.body}</div>{site.email && <a className="btn-primary mt-4" href={`mailto:${site.email}?subject=${encodeURIComponent("Application: " + j.title)}`}>Apply by email</a>}</section>)
          : <p className="card text-muted">There are no open roles right now.{site.email ? ` You can still introduce yourself at ${site.email}.` : ""}</p>}
      </div>
    </>
  );
}
