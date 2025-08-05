# IKEA 3D Home - Next.js Showcase

This project is a conceptual web application for a fictional "IKEA 3D Home" experience. It's built to demonstrate a modern, interactive, and visually rich user interface using a popular and robust tech stack.

## Project Overview

The core idea is to provide users with an immersive way to explore IKEA products. The application features a 3D showroom, interactive product models, category-based navigation, and a clean, responsive design inspired by IKEA's branding.

### Features

- **Interactive 3D Models**: Realistic 3D models of furniture that users can interact with.
- **Modern UI/UX**: A clean, vibrant, and responsive user interface built with ShadCN UI components.
- **Component-Based Architecture**: The application is built using a modular structure with reusable React components.
- **Responsive Design**: The layout adapts seamlessly to various screen sizes, from mobile devices to desktops.

## Tech Stack

This project is built with the following technologies:

- **Framework**: [Next.js](https://nextjs.org/) (using the App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI Library**: [React](https://reactjs.org/)
- **3D Rendering**: [Three.js](https://threejs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react)

## Project Structure

The project follows a standard Next.js App Router structure:

```
.
├── src/
│   ├── app/
│   │   ├── globals.css     # Global styles and Tailwind directives
│   │   ├── layout.tsx      # Root layout for the application
│   │   └── page.tsx        # The main landing page component
│   │
│   ├── components/
│   │   ├── ui/             # Reusable UI components from ShadCN
│   │   ├── about.tsx       # Individual page section components
│   │   ├── careers.tsx
│   │   ├── ...
│   │   └── model-viewer.tsx # Reusable 3D model viewer
│   │
│   ├── hooks/
│   │   └── use-toast.ts    # Custom hook for toast notifications
│   │
│   └── lib/
│       └── utils.ts        # Utility functions (e.g., cn for classnames)
│
├── public/                 # Static assets (images, fonts, etc.)
│
├── next.config.ts          # Next.js configuration
├── package.json            # Project dependencies and scripts
├── tailwind.config.ts      # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

## Getting Started

To run this project locally, follow these steps:

### Prerequisites

- [Node.js](https://nodejs.org/en/) (v18.x or later recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### 1. Clone the repository

```bash
git clone <repository-url>
cd <project-directory>
```

### 2. Install dependencies

Install the required packages using your preferred package manager:

```bash
npm install
# or
yarn install
```

### 3. Run the development server

Start the Next.js development server:

```bash
npm run dev
# or
yarn dev
```

The application should now be running at [http://localhost:3000](http://localhost:3000) (or the port specified in your `package.json`).

### 4. Build for production

To create an optimized build for deployment:

```bash
npm run build
```

This will generate a `.next` folder with the production-ready assets. You can then run the production server with `npm start`.
