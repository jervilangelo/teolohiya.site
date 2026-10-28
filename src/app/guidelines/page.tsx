import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { SITE } from "@/lib/site";

const toc = [
  ["about", "About Teolohiya.site"],
  ["transactions", "How transactions work"],
  ["safety", "Buyer safety"],
  ["sellers", "Seller responsibilities"],
  ["copyright", "Copyright and authenticity"],
  ["standards", "Biblical and theological standards"],
  ["reporting", "Reporting a listing"],
  ["conduct", "Community conduct"],
  ["privacy", "Privacy"],
  ["disclaimer", "Disclaimer"],
];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8">
      <h2 className="serif text-3xl tracking-tight">{title}</h2>
      <div className="mt-4 space-y-4 leading-relaxed">{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5">
      {items.map((i) => <li key={i}>{i}</li>)}
    </ul>
  );
}

export default function Guidelines() {
  const mail = "mailto:" + SITE.contactEmail;
  const link = "underline underline-offset-4 transition-opacity duration-150 hover:opacity-60";
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-6xl px-6 pt-6">
        <h1 className="serif text-5xl tracking-tight md:text-6xl">Community guidelines</h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed">
          How Teolohiya.site works, and how we hope to treat one another.
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-[15rem_1fr]">
          <nav aria-label="On this page" className="text-sm lg:sticky lg:top-8 lg:self-start">
            <p className="mb-3 text-[var(--muted)]">On this page</p>
            <ul className="space-y-2">
              {toc.map(([id, label]) => (
                <li key={id}>
                  <a href={"#" + id} className="transition-opacity duration-150 hover:opacity-60">{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="max-w-2xl space-y-16">
            <Section id="about" title="About Teolohiya.site">
              <p>
                Teolohiya.site is a listing and discovery board for Christian theological books in the Philippines.
                Good books are scattered across Facebook groups, online marketplaces, bookstores, and private shelves,
                and the readers looking for them often never find them. We bring those listings into one place, so a
                reader in Cebu can find the copy a fellow believer in Quezon City is ready to pass on.
              </p>
              <p>
                Our mission is to make Christian theological literature easier to find for Filipino readers, to
                encourage sound biblical learning and a culture of reading, and, in all of it, to glorify God. We try
                to be Scripture-centered, honest, generous with books, and fair in how we run the site.
              </p>
              <p>Teolohiya.site is not a seller. We do not own, stock, or ship the books listed here.</p>
            </Section>

            <Section id="transactions" title="How transactions work">
              <p>Every deal is between the buyer and the seller. Teolohiya.site is only the place where they find each other.</p>
              <List items={[
                "We do not process payments or run a checkout.",
                "We do not hold money in escrow or arrange shipping.",
                "We do not guarantee any transaction.",
                "Buyers and sellers talk to each other directly, for example through Facebook Messenger, phone, or another way you both agree on.",
                "You agree on the price, payment, and handover yourselves.",
              ]} />
            </Section>

            <Section id="safety" title="Buyer safety">
              <List items={[
                "Check the seller before you commit. Look at their profile and other listings, and ask questions.",
                "Ask for extra photos if you need them, and confirm the edition and condition.",
                "Ask about missing pages, markings, water damage, or a loose binding.",
                "Be careful with prices that look too good to be true.",
                "Never share passwords, one-time codes, or sensitive personal information.",
                "Use secure, traceable payment methods when you can, and be cautious about paying in advance.",
                "Meet in a safe, public place, in daylight, and inspect the book before you pay.",
                "Report listings that look suspicious or misleading.",
              ]} />
            </Section>

            <Section id="sellers" title="Seller responsibilities">
              <List items={[
                "Describe your book accurately, including its edition if you know it.",
                "Upload genuine photos of the copy you are selling.",
                "Say plainly if pages are missing or the book is damaged, and choose the condition honestly.",
                "Set a clear price.",
                "Keep your listing current, and update or remove it when the book is no longer available.",
                "Avoid duplicate or misleading listings.",
                "Show only your city and province. Never post your home address.",
                "Communicate respectfully and promptly.",
              ]} />
            </Section>

            <Section id="copyright" title="Copyright and authenticity">
              <p>Teolohiya.site is for legitimate books and lawfully distributed materials. The following are not allowed:</p>
              <List items={[
                "Pirated books or pirated ebooks",
                "Unauthorized photocopies or printed reproductions",
                "Counterfeit editions",
                "Unauthorized PDF files or other digital copies",
                "Anything reproduced or distributed without the rights or permissions the law requires",
              ]} />
              <p>
                Genuine secondhand books are welcome, and so are authorized reprints and works that may lawfully be
                distributed, such as public-domain and openly licensed titles. A book is not suspect just because it is
                a reprint or an ebook. What matters is whether it was produced and distributed with the rights
                holder&apos;s permission or as the law allows.
              </p>
              <p>
                Owning a physical copy of a book does not, by itself, give you the right to copy or redistribute it. If
                you are not sure whether something may be listed, please ask us before you post it.
              </p>
              <p>
                If you are a rights holder or you believe a listing infringes someone&apos;s rights, email{" "}
                <a href={mail} className={link}>{SITE.contactEmail}</a> with the link to the listing and a short
                explanation, and we will review it.
              </p>
            </Section>

            <Section id="standards" title="Biblical and theological standards">
              <p>
                Teolohiya.site exists to encourage sound biblical teaching and faithful Christian reading. For that
                reason we may remove a listing when the book&apos;s central message clearly promotes teaching contrary
                to the historic Christian faith, such as the prosperity gospel, which teaches that faith, giving, or
                confession guarantees wealth or health.
              </p>
              <p>We want to apply this carefully and fairly:</p>
              <List items={[
                "Disagreement among Christians is not, on its own, a reason for removal. Books from different traditions, and on debated secondary questions such as baptism, church government, spiritual gifts, or the end times, are welcome.",
                "We judge a listing by what the book itself clearly teaches, not by the denomination, church, or person offering it.",
                "We do not allow hostility toward people, denominations, or religious groups in listings or messages.",
                "Our aim is that every removal rests on a stated reason that we can explain.",
              ]} />
              <p>
                If you believe we made a mistake, email{" "}
                <a href={mail} className={link}>{SITE.contactEmail}</a> with the listing details, and we will review the
                decision.
              </p>
            </Section>

            <Section id="reporting" title="Reporting a listing">
              <p>
                On any listing page, use <strong>Report this listing</strong>. You need to be logged in to send a
                report. If you cannot log in, or you want to explain something in more detail, email{" "}
                <a href={mail} className={link}>{SITE.contactEmail}</a>. You can report:
              </p>
              <List items={[
                "Suspected piracy or counterfeit copies",
                "Fraudulent listings or suspicious seller activity",
                "Misleading descriptions or photos",
                "Inappropriate content",
                "Listings that go against the biblical and theological standards above",
                "Anything else that breaks these guidelines",
              ]} />
              <p>A moderator reviews reports and can remove listings. Please report in good faith, and include what you saw.</p>
            </Section>

            <Section id="conduct" title="Community conduct">
              <p>
                We hope Teolohiya.site is a place of honesty, courtesy, and respect. Be patient with one another, deal
                with integrity, and show Christian charity in how you speak and in how you do business. Responsible,
                courteous communication helps this community stay trustworthy for everyone.
              </p>
            </Section>

            <Section id="privacy" title="Privacy">
              <List items={[
                "What we collect: your email address and password, which are handled by Amazon Cognito (we cannot see your password), and what you choose to add to your listings: a display name, your city and province, an optional contact link, book details, and photos.",
                "What is public: your listings, photos, display name, city and province, and any contact link you add. Do not put your home address, phone number, or other private details in public fields or in the background of your photos.",
                "Where it is kept: on Amazon Web Services, in Singapore.",
                "How we use it: to run your account and listings and to handle reports. We do not sell your information, and the site does not run advertising or tracking scripts.",
                "Your choices: you can edit or delete your listings at any time from My listings. To close your account or ask about your data, email us.",
              ]} />
              <p>We aim to handle personal information with care and in line with the Philippine Data Privacy Act of 2012.</p>
            </Section>

            <Section id="disclaimer" title="Disclaimer">
              <p>
                Teolohiya.site provides listing and discovery services. We do not independently verify or guarantee any
                seller, item, or transaction, and we are not responsible for deals made between users. Nothing here
                limits any rights or obligations that apply under Philippine law.
              </p>
              <p>
                Questions or concerns? Email <a href={mail} className={link}>{SITE.contactEmail}</a>. Back to{" "}
                <Link href="/browse" className={link}>browse books</Link>.
              </p>
              <p className="text-sm text-[var(--muted)]">Last updated: October 2026.</p>
            </Section>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}