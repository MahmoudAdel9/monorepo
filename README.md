# Landing Page Builder Monorepo

A monorepo demonstrating how to share React components between a **Next.js** production app and a **React (Vite)** web builder, while keeping Next.js optimizations (next/image, next/font) working.

## Architecture

```
landing-builder/
├── apps/
│   ├── landing/          # Next.js production site (port 3000)
│   └── builder/          # React (Vite) web builder (port 3001)
├── packages/
│   └── ui/               # Shared components
├── turbo.json
├── pnpm-workspace.yaml
└── package.json
```

## Key Pattern: Adapter Components

The shared `@landing/ui` package uses an **adapter pattern** to handle framework-specific features:

```tsx
// Shared component uses adapter
const { Image } = useAdapter();
<Image src="..." alt="..." fill />

// Next.js app injects next/image
<AdapterProvider config={{ Image: NextImageAdapter }}>
  <App />
</AdapterProvider>

// Builder uses default HTML <img>
<AdapterProvider config={{}}>
  <App />
</AdapterProvider>
```

This way:
- **Components are framework-agnostic** in the shared package
- **Next.js app** wraps them with optimizations (next/image, next/font)
- **Builder app** uses standard HTML equivalents for preview

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm 8+ (`npm install -g pnpm`)

### Installation

```bash
cd landing-builder
pnpm install
```

### Development

Run both apps simultaneously:
```bash
pnpm dev
```

Or run individually:
```bash
# Builder only (http://localhost:3001)
pnpm dev:builder

# Landing only (http://localhost:3000)
pnpm dev:landing
```

### Build

```bash
pnpm build
```

## How It Works

### 1. Shared UI Package (`packages/ui`)
- Contains all landing page section components (Hero, Features, About, etc.)
- Exports TypeScript types for content structure
- Uses `AdapterProvider` context for framework-specific features
- Default adapter uses standard `<img>` elements

### 2. Next.js Landing App (`apps/landing`)
- Production landing page
- Uses `next/image` for optimized images
- Uses `next/font` for optimized fonts
- Fetches content from API (falls back to default content)

### 3. React Builder App (`apps/builder`)
- Visual editor for landing page content
- **Live preview** using the same shared components
- Content auto-saves to localStorage
- Export content as JSON

## Content Flow

1. **Builder**: Edit content → See live preview → Export JSON
2. **Backend** (not included): Store content in database
3. **Landing**: Fetch content from API → Render with Next.js optimizations

## Extending

### Adding a New Section

1. Define content type in `packages/ui/src/types.ts`
2. Create component in `packages/ui/src/components/`
3. Export from `packages/ui/src/components/index.ts`
4. Add default content in `packages/ui/src/default-content.ts`
5. Create editor in `apps/builder/src/editors/`
6. Add to `apps/landing/src/app/page.tsx`

### Using in Production

Replace the mock API in `apps/landing/src/app/page.tsx`:

```tsx
async function getContent(): Promise<LandingPageContent> {
  const res = await fetch('YOUR_API_URL/content', {
    next: { revalidate: 60 }, // ISR every 60 seconds
  });
  return res.json();
}
```

## Tech Stack

- **Monorepo**: pnpm workspaces + Turborepo
- **Shared UI**: React + TypeScript + tsup
- **Landing**: Next.js 14 (App Router)
- **Builder**: React + Vite
