import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Hruday Bharadwaj Gollanapalli | AI & Full-Stack Developer',
  description:
    'Portfolio of Hruday Bharadwaj Gollanapalli — Computer Science and Engineering student specializing in Artificial Intelligence and Autonomous Systems, Full-Stack Development, and V2X Embedded Systems.',
  keywords: [
    'Hruday Bharadwaj Gollanapalli',
    'AI Engineer',
    'Full-Stack Developer',
    'Computer Science Engineer',
    'K L University',
    'Next.js Portfolio',
    'YOLO',
    'V2X Communication',
    'Spring Boot',
    'FastAPI',
  ],
  authors: [{ name: 'Hruday Bharadwaj Gollanapalli' }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    title: 'Hruday Bharadwaj Gollanapalli | AI & Full-Stack Developer',
    description:
      'Building Intelligent Solutions Through Code, AI & Innovation. Explore projects across AI/V2X transportation, Spring Boot healthcare systems, and LLM-powered education.',
    siteName: 'Hruday Bharadwaj Gollanapalli Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hruday Bharadwaj Gollanapalli | AI & Full-Stack Developer',
    description:
      'Computer Science Engineer specializing in Artificial Intelligence, Autonomous Systems, and Full-Stack Web Development.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="bg-[#080b14] text-slate-100 antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
        {children}
      </body>
    </html>
  );
}
