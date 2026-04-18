export default function Skills() {
  const skillCategories = [
    {
      name: "Ngôn Ngữ Lập Trình",
      skills: ["JavaScript (ES6+)", "TypeScript", "Python", "Java", "C++"]
    },
    {
      name: "Frontend Development",
      skills: ["React.js", "Next.js", "Tailwind CSS", "Redux", "Framer Motion"]
    },
    {
      name: "Backend & Cơ Sở Dữ Liệu",
      skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Redis"]
    },
    {
      name: "Công Cụ & DevOps",
      skills: ["Git", "Docker", "AWS", "CI/CD", "Linux"]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="flex items-center gap-4 mb-10">
        <div className="h-px bg-slate-200 flex-1"></div>
        <h1 className="text-4xl font-bold text-slate-900 tracking-tight">Kỹ Năng Công Nghệ</h1>
        <div className="h-px bg-slate-200 flex-1"></div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        {skillCategories.map((category, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition">
            <h2 className="text-sm font-semibold mb-4 text-indigo-600 font-mono uppercase tracking-wider">{category.name}</h2>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, idx) => (
                <span key={idx} className="bg-slate-50 text-slate-700 px-3 py-1.5 rounded-lg text-sm font-medium border border-slate-200 hover:bg-slate-100 transition-colors">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
