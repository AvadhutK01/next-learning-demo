import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'This is Homepage',
  description: 'Welcome to the homepage of our simple Next.js demo site.',
};

export default function HomePage() {
  return (
  <main>
    <h1>This is Homepage</h1>
    <p>Welcome to the homepage of our simple Next.js demo site.</p>
  </main>
  );
}
