import Image from "next/image";
import BookshelfRow from "@/components/home/BookshelfRow";
import ProjectList from "@/components/home/ProjectList";
import LocalTime from "@/components/home/LocalTime";
import { LabelRow, pipeClass, Row, Section, type PhoneLayout } from "@/components/home/Rows";
import { PhoneRow } from "@/components/home/PhoneRow";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { builtMonth, getChessRapid, streakToday } from "@/lib/live";
import { enter, linkClass } from "@/lib/styles";
import { cn } from "@/lib/utils";

// Extras on a phone: a narrower label column, so the values get the room.
const tight =
  "[&_[data-label-row]]:max-sm:grid-cols-[72px_minmax(0,1fr)] [&_[data-label-row]]:max-sm:gap-2.5 [&_[data-label-row]]:max-[374px]:grid-cols-[64px_minmax(0,1fr)] [&_[data-label-row]]:max-[374px]:text-[13px]";

export async function HomeView({ layout }: { layout: PhoneLayout }) {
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
    <div className="mx-auto w-full max-w-[788px] px-6 max-[359px]:px-4 pb-24 pt-24 min-[1200px]:max-w-[1196px]">
      <main className={cn("max-w-[740px]", layout !== "now" && tight)}>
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
            <p className={cn("text-secondary", layout !== "now" && "max-[374px]:text-[13px] max-[374px]:leading-6")}>
              {layout === "now" ? (
                site.headline
              ) : (
                <>
                  EE @ UBC |<span className="max-sm:sr-only"> SWE @ Advizr |</span>{" "}
                  Incoming SWE @ Bosch
                </>
              )}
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
          {site.work.map((job) =>
            layout === "now" ? (
              <Row
                key={job.name}
                name={job.name}
                detail={job.role}
                note={job.when}
                skills={job.skills}
              />
            ) : (
              <PhoneRow
                key={job.name}
                layout={layout}
                name={job.name}
                detail={job.role}
                note={job.when}
                skills={job.skills}
              />
            )
          )}
        </Section>

        <ProjectList layout={layout} projects={projects} className={enter[3]} />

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
