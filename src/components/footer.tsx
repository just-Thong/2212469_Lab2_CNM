export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-10 mt-10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <p className="mb-4 md:mb-0 text-sm">
          © {new Date().getFullYear()} Nguyễn Thành Huy Thông. All rights reserved.
        </p>
        <div className="flex justify-center space-x-6">
          <a href="https://github.com/just-Thong" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors text-sm font-mono">
            GitHub
          </a>
          <a href="mailto:2212469@dlu.edu.vn" className="hover:text-white transition-colors text-sm font-mono">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
