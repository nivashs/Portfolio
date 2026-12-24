import Link from "next/link";
import ProjectPreview from "@/components/ProjectPreview";
import houndPoster from "../../public/images/projects/hound-ai.jpg";
import houndDarkPoster from "../../public/images/projects/hound-ai-dark.jpg";

const demoUrl = "https://hound.nivash.xyz";
const codeUrl = "https://github.com/nivashs/Hound-AI";

// One preview for each site theme. CSS shows the matching one, so it never flashes the wrong theme.
const previews = [
  { theme: "light", image: houndPoster, videoSrc: "/videos/hound-ai-preview.mp4", className: "dark:hidden" },
  { theme: "dark", image: houndDarkPoster, videoSrc: "/videos/hound-ai-preview-dark.mp4", className: "hidden dark:block" },
];

const HoundProject = () => (
  <article
    aria-labelledby="hound-project-title"
    className="overflow-hidden rounded-3xl border border-dark/20 bg-light text-dark shadow-xl dark:border-light/25 dark:bg-dark dark:text-light"
  >
    <div className="p-10 lg:p-8 sm:p-5">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[0.16em]">
        <span className="text-primary dark:text-primaryDark">01 / Featured work</span>
        <span className="text-dark/60 dark:text-light/60">Personal project · Education technology</span>
      </div>

      <div className="grid grid-cols-[1.1fr_1fr] items-start gap-9 lg:grid-cols-1 lg:gap-7">
        <div>
          {previews.map(({ theme, image, videoSrc, className }) => (
            <div key={theme} className={className}>
              <ProjectPreview
                title="Hound-AI college knowledge assistant"
                image={image}
                videoSrc={videoSrc}
                link={demoUrl}
                linkLabel="Open the Hound-AI live demo in a new tab"
                previewLabel="12s"
                className="border border-dark/10 dark:border-light/20"
                sizes="(max-width: 1023px) 100vw, 50vw"
                priority
              />
            </div>
          ))}
          <p className="mt-3 text-xs leading-relaxed text-dark/65 dark:text-light/65">
            Hover to preview. Select the preview to open the live demo, and sign
            in as a student or teacher with one click.
          </p>
        </div>

        <div>
          <h2 id="hound-project-title" className="text-5xl font-bold tracking-tight xl:text-4xl sm:text-3xl">
            Hound-AI
          </h2>
          <p className="mt-2 text-xl font-semibold leading-snug sm:text-lg">
            College Knowledge Assistant with Role-Based RAG
          </p>
          <p className="mt-4 text-sm leading-7">
            Built an assistant that answers questions from college documents and
            cites the source of every answer, using Python, FastAPI, LangGraph
            and Pinecone, with a choice of Google Gemini or Amazon Bedrock.
            Search is filtered by role, so teacher-only files such as answer
            keys never reach the model when a student asks. Students are guided
            through homework, while teachers get direct answers.
          </p>
          <p className="mt-3 text-sm leading-7">
            Deployed on AWS with Docker and GitHub Actions, behind a Cloudflare
            Tunnel. An evaluation suite of more than 50 questions checks accuracy,
            citations and data leaks.
          </p>
          <ul aria-label="Technologies used in Hound-AI" className="mt-5 flex list-none flex-wrap gap-2">
            {["RAG", "LLM Evaluation", "Python", "FastAPI", "LangGraph", "LangSmith", "Pinecone", "PostgreSQL", "Google Gemini", "Amazon Bedrock", "AWS EC2", "Amazon S3", "Amazon ECR", "Docker", "GitHub Actions"].map((tech) => (
              <li key={tech} className="rounded-full border border-dark/20 px-3 py-1 text-xs font-medium dark:border-light/25">{tech}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link href={demoUrl} target="_blank" rel="noreferrer" className="rounded-xl bg-dark px-5 py-3 text-sm font-semibold text-light transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 dark:bg-light dark:text-dark">
              Try the live demo ↗
            </Link>
            <Link href="/videos/hound-ai-detailed-demo.mp4" target="_blank" rel="noreferrer" className="rounded-xl border border-dark/30 px-5 py-3 text-sm font-semibold transition-colors hover:bg-dark/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 dark:border-light/40 dark:hover:bg-light/10">
              Watch detailed demo · 2:16
            </Link>
            <Link href={codeUrl} target="_blank" rel="noreferrer" className="rounded-xl border border-dark/30 px-5 py-3 text-sm font-semibold transition-colors hover:bg-dark/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 dark:border-light/40 dark:hover:bg-light/10">
              View code on GitHub
            </Link>
          </div>
        </div>
      </div>
    </div>
  </article>
);

export default HoundProject;
