import Link from 'next/link';
import { projects } from '@/data/projects';

export default function Projects() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-6xl">
      <div className="flex items-center gap-4 mb-10">
        <div className="h-px bg-slate-200 flex-1"></div>
        <h1 className="text-4xl font-bold text-slate-900 tracking-tight">Dự Án Tiêu Biểu</h1>
        <div className="h-px bg-slate-200 flex-1"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Link href={`/projects/${project.id}`} key={project.id} className="block group">
            <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-200 p-6 h-full flex flex-col hover:-translate-y-1">
              <h2 className="text-xl font-bold mb-3 text-slate-900 group-hover:text-indigo-600 transition-colors">{project.title}</h2>
              <p className="text-slate-600 mb-6 flex-1 text-sm leading-relaxed line-clamp-3">{project.description}</p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.technologies.map(tech => (
                  <span key={tech} className="bg-indigo-50 text-indigo-700 font-mono text-[10px] px-2.5 py-1 rounded-md uppercase tracking-wider font-semibold border border-indigo-100">{tech}</span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
