import Layout from "@/components/Layout";
import Head from "next/head";
import Link from "next/link";

// Keep this page true: update it, and the date, when Watchdog reads, saves or shares anything new.
const LAST_UPDATED = "25 December 2026";

const Section = ({ title, children }) => (
  <section className="mt-12">
    <h2 className="text-2xl font-bold sm:text-xl">{title}</h2>
    <div className="mt-3 space-y-4 font-medium leading-relaxed">{children}</div>
  </section>
);

const List = ({ children }) => (
  <ul className="list-disc space-y-2 pl-6">{children}</ul>
);

export default function WatchdogPrivacy() {
  return (
    <>
      <Head>
        <title>Watchdog privacy policy | Nivash Sudalaimani</title>
        <meta
          name="description"
          content="What Watchdog reads from Gmail, what it saves, and how that data is used and protected."
        />
      </Head>
      <main className="w-full text-dark dark:text-light">
        <Layout className="pt-16">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-5xl font-bold md:text-4xl sm:text-3xl">
              Watchdog privacy policy
            </h1>
            <p className="mt-4 font-medium">Last updated: {LAST_UPDATED}</p>
            <p className="mt-6 font-medium leading-relaxed">
              <Link href="/watchdog" className="underline">
                Watchdog
              </Link>{" "}
              is a personal project built and run by Nivash Sudalaimani. I am
              its only user.
            </p>

            <Section title="What it reads">
              <p>
                With permission, Watchdog reads new Gmail messages using
                Google&apos;s read-only access. It can&apos;t send, change or
                delete email.
              </p>
            </Section>

            <Section title="What it saves">
              <List>
                <li>
                  For every new email: the sender, subject, time, Gmail labels
                  and a short preview.
                </li>
                <li>
                  For bank alerts and statement notices: the message text too.
                </li>
                <li>
                  For each transaction: the amount, currency, merchant, date,
                  payment type and last four digits of the card or account.
                </li>
                <li>
                  My answers about each transaction, and the category it has
                  learned for each merchant.
                </li>
                <li>
                  My sign-in name for the Watchdog app, and any notes I add to
                  transactions.
                </li>
                <li>The questions I ask Watchdog, and its answers.</li>
                <li>
                  An address for my phone, used only to send it alerts.
                </li>
              </List>
              <p>
                Before saving email text, Watchdog automatically hides details
                such as full card and account numbers, ID numbers and phone
                numbers. It doesn&apos;t save the full text of any other email.
              </p>
            </Section>

            <Section title="How it's used">
              <p>
                Only to record and organise my spending and email, and send me
                updates. It is never sold, used for advertising, or used to
                train general AI models.
              </p>
            </Section>

            <Section title="Services that process it">
              <List>
                <li>
                  Amazon Web Services and Neon, in Singapore: run Watchdog and
                  store its data.
                </li>
                <li>
                  Google Gemini: reads a bank alert only when Watchdog
                  doesn&apos;t recognise its format, and suggests a category
                  from the merchant&apos;s name when it hasn&apos;t learned one
                  yet, using merchants I&apos;ve already sorted as examples. The
                  details above are hidden first. It also reads the questions I
                  ask about my spending and email, but not the payments
                  themselves.
                </li>
                <li>
                  LangSmith: keeps a record of those AI requests, also with
                  those details hidden, and of the steps Watchdog takes for each
                  transaction, including my answer but not the merchant or
                  amount, so I can fix errors.
                </li>
                <li>
                  Google Gemini also reads the text of my other emails to sort
                  them, summarise them and find deadlines. Watchdog saves the
                  summary, not the text.
                </li>
                <li>
                  Telegram: delivers Watchdog&apos;s messages to me, including
                  each transaction&apos;s amount, merchant, time and last four
                  digits, and those email summaries.
                </li>
                <li>
                  Expo and Google Firebase: deliver alerts to my phone,
                  including each transaction&apos;s amount and merchant.
                </li>
              </List>
            </Section>

            <Section title="How it's protected">
              <p>
                Data is encrypted when it&apos;s sent and stored. Only I have
                access.
              </p>
            </Section>

            <Section title="Google user data">
              <p>
                Watchdog&apos;s use and transfer of information received from
                Google APIs adheres to the{" "}
                <a
                  href="https://developers.google.com/terms/api-services-user-data-policy"
                  className="underline"
                >
                  Google API Services User Data Policy
                </a>
                , including the Limited Use requirements.
              </p>
            </Section>

            <Section title="Keeping and deleting data">
              <p>
                Data is kept until I delete it. Gmail access can be removed at
                any time from the{" "}
                <a
                  href="https://myaccount.google.com/connections"
                  className="underline"
                >
                  Google Account&apos;s connections page
                </a>
                . For questions or deletion requests, email{" "}
                <a href="mailto:s.nivash24@gmail.com" className="underline">
                  s.nivash24@gmail.com
                </a>
                .
              </p>
            </Section>
          </div>
        </Layout>
      </main>
    </>
  );
}
