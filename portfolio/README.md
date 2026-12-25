# Tharin Geetharathna — Portfolio

Run these commands from this directory with Node.js 20.9 or newer:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Use `npm run lint` to check the code and `npm run build` to make a production build.

## Learn the app by following a request

- `app/layout.tsx` wraps each route in the shared navigation and footer. It also loads the site's fonts and default metadata.
- `app/page.tsx` is the homepage. Most sections are Server Components, so their text and images are rendered without a client component runtime.
- `app/projects/[slug]/page.tsx` uses one template for all project details. Next.js generates a page for each slug in `lib/portfolio.ts` at build time.
- `components/project-gallery.tsx` is a Client Component because filtering depends on the visitor's clicks. Motion animates the layout change and respects reduced-motion preferences.
- `components/ui/` contains the shadcn components. The palette and font tokens live in `app/globals.css`, and Tailwind classes handle each component's layout.

The Axonect workflow uses React state to show one responsibility at a time. Motion explains the change with a short transition that respects reduced-motion settings. The rest of the experience section remains server-rendered.

## Connect the services

Create an access key for the inbox that should receive messages at [Web3Forms](https://web3forms.com/). Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` to the access key from your email. Restart the development server or rebuild the production preview. Web3Forms expects this form identifier to be public. Visitors can send a message from the Get in touch section once the key is configured. Submit a test message to verify delivery and use Reply in your inbox to respond to the visitor. LinkedIn is available when the form is unconfigured or delivery fails.

When deploying the Git repository on Vercel, set the project's root directory to `portfolio`. Add the same environment settings in the project dashboard. Enable Web Analytics in Vercel and set `NEXT_PUBLIC_ENABLE_ANALYTICS=true` before redeploying. Use your production URL for an uptime check.

Certification cards link to the individual Microsoft Learn verification pages. Set a project’s `repositoryUrl` in `lib/portfolio.ts` to show its source link in the case study.

## Artwork

The homepage uses Tharin’s supplied headshot. Axonect, Robert Gordon University, and IIT logos came from the Axonect and IIT websites. Microsoft platform icons came from Microsoft’s public architecture packs, and the Qdrant logo came from its official brand resources. Microsoft certification artwork comes from the Microsoft Learn badge directory. Platform logos come from Devicon, Simple Icons, and the coursework's AWS asset. Project artwork is an illustrative depiction of each project's pipeline, forecast, report, or search flow.
