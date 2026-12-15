import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Tracen Academy · Umamusume Pretty Derby',
  description: 'App de fans de Umamusume: Pretty Derby hecha con Next.js 16 y Tailwind CSS v4.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=M+PLUS+Rounded+1c:wght@400;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-pista font-sans text-tinta dark:bg-noche dark:text-pista">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
