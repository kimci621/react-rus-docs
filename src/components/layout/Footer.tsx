export function Footer() {
  return (
    <footer className="border-t border-[#343A46] py-6 px-6">
      <div className="max-w-[1280px] mx-auto text-center text-[#999DA5] text-sm">
        <p>
          Построено на Next.js + MDX. Контент основан на{' '}
          <a
            href="https://react.dev/learn"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#58C4DC] hover:underline"
          >
            react.dev
          </a>
        </p>
      </div>
    </footer>
  );
}
