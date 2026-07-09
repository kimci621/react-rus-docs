import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-50 h-14 bg-[#1B1B1F] border-b border-[#343A46] flex items-center px-6">
      <div className="flex items-center gap-3 max-w-[1280px] mx-auto w-full">
        <Link
          href="/learn/get-started/quick-start"
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          {/* React logo */}
          <svg
            width="24"
            height="24"
            viewBox="-10.5 -9.45 21 18.9"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-[#58C4DC]"
            aria-hidden="true"
          >
            <circle cx="0" cy="0" r="2" fill="currentColor" />
            <g stroke="currentColor" strokeWidth="1.5" fill="none">
              <ellipse rx="10" ry="4.5" />
              <ellipse rx="10" ry="4.5" transform="rotate(60)" />
              <ellipse rx="10" ry="4.5" transform="rotate(120)" />
            </g>
          </svg>
          <span className="text-[#F5F6F7] font-semibold text-base">
            React Документация
          </span>
        </Link>
        <span className="text-[#999DA5] text-xs bg-[#2B2B30] px-2 py-0.5 rounded">
          v19
        </span>
      </div>
    </header>
  );
}
