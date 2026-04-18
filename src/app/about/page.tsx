export default function About() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="flex items-center gap-4 mb-8">
        <div className="h-px bg-slate-200 flex-1"></div>
        <h1 className="text-4xl font-bold text-slate-900 tracking-tight">Về Bản Thân</h1>
        <div className="h-px bg-slate-200 flex-1"></div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 hover:shadow-md transition">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 text-slate-800">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
            Thông Tin Cá Nhân
          </h2>
          <div className="space-y-4 text-slate-600">
            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="font-medium text-slate-500">Họ và Tên</span>
              <span className="font-semibold text-slate-900 text-right">Nguyễn Thành Huy Thông</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="font-medium text-slate-500">Mã Số Sinh Viên</span>
              <span className="font-mono text-indigo-600 text-right">2212469</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="font-medium text-slate-500">Email</span>
              <a href="mailto:2212469@dlu.edu.vn" className="font-medium text-indigo-600 hover:text-indigo-800 transition-colors text-right">2212469@dlu.edu.vn</a>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="font-medium text-slate-500">Trường Đại Học</span>
              <span className="font-semibold text-slate-900 text-right">Trường Đại học Đà Lạt (DLU)</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium text-slate-500">Chuyên Ngành</span>
              <span className="font-semibold text-slate-900 text-right">Công nghệ thông tin</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-2xl shadow-lg p-8 text-slate-300 border border-slate-800 hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M11.3 1.046A12.014 12.014 0 0010.337 2.1a2.1 2.1 0 00-1.026.06A11.961 11.961 0 005.14 4.542l-.563.35c-.161.1-.334.164-.52.196L3.92 5.11a1 1 0 00-.73 1.258l.142.42c.045.132.12.25.215.347l.46.467c.188.192.426.331.688.406l.395.113c-.027.243-.038.487-.038.732 0 1.954.918 3.708 2.351 4.846l-.16.8-.204 1.023a1 1 0 001.127 1.18l.84-.168a6.974 6.974 0 002.533-1.042l1.378-1.034a12.043 12.043 0 001.354-1.282c1.438-1.554 2.228-3.616 2.228-5.753 0-2.316-1.024-4.52-2.88-6.073-1.225-1.022-2.836-1.66-4.632-1.84zM7.5 13.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" clipRule="evenodd" />
            </svg>
            Triết Lý Kỹ Thuật
          </h2>
          <p className="leading-relaxed text-sm mb-4">
            Với vai trò là một kỹ sư phần mềm, tôi luôn hướng tới việc viết ra những dòng code <span className="text-white font-semibold">sạch sẽ, dễ bảo trì</span> và <span className="text-white font-semibold">tối ưu hiệu suất</span>.
          </p>
          <p className="leading-relaxed text-sm mb-4">
            Tôi đặc biệt quan tâm đến kiến trúc hệ thống (System Architecture), thiết kế phần mềm (Software Design) và cách áp dụng công nghệ mới.
          </p>
          <div className="mt-6 font-mono text-xs text-indigo-300 bg-slate-950 p-3 rounded-lg border border-slate-800">
            <code>{"{"}</code><br/>
            <code>&nbsp;&nbsp;"passion": ["System Design", "Web Perf", "Clean Code"]</code><br/>
            <code>{"}"}</code>
          </div>
        </div>
      </div>
    </div>
  );
}
