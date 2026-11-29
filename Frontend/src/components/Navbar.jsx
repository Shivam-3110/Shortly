export default function Navbar() {
  return (
    <nav className="bg-violet-700 text-white px-6 py-4 flex items-center gap-2 shadow-md">
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.172 13.828a4 4 0 015.656 0l4 4a4 4 0 01-5.656 5.656l-1.102-1.101" />
      </svg>
      <span className="text-xl font-bold tracking-wide">Shortly</span>
    </nav>
  );
}
