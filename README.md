# Shah & Associates website

The website of Shah & Associates, advocates in Bhiwandi, built with Angular 22. Every page is prerendered to static HTML, so it can be hosted on any static host.

## Commands

| Command          | Purpose                                             |
| ---------------- | --------------------------------------------------- |
| `npm start`      | Development server at http://localhost:4200         |
| `npm run build`  | Production build in `dist/advocate-website/browser` |
| `npm test`       | Unit tests                                          |
| `npm run lint`   | ESLint, including template accessibility rules      |
| `npm run format` | Format the source with Prettier                     |

## Before publishing

1. Have the firm confirm every detail in `src/app/core/config/site.config.ts`.
2. If the firm's name or focus changes, also update the `<title>` in `src/index.html` and the page descriptions in `src/app/app.routes.ts`.
3. Have the advocate review all legal content in `src/app/core/data`, and the pages in `src/app/features/legal`, including against current Bar Council of India rules.
4. Set the host's 404 page to `not-found/index.html`.

## Structure

```text
src/
  styles/          Design tokens, base styles, layout and buttons
  app/
    core/          Config, content, models, services, routing and utilities
    layout/        Header, footer and disclaimer dialog
    shared/        Reusable components
    features/      One folder per page, lazy loaded
```

## Common changes

- **Add a practice area or article:** add an entry in `core/data`. Its page, links and prerendering follow automatically.
- **Change colours or fonts:** edit `src/styles/_tokens.scss`.
- **Send enquiries to an API:** change `core/services/enquiry.service.ts`, and update the form's messages and the privacy policy to match. At present the form opens the visitor's WhatsApp or email app and stores nothing.
