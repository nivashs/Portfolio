import Layout from "@/components/Layout";
import Head from "next/head";
import Link from "next/link";

const sections = [
  {
    title: "What it does",
    text: "Watchdog watches my Gmail inbox for transaction alerts from my bank. It reads the amount, merchant and date from each one and saves them as a private spending record. It sends me updates on Telegram.",
  },
  {
    title: "Why it needs Gmail access",
    text: "My bank sends its transaction alerts by email, so Watchdog needs to read new messages to find them. Its access is read-only. It can't send, change or delete email.",
  },
  {
    title: "Who can use it",
    text: "Only me. Watchdog is a personal project, and it isn't open for sign-ups.",
  },
];

export default function Watchdog() {
  return (
    <>
      <Head>
        <title>Watchdog | Nivash Sudalaimani</title>
        <meta
          name="description"
          content="Watchdog is a personal assistant that keeps track of my spending from bank alert emails."
        />
      </Head>
      <main className="w-full text-dark dark:text-light">
        <Layout className="pt-16">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-6xl font-bold md:text-5xl sm:text-4xl">
              Watchdog
            </h1>
            <p className="mt-6 text-2xl font-medium sm:text-xl">
              A personal assistant that keeps track of my spending from bank
              alert emails.
            </p>
            {sections.map(({ title, text }) => (
              <section key={title} className="mt-12">
                <h2 className="text-2xl font-bold sm:text-xl">{title}</h2>
                <p className="mt-3 font-medium leading-relaxed">{text}</p>
              </section>
            ))}
            <p className="mt-12 flex flex-wrap gap-x-8 gap-y-3 font-medium">
              <Link href="/watchdog/privacy" className="underline">
                Privacy policy
              </Link>
              <span>
                Contact:{" "}
                <a href="mailto:s.nivash24@gmail.com" className="underline">
                  s.nivash24@gmail.com
                </a>
              </span>
            </p>
          </div>
        </Layout>
      </main>
    </>
  );
}
