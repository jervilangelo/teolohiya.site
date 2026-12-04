<div align="center">

# Teolohiya.site

**Discover and share Christian theological books across the Philippines.**

**Interactive Demo | Originally Built on AWS**

[**Explore the interactive demo**](https://teolohiya.site) · [**See the architecture**](#original-production-architecture) · [**How moderation works**](#moderation--security)

![Next.js](https://img.shields.io/badge/Next.js-App_Router-111111?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)
![AWS Amplify](https://img.shields.io/badge/AWS_Amplify-Gen_2-FF9900?logo=awsamplify&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Status](https://img.shields.io/badge/Status-Interactive_Demo-285943)

<img src="docs/media/teolohiya-demo.gif" alt="Animated walkthrough of the real Teolohiya.site homepage and recently listed books" width="850" />

<sub>Screenshots from the original AWS deployment · <a href="https://teolohiya.site">teolohiya.site</a></sub>

</div>

> **Portfolio case study:** This repository documents the production system design and engineering decisions. See the [application source](https://github.com/jervilangelo/teolohiya.site) and [original AWS infrastructure and application code](https://github.com/jervilangelo/teolohiya.site/tree/aws-production-final).

## Why I built it

Christian books in the Philippines are often scattered across marketplaces, social groups, and individual sellers. The original **Teolohiya.site** brought listings into one searchable place so readers could discover books and contact sellers directly.

This project began as hands-on practice while studying for cloud certifications and grew into a deployed, production-oriented AWS application. The production platform focused on discovery. Readers arranged payment, delivery, and pickup directly with sellers.

## Current demonstration architecture

The AWS deployment proved out the full moderated marketplace. To keep the project accessible without recurring cloud infrastructure costs, Teolohiya.site moved its portfolio experience to a Next.js static export on GitHub Pages. GitHub Actions builds and publishes the site. IndexedDB stores fictional listings, photos, reports, and audit events in each visitor's browser. Local storage remembers the selected demo role, and Reset Demo restores the sample data.

Visitors can browse as Guest or switch to Member, Moderator, or Administrator to exercise the listing lifecycle. Accounts, actions and prices are simulated, with no real books for sale. The original deployed architecture, production security model, screenshots and walkthroughs are preserved below.

## Original production features

| Experience | Capabilities |
| --- | --- |
| **Visitors** | Browse approved books, search and filter listings, view book photos, view seller details, and report listings |
| **Members** | Sign up with Cognito; create and manage listings; upload up to five photos; track review status and resubmit rejected listings |
| **Moderators** | Review pending listings and photos, approve or reject with reasons, handle reports, and remove listings |
| **Admins** | Find registered users, manage moderator permissions, review reports, inspect audit logs, and perform logged administrative reviews |

### Product preview

Screenshots from the original production application. The admin screenshot has its account email redacted.

<table>
<tr>
<td width="50%"><img src="docs/media/homepage.png" alt="Teolohiya.site homepage with search and listing actions" /></td>
<td width="50%"><img src="docs/media/recent-listings.png" alt="Teolohiya.site book categories and recently listed book cards" /></td>
</tr>
<tr>
<td align="center"><sub>Homepage and search</sub></td>
<td align="center"><sub>Categories and recent listings</sub></td>
</tr>
</table>

### More of the application

<table>
<tr>
<td width="50%"><img src="docs/media/book-details.png" alt="Book detail page with photos, price, condition and seller contact" /></td>
<td width="50%"><img src="docs/media/list-a-book.png" alt="Create a book listing form with category, condition, location and contact fields" /></td>
</tr>
<tr><td align="center"><sub>Book details and direct seller contact</sub></td><td align="center"><sub>Create a listing</sub></td></tr>
<tr>
<td><img src="docs/media/admin-team.png" alt="Admin team management page with account search and role overview" /></td>
<td><img src="docs/media/community-guidelines.png" alt="Community guidelines covering transactions, safety, copyright and theological standards" /></td>
</tr>
<tr><td align="center"><sub>Admin team and role management</sub></td><td align="center"><sub>Community guidelines and safety</sub></td></tr>
</table>

**Original end-to-end flow:** A member lists a book → staff reviews the submission → approved books become publicly discoverable → readers view photos and contact the seller directly. Transactions took place outside Teolohiya.site.

## Original production architecture

```mermaid
flowchart TB
    USER[Reader / Seller / Moderator] --> HOST[AWS Amplify Hosting<br/>Next.js App Router + CloudFront]
    USER --> AUTH[Amazon Cognito<br/>Authentication + roles]
    USER --> API[AWS AppSync<br/>GraphQL API]
    API --> PRIVATE[(DynamoDB<br/>Private listings + reports + audit)]
    API --> PUBLIC[(DynamoDB<br/>Approved public listings)]
    API --> FN[AWS Lambda<br/>Moderation + admin actions]
    FN --> PRIVATE
    FN --> PUBLIC
    FN --> AUTH
    USER --> S3[Amazon S3<br/>Pending + approved photos]
    FN --> S3
```

**Core stack:** Next.js App Router · TypeScript · Tailwind CSS · AWS Amplify Gen 2 · Cognito · AppSync · DynamoDB · Lambda · S3 · CloudFront · CDK/CloudFormation

**Deployment:** AWS Singapore (`ap-southeast-1`), custom domain with managed HTTPS, GitHub-connected Amplify deployment, and AWS Budgets alerts.

## AWS services used

Teolohiya.site was deployed in **AWS Asia Pacific (Singapore), `ap-southeast-1`**, using a serverless architecture. These are the services and infrastructure tools documented in the project:

| AWS service | Role in Teolohiya.site |
| --- | --- |
| **AWS Amplify Hosting (Gen 2)** | Hosts the Next.js application, connects GitHub deployments, and manages the application backend infrastructure. |
| **Amazon CloudFront** | Delivers the hosted website through a content delivery network managed by Amplify. |
| **AWS Certificate Manager (ACM)** | Provides the TLS certificate for HTTPS on the custom domain. |
| **Amazon Cognito** | Handles registration and email sign-in, user identities, moderator/admin groups, and role-based access. |
| **AWS AppSync** | Exposes the GraphQL API used by the frontend for listings and related operations. |
| **Amazon DynamoDB** | Stores private listings, approved public listings, reports, and moderation audit records. |
| **Amazon S3** | Stores uploaded book photos, separating pending images from approved images with scoped access. |
| **AWS Lambda** | Executes trusted moderation and administrative actions, including approval, rejection, and role management. |
| **AWS CloudFormation / AWS CDK** | Defines and deploys Amplify Gen 2 backend resources as infrastructure as code. |
| **AWS Identity and Access Management (IAM)** | Applies least-privilege permissions to application roles and deployment access. |
| **AWS IAM Identity Center** | Supports SSO-based AWS access without relying on long-lived user access keys. |
| **AWS Budgets** | Provides cost alerts and spending visibility for the AWS account. |

### How the services work together

1. **Amplify Hosting and CloudFront** serve the Next.js website over HTTPS using an **ACM** certificate.
2. **Cognito** authenticates users and establishes permissions through groups and **IAM** roles.
3. The frontend accesses listing data through **AppSync**, backed by **DynamoDB**.
4. Sellers upload images to **S3** under restricted paths; **Lambda** handles approval and publishing workflows.
5. **CDK / CloudFormation** manage infrastructure changes, while **IAM Identity Center** and **AWS Budgets** support secure operations and cost awareness.

> **Architecture note:** AWS Amplify Gen 2 provisions and manages several of these services. They are listed separately to show their distinct roles in the deployed architecture, not to imply each was independently configured from scratch.

## Moderation & security

**Listings are private until approved.** The browser cannot directly approve a listing or write protected moderation fields.

```mermaid
stateDiagram-v2
    [*] --> Pending: Submit listing
    Pending --> Approved: Staff approves
    Pending --> Rejected: Staff rejects with reason
    Rejected --> Pending: Edit and resubmit
    Approved --> Pending: Significant edit
    Approved --> Removed: Staff removes
    Approved --> Sold: Seller marks sold
    Pending --> Withdrawn: Seller withdraws
```

- **Separate private and public data:** only sanitized, approved listings are copied into the guest-readable table.
- **Server-controlled moderation:** Lambda handles approval, rejection, removal, role changes, and audit entries.
- **Role enforcement:** Cognito groups, IAM roles, and live authorization checks protect administrative actions.
- **No moderator self-approval:** admin exceptions are explicitly logged.
- **Concurrency protection:** optimistic locking prevents approval of stale listing revisions.
- **Photo isolation:** private `pending/{identity}/*` uploads and publicly readable `approved/*` images, with scoped permissions and server-side path validation.
- **Abuse controls:** image type and size checks, listing submission limits, and staff-accessible reporting.

## Engineering decisions

| Challenge | Approach |
| --- | --- |
| Prevent unreviewed listings from appearing publicly | Separate `Listing` and `PublicListing` models with Lambda-controlled publication |
| Prevent client-side approval or role escalation | Protected fields, server-side group checks, and scoped IAM permissions |
| Avoid approving outdated content | Version-aware moderation using optimistic locking |
| Ship changes without losing production data | Amplify sandbox testing, guarded releases, and staged schema migrations |
| Keep operating costs proportional to usage | Serverless, usage-based services; no always-on compute or NAT gateway |

**Release discipline:** strict TypeScript, ESLint, production builds, sandbox testing, explicit deployment confirmation, and rollback planning that accounts for database schema changes.

## Lessons learned

- **Authorization spans services.** Cognito group membership alone is not enough; IAM and S3 permissions must match each role.
- **Moderation is a backend concern.** Protected state transitions belong on the server, not in browser-controlled requests.
- **Schema changes need deliberate rollouts.** Reverting an older backend build can be unsafe when newer data models already exist.
- **Small production safeguards matter.** Audit logs, version checks, scoped uploads, and release gates make a real difference.

## Next steps

- Listing view and contact-click metrics
- Branded verification emails with Amazon SES
- Improved indexing and server-rendered book detail pages
- Optional image screening to assist, not replace, manual review

## About the project

Built and maintained by **Jervil Angelo De Leon** as a practical cloud engineering project and a way to help Filipino Christians find and share theological books.

[**Visit Teolohiya.site**](https://teolohiya.site) · [**LinkedIn**](https://www.linkedin.com/in/jervilangelo/) · [**Email**](mailto:deleonangelojervil@gmail.com)

<div align="center">

<sub>Built for readers. Designed with care. Soli Deo Gloria.</sub>

</div>
