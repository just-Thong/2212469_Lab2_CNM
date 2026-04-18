import Link from 'next/link';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-20 lg:py-32">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="inline-block px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-mono font-medium mb-4 border border-indigo-200">
          Software Engineer
        </div>
        <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 tracking-tight">
          Xin chào, tôi là <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">Nguyễn Thành Huy Thông</span>
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Đam mê xây dựng các giải pháp phần mềm tối ưu, kiến trúc hệ thống vững chắc và trải nghiệm người dùng tuyệt vời thông qua công nghệ hiện đại.
        </p>
        <div className="flex justify-center gap-4 pt-4">
          <Link href="/projects" className="bg-indigo-600 text-white px-8 py-4 rounded-lg font-medium hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 flex items-center gap-2">
            Khám phá Dự án
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Link>
          <Link href="/contact" className="bg-white border border-slate-300 text-slate-800 px-8 py-4 rounded-lg font-medium hover:bg-slate-50 transition shadow-sm">
            Liên hệ ngay
          </Link>
        </div>
      </div>
    </div>
  );
}
