import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-slate-900 shadow-lg p-4 sticky top-0 z-50 border-b border-slate-800">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-white flex items-center gap-2 group">
          <span className="text-indigo-400 font-mono">{"<"}</span>
          <span className="group-hover:text-indigo-300 transition-colors">Huy Thông</span>
          <span className="text-indigo-400 font-mono">{"/>"}</span>
        </Link>
        <div className="flex space-x-6">
          <Link href="/" className="text-slate-300 hover:text-white text-sm font-medium transition-colors">Trang chủ</Link>
          <Link href="/about" className="text-slate-300 hover:text-white text-sm font-medium transition-colors">Giới thiệu</Link>
          <Link href="/skills" className="text-slate-300 hover:text-white text-sm font-medium transition-colors">Kỹ năng</Link>
          <Link href="/projects" className="text-slate-300 hover:text-white text-sm font-medium transition-colors">Dự án</Link>
          <Link href="/blog" className="text-slate-300 hover:text-white text-sm font-medium transition-colors">Blog</Link>
          <Link href="/contact" className="text-slate-300 hover:text-white text-sm font-medium transition-colors">Liên hệ</Link>
        </div>
      </div>
    </nav>
  );
}
