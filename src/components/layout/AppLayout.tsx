import { ReactNode } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { TableOfContents } from './TableOfContents';
import { Footer } from './Footer';

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-[#1B1B1F] text-[#F5F6F7] flex flex-col">
      <Header />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 min-w-0">
          <div className="flex">
            {/* Content area */}
            <article className="flex-1 min-w-0 px-6 py-8 max-w-[720px] mx-auto w-full">
              {children}
            </article>

            {/* Right sidebar: TOC */}
            <TableOfContents />
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
