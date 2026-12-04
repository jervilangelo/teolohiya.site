import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { assetPath } from "@/lib/routes";

const title = "About Teolohiya.site";
const description = "The story of Teolohiya.site, from a working AWS-powered theological book marketplace in the Philippines to a browser-based interactive demo.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about/" },
  openGraph: { title, description, url: "/about/", type: "website", images: ["/logo_whitebg.png"] },
  twitter: { card: "summary", title, description, images: ["/logo_whitebg.png"] },
};

const caseStudy = "https://github.com/jervilangelo/teolohiya-repo";
const architecture = assetPath("/aws-production-architecture.svg");

const services = [
  { name: "AWS Amplify Gen 2", icons: ["amplify"], role: "Hosted the Next.js application and managed backend deployments." },
  { name: "Amazon Cognito", icons: ["cognito"], role: "Handled registration, sign-in, and member, moderator, and administrator identities." },
  { name: "AWS AppSync", icons: ["appsync"], role: "Exposed the GraphQL API for listings and reports." },
  { name: "Amazon DynamoDB", icons: ["dynamodb"], role: "Stored private submissions, approved listings, reports, and audit records." },
  { name: "AWS Lambda", icons: ["lambda"], role: "Enforced moderation decisions and administrative role changes." },
  { name: "Amazon S3", icons: ["s3"], role: "Stored book photos in separate pending and approved paths." },
  { name: "Amazon CloudFront", icons: ["cloudfront"], role: "Delivered the website through Amplify Hosting’s content delivery network." },
  { name: "AWS Certificate Manager", icons: ["acm"], role: "Provided the TLS certificate for the production domain." },
  { name: "AWS IAM", icons: ["iam"], role: "Scoped access to data, photos, and administrative actions." },
  { name: "AWS CDK and CloudFormation", icons: ["cdk", "cloudformation"], role: "Defined and deployed the infrastructure as code." },
];

const projectLinks = [
  { name: "Application source", href: "https://github.com/jervilangelo/teolohiya.site" },
  { name: "Technical case study", href: caseStudy },
  { name: "Developer portfolio", href: "https://jervilangelo.online" },
  { name: "Developer GitHub", href: "https://github.com/jervilangelo" },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-6xl px-6">
        <div className="grid items-end gap-7 border-b border-[var(--line)] pt-12 pb-9 md:grid-cols-[minmax(0,1fr)_minmax(14rem,0.37fr)] md:gap-12 md:pt-20 md:pb-12">
          <div>
            <h1 className="rise serif max-w-3xl text-[clamp(3.1rem,8vw,6.5rem)] leading-[0.95] tracking-tight">About Teolohiya</h1>
            <p className="rise mt-5 max-w-2xl text-lg leading-relaxed md:text-xl" style={{ "--d": 1 } as React.CSSProperties}>
              Teolohiya.site began as a working marketplace for Christian theological books. It helped readers in the Philippines find sound literature and pass books on through a moderated community.
            </p>
          </div>
          <nav aria-label="On this page" className="rise grid gap-2 border-l border-[var(--line)] pl-5 text-sm" style={{ "--d": 2 } as React.CSSProperties}>
            <a className="text-link w-fit" href="#project-history">Project history</a>
            <a className="text-link w-fit" href="#original-architecture">Original AWS architecture</a>
            <a className="text-link w-fit" href="#current-demo">Current demo</a>
          </nav>
        </div>

        <section id="project-history" className="scroll-mt-6 grid gap-5 border-b border-[var(--line)] py-10 md:grid-cols-[minmax(0,0.65fr)_minmax(0,1fr)] md:gap-12 md:py-14">
          <h2 className="serif text-3xl leading-tight tracking-tight md:text-4xl">From production to demonstration</h2>
          <ol className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            <li className="py-4">
              <h3 className="serif text-2xl">The original marketplace</h3>
              <p className="mt-1 max-w-xl leading-relaxed text-[var(--muted)]">Readers signed in, submitted listings and book photos, and connected with sellers. Moderators reviewed submissions before publication, and administrators managed permissions and audited staff actions. The application ran on AWS in Singapore.</p>
            </li>
            <li className="py-4">
              <h3 className="serif text-2xl">The portfolio demo</h3>
              <p className="mt-1 max-w-xl leading-relaxed text-[var(--muted)]">Ongoing cloud costs prompted the move to a static site. The demo preserves the design and main workflows so visitors can try them directly. The archived code and case study document the original software, cloud architecture, and infrastructure.</p>
            </li>
          </ol>
        </section>

        <section id="original-architecture" className="scroll-mt-6 py-10 md:py-14">
          <h2 className="serif text-4xl tracking-tight md:text-5xl">Original AWS architecture</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-[var(--muted)]">Private submissions and publicly visible listings were stored separately. Staff decisions moved approved listings and photos into the public catalog.</p>
          <figure className="mt-6 border border-[var(--line)] bg-[#f8f3e8]">
            <div className="p-3 sm:p-6">
              <Image src={architecture} alt="The original architecture connects visitors to Amplify Hosting, Cognito, AppSync, and S3. AppSync connects to private and public DynamoDB tables and a Lambda function that handles moderation, roles, and photo publishing."
                width={1213} height={473} className="mx-auto h-auto w-full max-w-5xl" />
            </div>
            <figcaption className="flex flex-wrap justify-between gap-x-5 gap-y-2 border-t border-[var(--line)] px-4 py-3 text-sm text-[var(--muted)] sm:px-6">
              <a className="text-link" href={caseStudy + "#original-production-architecture"}>Diagram from the technical case study</a>
              <a className="text-link" href={architecture}>View full size</a>
            </figcaption>
          </figure>
          <dl className="mt-7 grid gap-x-8 border-t border-[var(--line)] md:grid-cols-2">
            {services.map(({ name, icons, role }) => (
              <div key={name} className="flex items-start gap-3 border-b border-[var(--line)] py-3.5">
                <div className="flex w-16 shrink-0 gap-1">
                  {icons.map((icon) => <Image key={icon} src={assetPath(`/aws-icons/${icon}.svg`)} alt="" width={30} height={30} />)}
                </div>
                <div>
                  <dt className="font-semibold">{name}</dt>
                  <dd className="mt-0.5 text-sm leading-relaxed text-[var(--muted)]">{role}</dd>
                </div>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-[var(--muted)]">Service icons from <a className="underline underline-offset-4" href="https://aws.amazon.com/architecture/icons/">AWS Architecture Icons</a>.</p>
        </section>

        <section id="current-demo" className="scroll-mt-6 bg-[var(--green)] px-5 py-8 text-[var(--cream)] md:px-9 md:py-10">
          <h2 className="serif text-4xl tracking-tight md:text-5xl">How the demo works today</h2>
          <p className="mt-3 max-w-2xl leading-relaxed">GitHub Pages serves a static Next.js export. The live demo runs independently of the original AWS backend. Listings and marketplace transactions are simulated.</p>
          <dl className="mt-7 grid gap-5 sm:grid-cols-3">
            <div className="border-t border-white/30 pt-3">
              <dt className="serif text-2xl">Choose a role</dt>
              <dd className="mt-1 text-sm leading-relaxed text-[#e2e9de]">Switch between Guest, Member, Moderator, and Administrator. The browser remembers your selection.</dd>
            </div>
            <div className="border-t border-white/30 pt-3">
              <dt className="serif text-2xl">Try the workflow</dt>
              <dd className="mt-1 text-sm leading-relaxed text-[#e2e9de]">Create a listing, review it, publish it, and see how reports and administrative actions are recorded.</dd>
            </div>
            <div className="border-t border-white/30 pt-3">
              <dt className="serif text-2xl">Keep changes local</dt>
              <dd className="mt-1 text-sm leading-relaxed text-[#e2e9de]">IndexedDB stores demo listings, photos, and actions in your browser. Reset Demo restores the starting data.</dd>
            </div>
          </dl>
          <Link href="/browse" className="mt-6 inline-block border border-[var(--cream)] px-4 py-2 text-sm hover:bg-[var(--cream)] hover:text-[var(--green)] focus-visible:outline-[var(--cream)]">Explore the interactive demo</Link>
        </section>

        <section className="mt-10 border-t border-[var(--line)] pt-6 md:mt-14">
          <h2 className="serif text-3xl tracking-tight">Project links</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">Built by Jervil Angelo De Leon.</p>
          <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
            {projectLinks.map(({ name, href }) => (
              <li key={href} className="border-b border-[var(--line)]">
                <a href={href} className="text-link flex items-center justify-between gap-3 py-3">
                  {name}<ArrowUpRight size={16} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
