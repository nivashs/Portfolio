import Image from "next/image";
import Link from "next/link";
import ProjectPreview from "@/components/ProjectPreview";
import watchdogPoster from "../../public/images/projects/watchdog.jpg";
import todayScreen from "../../public/images/projects/watchdog-today.png";
import paymentsScreen from "../../public/images/projects/watchdog-payments.png";
import spendingScreen from "../../public/images/projects/watchdog-spending.png";
import inboxScreen from "../../public/images/projects/watchdog-inbox.png";

const aboutUrl = "/watchdog";

// The app holds real bank data, so every picture and the video use made-up data.
const screens = [
  { name: "Today", image: todayScreen },
  { name: "Payments", image: paymentsScreen },
  { name: "Spending", image: spendingScreen },
  { name: "Inbox", image: inboxScreen },
];

const highlights = [
  {
    title: "Learns by itself",
    text: "After three matching answers in a row for a merchant, it files the next payment without asking. One correction and it starts asking again.",
  },
  {
    title: "Adapts to one person",
    text: "Past corrections are given to the model as examples, so its choices follow personal preferences without retraining a model.",
  },
  {
    title: "Remembers",
    text: "Long-term memory in PostgreSQL keeps learned rules and past answers. Short-term memory understands follow-ups such as \"and last month?\". LangGraph checkpoints let it pause for days and resume where it stopped.",
  },
  {
    title: "Knows when to ask",
    text: "Large, unusual, foreign and incoming payments always need approval. A model's guess never files a payment by itself.",
  },
];

const WatchdogProject = () => (
  <article
    aria-labelledby="watchdog-project-title"
    className="overflow-hidden rounded-3xl border border-dark/20 bg-light text-dark shadow-xl dark:border-light/25 dark:bg-dark dark:text-light"
  >
    <div className="p-10 lg:p-8 sm:p-5">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[0.16em]">
        <span className="text-primary dark:text-primaryDark">02 / Featured work</span>
        <span className="text-dark/60 dark:text-light/60">Personal project · Personal finance and inbox</span>
      </div>

      <div className="grid grid-cols-[1.1fr_1fr] items-start gap-9 lg:grid-cols-1 lg:gap-7">
        <div>
          <ProjectPreview
            title="Watchdog mobile app"
            image={watchdogPoster}
            videoSrc="/videos/watchdog-preview.mp4"
            link={aboutUrl}
            linkLabel="Read about Watchdog in a new tab"
            previewLabel="12s"
            className="border border-dark/10 dark:border-light/20"
            sizes="(max-width: 1023px) 100vw, 50vw"
          />
          <p className="mt-3 text-xs leading-relaxed text-dark/65 dark:text-light/65">
            Hover to preview the mobile app. All names and amounts are made up.
          </p>
          <ul aria-label="Watchdog mobile app screenshots" className="mt-5 grid list-none grid-cols-4 gap-3 sm:gap-2">
            {screens.map(({ name, image }) => (
              <li key={name}>
                <Link href={image.src} target="_blank" rel="noreferrer" aria-label={`Open the ${name} screenshot in a new tab`} className="block overflow-hidden rounded-xl border border-dark/20 transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 dark:border-light/25">
                  <Image src={image} alt={`Watchdog app, ${name} screen`} className="h-auto w-full" sizes="(max-width: 1023px) 22vw, 12vw" />
                </Link>
                <p className="mt-2 text-center text-xs text-dark/65 dark:text-light/65">{name}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 id="watchdog-project-title" className="text-5xl font-bold tracking-tight xl:text-4xl sm:text-3xl">
            Watchdog
          </h2>
          <p className="mt-2 text-xl font-semibold leading-snug sm:text-lg">
            Self-Learning AI Agent for Spending and Email
          </p>
          <p className="mt-4 text-sm leading-7">
            Built an AI agent that turns bank alert emails into a spending record
            and flags the emails that need attention. It works through Telegram
            and a mobile app, and learns from every answer.
          </p>
          <ul aria-label="How Watchdog learns and remembers" className="mt-4 list-none space-y-3 border-l-2 border-primary pl-4 dark:border-primaryDark">
            {highlights.map(({ title, text }) => (
              <li key={title} className="text-sm leading-6">
                <strong className="font-bold">{title}:</strong> {text}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-7">
            Runs on AWS Lambda, EventBridge and SQS, provisioned with Terraform.
            Card and account numbers are removed before any text reaches a model.
            For spending questions, the model only fills in a form and code runs
            the query, so it never writes SQL or sees a payment.
          </p>
          <ul aria-label="Technologies used in Watchdog" className="mt-5 flex list-none flex-wrap gap-2">
            {["AI Agents", "Agent Memory", "Few-Shot Learning", "Human-in-the-loop", "LLM Evaluation", "Python", "FastAPI", "LangGraph", "LangSmith", "Google Gemini", "PostgreSQL", "AWS Lambda", "EventBridge", "SQS", "Terraform", "React Native", "Expo", "Telegram API"].map((tech) => (
              <li key={tech} className="rounded-full border border-dark/20 px-3 py-1 text-xs font-medium dark:border-light/25">{tech}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link href={aboutUrl} target="_blank" rel="noreferrer" className="rounded-xl bg-dark px-5 py-3 text-sm font-semibold text-light transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 dark:bg-light dark:text-dark">
              About Watchdog ↗
            </Link>
          </div>
        </div>
      </div>
    </div>
  </article>
);

export default WatchdogProject;
