export default function Footer() {
  return (
    <footer className="border-t border-[#2a2a2a] bg-[#080808] px-6 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <span className="text-sm font-bold text-[#f5f5f5]">AI経営基盤</span>
        <span className="text-sm text-[#525252]">
          &copy; {new Date().getFullYear()} AI経営基盤. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
