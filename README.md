# nook — Your Private Escape

nook is an enterprise corporate travel platform for booking policy-compliant flights and hotels with negotiated company fares, travel policy approvals, and spend tracking.

## Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/start)
- **UI Library**: React 19
- **Styling**: Tailwind CSS v4
- **State & Data Fetching**: TanStack Query & TanStack Router
- **Icons**: Lucide React
- **Component Primitives**: Radix UI

## Getting Started

### Prerequisites

- Node.js (v20+ recommended)
- npm

### Installation

```bash
npm install
```

### Running Locally

```bash
npm run dev
```

The application will be available at `http://localhost:8080`.

### Building for Production

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Deploying to Vercel

1. Import the repository in Vercel (New Project → select this repo).
2. Keep the defaults: Install Command `npm install`, Build Command `npm run build`. Leave Output Directory empty.
3. Deploy. On Vercel the build uses the Nitro `vercel` preset automatically (see `vite.config.ts`) and writes `.vercel/output`, which Vercel serves as static files plus one server function.

To try the Vercel build locally:

```bash
VERCEL=1 npm run build
```
