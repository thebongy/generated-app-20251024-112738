# AetherDocs: AI Gateway

A modern, sleek, and interactive documentation experience for Cloudflare's AI Gateway, complete with an integrated AI assistant.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/thebongy/generated-app-20251024-112738)

AetherDocs is a visually stunning, modern, and minimalist web application designed to present the Cloudflare AI Gateway documentation. It provides a superior user experience through a clean, intuitive, and highly responsive interface. The application features a persistent sidebar for easy navigation, a central content area with beautifully rendered documentation, and a right-hand table of contents for quick section navigation. The entire experience is enhanced with subtle animations, micro-interactions, and a sophisticated design system, making documentation exploration both efficient and delightful.

## Key Features

- **Modern Three-Column Layout**: A responsive and intuitive design featuring a navigation sidebar, main content area, and a table of contents for the current page.
- **Beautiful Content Rendering**: Documentation is rendered from Markdown into a beautifully styled, readable format with syntax highlighting for code blocks.
- **Seamless Navigation**: A persistent, hierarchical sidebar allows for easy browsing between documentation sections.
- **Responsive Perfection**: The layout gracefully adapts to all screen sizes, collapsing sidebars into drawers on mobile and tablet devices for a focused reading experience.
- **Light & Dark Mode**: Switch between themes to suit your viewing preference.
- **Built on Cloudflare**: The entire application, including the backend logic, is designed to run on the Cloudflare developer platform.

## Technology Stack

- **Frontend**: React, Vite, TypeScript, React Router
- **Backend**: Cloudflare Workers, Hono
- **Styling**: Tailwind CSS, shadcn/ui, Framer Motion, Lucide React
- **State Management**: Zustand
- **Content**: React Markdown with Remark/Rehype plugins

## Getting Started

Follow these instructions to get a local copy of the project up and running for development and testing purposes.

### Prerequisites

- [Bun](https://bun.sh/) installed on your machine.
- A Cloudflare account.
- An API key for Cloudflare AI Gateway.

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd aether-docs-ai-gateway
    ```

2.  **Install dependencies:**
    ```bash
    bun install
    ```

3.  **Configure Environment Variables:**
    Create a `.dev.vars` file in the root of the project for local development. You will need to populate it with your Cloudflare credentials.

    ```ini
    # .dev.vars

    # Your Cloudflare AI Gateway API Key
    CF_AI_API_KEY="your-cloudflare-api-key"
    ```

4.  **Configure AI Gateway Endpoint:**
    Open the `wrangler.jsonc` file and update the `CF_AI_BASE_URL` variable with your specific Cloudflare Account ID and AI Gateway ID.

    ```jsonc
    // wrangler.jsonc
    "vars": {
        "CF_AI_BASE_URL": "https://gateway.ai.cloudflare.com/v1/YOUR_ACCOUNT_ID/YOUR_GATEWAY_ID/openai",
        "CF_AI_API_KEY": "your-cloudflare-api-key"
    }
    ```
    **Note:** The `CF_AI_API_KEY` in `wrangler.jsonc` is a placeholder. For production, you should set this as a secret in your Cloudflare dashboard.

## Development

To start the local development server, which includes both the Vite frontend and the Cloudflare Worker backend:

```bash
bun dev
```

The application will be available at `http://localhost:3000` (or the port specified in your environment). The frontend supports hot module replacement, so changes will be reflected in the browser instantly.

## Deployment

This project is configured for seamless deployment to Cloudflare Pages.

1.  **Login to Wrangler:**
    If you haven't already, authenticate Wrangler with your Cloudflare account.
    ```bash
    bun wrangler login
    ```

2.  **Set Production Secrets:**
    Set your AI Gateway API key as a secret for your production environment. This ensures your key is not exposed.
    ```bash
    bun wrangler secret put CF_AI_API_KEY
    ```
    You will be prompted to enter the secret value.

3.  **Deploy the application:**
    Run the deploy script to build the application and deploy it to your Cloudflare account.
    ```bash
    bun deploy
    ```

Alternatively, you can deploy directly from your GitHub repository.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/thebongy/generated-app-20251024-112738)

## Important Notice: AI Usage Limits

Please be aware that this project utilizes AI models through Cloudflare's infrastructure. There is a limit on the number of requests that can be made to the AI servers across all user applications in a given time period. Please use the service responsibly.