import { Navigate } from 'react-router-dom';
export function HomePage() {
  // The root path now redirects to the main overview page.
  // The actual content is rendered by DocsPage.
  return <Navigate to="/docs/overview" replace />;
}