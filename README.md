# AOAP Webportal

Next.js 15 web application for AOAP.

## Prerequisites

- Node.js 20+
- npm 10+

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create local env file:

```bash
cp sample.env .env
```

3. Update `.env` values if needed for your environment.

## Run the app

```bash
npm run dev
```

Open `http://localhost:3000`.

## Build and run production mode

```bash
npm run build
npm run start
```

## Quality checks

```bash
npm run lint
npm run format:check
```

## Helpful scripts

- `npm run dev` - start local dev server
- `npm run build` - create production build
- `npm run start` - run production build
- `npm run lint` - run ESLint
- `npm run lint:fix` - auto-fix lint issues
- `npm run format` - run Prettier write
- `npm run format:check` - check Prettier formatting

## Documentation

- SEO and GTM guide: `SEO-README.md`
