import Image from "next/image";
import BookshelfRow from "@/components/home/BookshelfRow";
import ProjectList from "@/components/home/ProjectList";
import LocalTime from "@/components/home/LocalTime";
import { LabelRow, pipeClass, Row, Section } from "@/components/home/Rows";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { builtMonth, getChessRapid, streakToday } from "@/lib/live";
import { enter, linkClass } from "@/lib/styles";

// Re-render at most once an hour so the chess rating and the streak stay current.
export const revalidate = 3600;

export default async function Home() {
  const rapid = await getChessRapid(site.chess.username);
  const streak = streakToday(
    site.duolingo.date,
    site.duolingo.streak,
    site.timeZone
  );
  const updated = builtMonth(site.timeZone);

  return (
    // 740px of text, wide enough for a project's description and skills to
    // share one line. On a wide window the container grows so the project
    // preview (360px, 48px to the right) sits inside the centred block.
    <div className="mx-auto w-full max-w-[788px] px-6 pb-24 max-[360px]:px-4 pt-24 min-[1200px]:max-w-[1196px]">
      <main className="max-w-[740px]">
        <header className={`flex items-center gap-3.5 ${enter[0]}`}>
          <Image
            src="/avatar.png"
            alt=""
            width={48}
            height={48}
            priority
            className="h-12 w-12 shrink-0 rounded-full object-cover"
          />
          <div>
            <h1 className="font-medium">{site.name}</h1>
            <p className="text-secondary max-sm:hidden">{site.headline}</p>
            <p className="text-secondary max-[375px]:text-[13px] max-[375px]:leading-6 sm:hidden">
              {site.headlineShort}
            </p>
          </div>
        </header>

        <nav
          aria-label="Links"
          className={`mt-4 flex flex-wrap gap-x-5 gap-y-1 ${enter[1]}`}
        >
          {site.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              download={"download" in link ? link.download : undefined}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className={`inline-flex min-h-11 items-center ${linkClass}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Section title="Work" className={enter[2]}>
          {site.work.map((job) => (
            <Row
              key={job.name}
              name={job.name}
              detail={job.role}
              note={job.when}
              skills={job.skills}
            />
          ))}
        </Section>

        <ProjectList projects={projects} className={enter[3]} />

        <Section title="Extras" className={enter[4]}>
          <BookshelfRow />
          <LabelRow label="Chess">
            <a
              href={site.chess.profile}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {rapid === null ? "chess.com" : `${rapid} rapid on chess.com`}
            </a>
          </LabelRow>
          <LabelRow label="Duolingo">
            {streak}-day streak
            <span aria-hidden className={pipeClass}>
              |
            </span>
            <span className="text-muted">German · Chess</span>
          </LabelRow>
          <LabelRow label="Also">{site.also}</LabelRow>
        </Section>

        <footer className={`mt-16 flex ${enter[5]} flex-wrap justify-between gap-x-4 gap-y-2 text-[13px] text-muted`}>
          <span>
            {site.location}
            <LocalTime timeZone={site.timeZone} />
          </span>
          {updated && <span>Updated {updated}</span>}
        </footer>
      </main>
    </div>
  );
}
