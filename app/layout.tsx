import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { motion } from 'framer-motion';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'z.ai | Video Growth & Localization Engine',
  description: 'Enterprise B2B SaaS for AI Video Localization, Viral Hook Generation, and Global Dubbing.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <div className="flex min-h-screen flex-col">
          {/* Top Navigation - Glassmorphism */}
          <header className="sticky top-0 z-50 glass-panel rounded-none border-x-0 border-t-0">
            <div className="mx-auto flex max-w-[1800px] items-center justify-between p-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-neon-cyan flex items-center justify-center text-deep-space font-black">Z</div>
                <span className="text-xl font-bold text-white">z.ai</span>
              </div>
              <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
                <a href="/dashboard" className="hover:text-neon-cyan transition-colors">Dashboard</a>
                <a href="/agency" className="hover:text-neon-cyan transition-colors">Agency Portal</a>
                <a href="/affiliate" className="hover:text-neon-cyan transition-colors">Affiliates</a>
                <a href="/admin" className="hover:text-neon-cyan transition-colors">Admin</a>
              </nav>
              <div className="flex items-center gap-4">
                <button className="text-sm font-medium text-gray-300 hover:text-white">Login</button>
                <button className="neon-button text-sm">Start Free Trial</button>
              </div>
            </div>
          </header>

          {/* Main Content Area - optimized for ultra-wide */}
          <main className="flex-1 mx-auto w-full max-w-[1800px] p-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              {children}
            </motion.div>
          </main>

          {/* Footer */}
          <footer className="glass-panel rounded-none border-x-0 border-b-0 p-4 text-center text-xs text-gray-500">
            © 2024 z.ai Engine. All rights reserved.
          </footer>
        </div>
      </body>
    </html>
  );
}