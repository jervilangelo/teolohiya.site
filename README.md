# Teolohiya.site

**Interactive Demo | Originally Built on AWS**

Teolohiya.site was originally built and deployed as a fully functional Christian theological book-listing platform using AWS serverless technologies. The project brought listings together so Filipino readers could discover theological books that were scattered across social groups, bookstores, and private sellers.

Ongoing cloud costs prompted the move to a browser-based portfolio demonstration. The demo preserves the original design, the main marketplace and staff workflows, and the documented AWS architecture.

[Website](https://teolohiya.site) · [Engineering case study](https://github.com/jervilangelo/teolohiya-repo) · [Original AWS source](https://github.com/jervilangelo/teolohiya.site/tree/aws-production-final)

## Explore the demo

- **Guest** — search by title or author, filter across 15 categories, compare location, price and condition, and open listings, photo galleries and sample seller profiles.
- **Member** — create drafts, preview photos, submit listings, edit and resubmit rejected listings, mark books sold, withdraw listings, and send sample reports.
- **Moderator** — review photos, approve or reject submissions with reasons, manage reported and published listings, and inspect moderation history.
- **Administrator** — look up fictional users, grant or revoke moderator roles for sample accounts, manage reports and listings, and inspect review and audit history.

The role selector takes effect immediately. Try submitting a book as Member, approving it as Moderator, then finding it in Browse. **Reset Demo** in the footer restores the starting data. Seller contact, real accounts, and transactions are unavailable.

## Architecture

| | Stack and flow |
| --- | --- |
| Interactive demo | Next.js 16 static export, React 19, TypeScript, Tailwind CSS, self-hosted Newsreader and Hanken Grotesk. GitHub Actions publishes the export to GitHub Pages. IndexedDB stores listings, photos, reports, and audit entries in the visitor's browser. Browser local storage remembers the selected demo role. |
| Original production deployment | Amplify Gen 2 and CloudFront served Next.js. Cognito authenticated users and assigned roles. AppSync exposed GraphQL backed by DynamoDB. Scoped S3 paths separated pending and public photos. Lambda enforced review, publication, and staff actions. CDK and CloudFormation defined the infrastructure. |

Seed books and sellers have static detail pages. Browser-created books and additional seller personas use query-based routes so the static host can serve a direct URL or refresh. Simulated authorization is for exploring workflows. The tagged production implementation documents enforcement across Cognito, IAM, AppSync, Lambda and S3.

## Run locally

Use Node.js 24.

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
```

Open [localhost:3000](http://localhost:3000). The build writes to `out/`; use an HTTP static file server to preview it. GitHub Actions uses the Pages base path for deployment and publishes only `out/`. GitHub Pages manages HTTPS and does not expose project-level controls for the prior custom response headers. The demo sets a browser referrer policy in the document.

## Edition artwork

Sample listings use locally optimized edition covers for identification, separate from simulated photos. Each listing links to its edition source. Spurgeon's 1875 cover comes from the Internet Archive. Contemporary covers are credited to Common Weal Press, Penguin Classics, Eerdmans, InterVarsity Press, HarperCollins and Westminster John Knox Press (via Open Library), and Banner of Truth (via Ligonier). Publisher artwork retains its original rights.

## Launch video

[![Teolohiya.site launch video — click to watch](brag-output/teolohiya-brag.jpg)](brag-output/teolohiya-brag.mp4)

▶ **[Watch the launch video (16:9)](brag-output/teolohiya-brag.mp4)** · **[Vertical cut for Reels / TikTok (9:16)](brag-output/teolohiya-brag-vertical.mp4)**

This 40-second film records the original AWS deployment: search, the 15 categories, browse filters, book listings with photos of the actual copy, and listing a book. It was made with Hyperframes. The editable source, storyboard and rendering instructions are in [`brag-output/`](brag-output/README.md).

## Project owner

Jervil Angelo De Leon · [GitHub](https://github.com/jervilangelo) · [Project contact](mailto:thebruisedpilgrim@gmail.com)

Soli Deo Gloria.
