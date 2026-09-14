export default function Footer() {
  return (
    <footer className="border-t border-line-light">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 font-mono text-[11px] text-muted-light sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <span>© {new Date().getFullYear()} /main</span>
        <span>Built with Next.js, Three.js &amp; Tailwind CSS</span>
      </div>
    </footer>
  );
}
