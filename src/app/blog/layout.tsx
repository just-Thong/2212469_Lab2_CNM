export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container mx-auto px-4 py-16 flex flex-col md:flex-row gap-10 max-w-6xl">
      <div className="flex-1 min-w-0">
        {children}
      </div>
      <aside className="w-full md:w-72 shrink-0">
        <div className="bg-slate-900 rounded-2xl shadow-lg p-6 border border-slate-800 sticky top-24 text-slate-300">
          <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider font-mono flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M2 5a2 2 0 012-2h8a2 2 0 012 2v10a2 2 0 002 2H4a2 2 0 01-2-2V5zm3 1h6v4H5V6zm6 6H5v2h6v-2z" clipRule="evenodd" />
            </svg>
            Danh mục
          </h3>
          <ul className="space-y-3 font-medium">
            <li><a href="#" className="hover:text-white hover:bg-slate-800 transition-colors block px-3 py-2 rounded-lg">Kiến trúc hệ thống</a></li>
            <li><a href="#" className="hover:text-white hover:bg-slate-800 transition-colors block px-3 py-2 rounded-lg">Lập trình Web</a></li>
            <li><a href="#" className="hover:text-white hover:bg-slate-800 transition-colors block px-3 py-2 rounded-lg">DevOps</a></li>
            <li><a href="#" className="hover:text-white hover:bg-slate-800 transition-colors block px-3 py-2 rounded-lg">Góc chia sẻ</a></li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
