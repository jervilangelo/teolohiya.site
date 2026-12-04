<div align="center">

<img src="docs/assets/teolohiya-animated.svg" width="156" height="146" alt="Teolohiya.site seal">

# Teolohiya.site

**Interactive Demo — Originally Built and Deployed on AWS**

A Christian theological book-listing project for readers in the Philippines.

![Next.js](https://img.shields.io/badge/Next.js-16-2f4b3c) ![TypeScript](https://img.shields.io/badge/TypeScript-Strict-2f4b3c) ![GitHub Pages](https://img.shields.io/badge/Hosting-GitHub_Pages-2f4b3c) ![AWS Amplify](https://img.shields.io/badge/Original_AWS_Stack-Amplify_Gen_2-766340)

<a href="https://teolohiya.site/"><img src="docs/assets/explore.svg" alt="Explore Live Demo"></a>
<a href="#original-aws-architecture"><img src="docs/assets/aws.svg" alt="Original AWS Architecture"></a>
<a href="docs/case-study/README.md"><img src="docs/assets/docs.svg" alt="Technical Documentation"></a>
<br>
<a href="https://jervilangelo.online/"><img src="docs/assets/portfolio.svg" alt="Developer Portfolio"></a>
<a href="https://teolohiya.site/about/#contact"><img src="docs/assets/contact.svg" alt="Contact Developer"></a>
<a href="https://teolohiya.site/about/#support"><img src="docs/assets/support.svg" alt="Support the Project"></a>

[View the static Teolohiya seal](public/logo_wobg.png)

</div>

## Project overview and status

Teolohiya.site began as a working marketplace where Filipino readers could discover Christian theological books and pass them on. The AWS deployment supported real accounts, image uploads, listings, role-based access, moderation, and administration.

Ongoing cloud costs prompted the move to a static portfolio demo. The live site preserves the design and main workflows and runs independently of AWS. The application source, original production implementation, engineering case study, and media are collected here.

## Live interactive demonstration

| Demo role | What you can try |
| --- | --- |
| Guest | Search across 15 categories, filter by condition or location, and open book photos and seller profiles. |
| Member | Create drafts, preview photos, submit for review, revise rejected listings, and mark books sold or withdrawn. |
| Moderator | Review submissions and reports, approve or reject listings, and inspect moderation history. |
| Administrator | Find fictional accounts, assign moderator roles, manage listings and reports, and inspect audit history. |

On the [live demo](https://teolohiya.site/), submit a listing as Member, switch to Moderator to publish it, then find it in Browse. **Reset Demo** restores the starting data. Accounts, listings and transactions are simulated.

## Screenshots and walkthrough

<img src="docs/case-study/media/teolohiya-demo.gif" alt="Recorded walkthrough of the original AWS deployment" width="850">

[View the production screenshots](docs/case-study/README.md#product-preview)

### Launch video

[![Teolohiya.site launch video — click to watch](brag-output/teolohiya-brag.jpg)](brag-output/teolohiya-brag.mp4)

▶ **[Watch the launch video (16:9)](brag-output/teolohiya-brag.mp4)** · **[Vertical cut for Reels / TikTok (9:16)](brag-output/teolohiya-brag-vertical.mp4)**

This 40-second film records the original AWS deployment: search, the 15 categories, browse filters, book listings with photos of the actual copy, and listing a book. It was made with Hyperframes. The editable source, storyboard and rendering instructions are in [`brag-output/`](brag-output/README.md).

## Original production features

Cognito handled sign-in and staff groups. Private submissions could be edited before review. Staff could approve, reject, or remove a listing, and approved listings became publicly discoverable. Administrators could manage moderator access and inspect audit records. The AWS implementation enforced these decisions server-side.

## Original AWS architecture

<img src="public/aws-production-architecture.svg" alt="Original AWS architecture diagram showing hosting, identity, GraphQL access, moderation, listings, and photo storage" width="1000">

| Layer | Production services |
| --- | --- |
| Hosting and delivery | AWS Amplify Gen 2 built and hosted Next.js. Amazon CloudFront delivered the site over HTTPS using a certificate from AWS Certificate Manager. |
| Identity and permissions | Amazon Cognito managed users and staff groups. AWS IAM scoped permissions for application and moderation operations. |
| Listing and reporting data | AWS AppSync provided GraphQL access to Amazon DynamoDB. Private submissions, audit records and approved public listings were separated. |
| Photos and review | Amazon S3 separated pending and approved photos. AWS Lambda verified staff permissions, applied moderation decisions and published approved listings and images. |
| Infrastructure and deployment | AWS CDK and AWS CloudFormation defined and deployed the Gen 2 backend in Singapore. |

[Read the engineering case study](docs/case-study/README.md#original-production-architecture) · [Inspect the original infrastructure and application code](https://github.com/jervilangelo/teolohiya.site/tree/aws-production-final)

## Current demo architecture and stack

Next.js 16, React 19, TypeScript and Tailwind CSS produce a static export. GitHub Actions deploys it to GitHub Pages. IndexedDB stores the visitor's listings, photos, reports and audit entries. Local storage remembers the selected role. Seed books and sellers have prebuilt routes, and browser-created entries use query-based routes that support direct visits and refreshes.

## Technical documentation

- [Engineering case study](docs/case-study/README.md) covers AWS architecture, data separation, authentication, authorization, moderation, engineering decisions, and lessons learned.
- [Production implementation](https://github.com/jervilangelo/teolohiya.site/tree/aws-production-final) preserves the original application, infrastructure as code, and Amplify deployment configuration.
- [AWS retirement checklist](docs/aws-retirement.md) documents the cutover inventory and decommissioning sequence.

## Local development

Use Node.js 24.

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
```

Open [localhost:3000](http://localhost:3000). The build writes to `out/`. GitHub Actions publishes that directory, and the demo requires no AWS credentials.

## Project history

- **Production on AWS** — Built and operated the moderated book-listing application in Singapore.
- **Static demo** — Preserved the principal workflows in a browser-local demonstration on GitHub Pages.
- **Repository consolidation** — Brought the engineering case study, original commit history, and walkthrough media into the application repository.

## Support and project inquiries

If you are interested in supporting Teolohiya, collaborating on development, licensing or acquiring the application, or bringing it back into production, [get in touch](https://teolohiya.site/about/#support).

## Developer

Jervil Angelo De Leon · [Portfolio](https://jervilangelo.online/) · [GitHub](https://github.com/jervilangelo) · [LinkedIn](https://www.linkedin.com/in/jervilangelo/) · [Email](mailto:deleonangelojervil@gmail.com)

## License and attributions

This repository currently has no project-wide open-source license. For reuse or licensing inquiries, [contact the developer](https://teolohiya.site/about/#contact).

Sample listings use locally optimized edition covers for identification, separate from simulated photos. Each listing links to its edition source. Spurgeon's 1875 cover comes from the Internet Archive. Contemporary covers are credited to Common Weal Press, Penguin Classics, Eerdmans, InterVarsity Press, HarperCollins and Westminster John Knox Press (via Open Library), and Banner of Truth (via Ligonier). Publisher artwork retains its original rights.

Service icons are from the [AWS Architecture Icons](https://aws.amazon.com/architecture/icons/) package. Font licenses accompany the self-hosted fonts in [the application source](src/app/fonts/).

Soli Deo Gloria.
