# babylonjs-svelte-github-starter

A modern starter template combining BabylonJS for 3D rendering with Svelte for reactive UI components.

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://github.com/codespaces/new?repo=axeljaeger/babylonjs-svelte-github-starter)

[![Checked with Biome](https://img.shields.io/badge/Checked_with-Biome-60a5fa?style=flat&logo=biome)](https://biomejs.dev)

## Features

- 🎮 **BabylonJS 3D Rendering** - Powerful 3D engine with tree-shakeable imports
- ⚡ **Svelte 5** - Lightweight, fast reactive framework with runes
- 🚀 **Vite** - Lightning-fast development and optimized production builds
- 📘 **TypeScript** - Full type safety and IntelliSense support
- 🎨 **Modern UI** - Styled overlay components that interact with the 3D scene
- 🔧 **Biome** - Fast formatting and linting
- 📦 **GitHub Pages Ready** - Automatic deployment workflow included

## What's Included

This starter demonstrates:

- Full-screen 3D canvas with BabylonJS
- Interactive Svelte UI components overlaying the 3D scene
- Control panel to manipulate the scene
- FPS counter displaying real-time frame rate
- Sphere color changing (red, green, blue)
- Camera reset functionality
- Proper TypeScript typing throughout
- Reactive state management with Svelte's runes

## Getting Started

### Prerequisites

- Node.js 20.19+, 22.12+ or 24+ (24 recommended)
- npm or yarn

### Installation

1. **Use this template** to create a new repository (or clone it):

   ```bash
   git clone https://github.com/axeljaeger/babylonjs-svelte-github-starter.git
   cd babylonjs-svelte-github-starter
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Start the development server**:

   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:5173`

The dev server is only reachable from your own machine. To open the app on another device in a network you trust, run `npm run dev -- --host`.

## Development Commands

- `npm run dev` - Start the development server with hot reload
- `npm run build` - Build for production
- `npm run build:analyze` - Build and write a [Sonda](https://sonda.dev/) bundle size report to `dist/bundle-report.html`. Every pull request gets the same report from [bundle-report-action](https://github.com/axeljaeger/bundle-report-action), linked in a comment that also shows how the sizes change. It is also in the **Artifacts** tab, once you enable **Pull Request Artifacts** in the feature preview of your GitHub account
- `npm run preview` - Preview the production build locally
- `npm run check` - Run Svelte type checking
- `npm run test:e2e` - Build the app, open it in a real browser and check that the 3D scene appears. Install the browser once with `npx playwright install chromium`. The same test runs for every pull request and before every deployment.
- `npm run lint` - Run Biome linter
- `npm run format` - Check the formatting with Biome
- `npm run format:fix` - Format code with Biome

## Project Structure

```
babylonjs-svelte-github-starter/
├── .github/
│   └── workflows/
│       ├── browser-test.yml      # Checks the 3D scene in a real browser
│       ├── bundle-report.yml     # Bundle size report for pull requests
│       ├── publish-to-pages.yml  # GitHub Pages deployment workflow
│       ├── pull-request.yml      # Browser test and automatic dependency updates
│       └── quality-control.yml   # Linting and type checking
├── .devcontainer/
│   └── devcontainer.json       # Dev container configuration
├── .vscode/
│   └── extensions.json         # Recommended VS Code extensions
├── src/
│   ├── lib/
│   │   ├── Canvas.svelte      # BabylonJS engine, scene and render loop
│   │   └── Sidebar.svelte     # Control panel component
│   ├── App.svelte             # Root Svelte component
│   ├── main.ts                # Entry point - mounts the Svelte app
│   ├── app.css                # Global styles
│   └── vite-env.d.ts          # Vite type definitions
├── public/
│   └── favicon.svg
├── index.html                  # HTML entry point
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── vite.config.ts              # Vite configuration
├── svelte.config.js            # Svelte configuration
├── biome.json                  # Biome configuration
└── README.md                   # Documentation
```

## How It Works

### BabylonJS Scene

The 3D scene is created in `src/lib/Canvas.svelte` when the component is mounted. It includes:

- A FreeCamera for navigation
- HemisphericLight for illumination
- A sphere with a material
- A ground plane

When the component is unmounted, the cleanup function returned from `onMount` stops the timers and disposes the engine.

### Svelte Components

1. **App.svelte** - The root component. It holds the shared state (`color`, `fps`) and connects the other two components.
2. **Canvas.svelte** - Owns the canvas and all BabylonJS objects. It applies the `color` prop to the sphere with `$effect`, reports the frame rate through a callback and exports `resetCamera()`.
3. **Sidebar.svelte** - The control panel. It knows nothing about BabylonJS and only works with props.

### Integration Pattern

```svelte
<Canvas bind:this={babylonScene} {color} fps={onFpsUpdate} />
<Sidebar bind:color {fps} onResetCamera={resetCamera} />
```

Keeping BabylonJS inside one component means the UI components stay independent of the 3D engine.

### Key Svelte Features Used

- **Runes**: Modern Svelte 5 syntax with `$state`, `$props`, `$bindable` and `$effect`
- **Reactivity**: Automatic UI updates when state changes
- **Lifecycle**: `onMount` for initialization and cleanup
- **Type Safety**: Full TypeScript support with proper typing

## Deployment to GitHub Pages

The repository includes a GitHub Actions workflow that automatically builds and deploys your project to GitHub Pages on every push to `main`.

### Setup

1. Go to your repository **Settings** → **Pages**
2. Under "Source", select **GitHub Actions**
3. Push to your main branch, and the workflow will automatically deploy

The workflow file is located at `.github/workflows/publish-to-pages.yml`

## Customization

### Adopting the Template

If you plan to publish to npm or customize further:

1. Update the `name` field in `package.json`
2. Update the title in `index.html`

### Adding More Components

Create new Svelte components in `src/lib/`:

```svelte
<script lang="ts">
  let { name = 'World' }: { name?: string } = $props()
</script>

<div>Hello, {name}!</div>

<style>
  div {
    color: white;
  }
</style>
```

### Modifying the 3D Scene

Edit `src/lib/Canvas.svelte` to add more objects, lights, or change the scene setup. BabylonJS has extensive documentation and examples at [babylonjs.com](https://www.babylonjs.com/).

## Automatic Dependency Upgrades

[Dependabot](https://github.com/dependabot) creates pull requests for outdated dependencies. In your own project, updates are not merged automatically. To let `.github/workflows/pull-request.yml` merge minor and patch updates as soon as all workflows succeed, open **Settings** → **Secrets and variables** → **Actions** → **Variables** and create the variable `DEPENDABOT_AUTO_MERGE` with the value `true`.

## Technologies Used

- [BabylonJS](https://www.babylonjs.com/) - 3D rendering engine
- [Svelte](https://svelte.dev/) - Reactive UI framework
- [Vite](https://vitejs.dev/) - Build tool and dev server
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Biome](https://biomejs.dev/) - Linting and formatting

## Related Work

- [babylonjs-lit-github-starter](https://github.com/axeljaeger/babylonjs-lit-github-starter) - BabylonJS + Lit
- [babylonjs-vite-ts-github-starter](https://github.com/axeljaeger/babylonjs-vite-ts-github-starter) - BabylonJS + Vite + TypeScript
- [babylonjs-angular-github-starter](https://github.com/axeljaeger/babylonjs-angular-github-starter) - BabylonJS + Angular
- [BabylonJS Playground](https://playground.babylonjs.com/) - Online BabylonJS editor

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Feel free to submit issues or pull requests.
