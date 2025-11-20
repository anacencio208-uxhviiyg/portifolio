import React, { useState, useEffect } from 'react';
import { LayoutGrid, Instagram, Linkedin, Mail, Search, PenTool, TrendingUp, Share2, FileText, X, ArrowRight, ExternalLink } from 'lucide-react';
import { CATEGORIES, PROJECTS, SERVICES, PORTFOLIO_CONTEXT } from '../constants';
import { Project } from '../types';

// Helper to get icons for categories
const getCategoryIcon = (id: string) => {
  switch (id) {
    case 'marketing': return <TrendingUp size={16} />;
    case 'social': return <Share2 size={16} />;
    case 'writing': return <PenTool size={16} />;
    case 'seo': return <Search size={16} />;
    default: return <LayoutGrid size={16} />;
  }
};

export const ShopScreen: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = activeCategory === 'all' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCategory);

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  return (
    <div className="min-h-screen bg-brand-dark text-white pb-20 relative overflow-x-hidden">
      
      {/* Background Noise/Texture */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-brand-accent/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[400px] h-[400px] bg-purple-900/10 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      {/* Navbar */}
      <nav className="sticky top-0 z-40 flex justify-between items-center p-6 bg-brand-dark/90 backdrop-blur-lg border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand-accent flex items-center justify-center text-brand-dark font-serif font-bold text-xl shadow-[0_0_15px_rgba(212,185,150,0.3)]">
            A
          </div>
          <div className="flex flex-col">
            <span className="font-medium tracking-wide leading-none">Ana Clara</span>
            <span className="text-[10px] text-white/50 tracking-wider uppercase mt-1">Digital Portfolio</span>
          </div>
        </div>
        
        <div className="flex gap-3">
          <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/5 transition-colors text-white/70 hover:text-brand-accent border border-transparent hover:border-white/10">
            <Instagram size={18} />
          </a>
          <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/5 transition-colors text-white/70 hover:text-brand-accent border border-transparent hover:border-white/10">
            <Linkedin size={18} />
          </a>
          <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/5 transition-colors text-white/70 hover:text-brand-accent border border-transparent hover:border-white/10">
            <Mail size={18} />
          </a>
        </div>
      </nav>

      {/* Intro Section */}
      <section className="px-6 pt-16 pb-10 max-w-4xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-accent/30 bg-brand-accent/10 mb-6">
           <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
           <span className="text-brand-accent text-[10px] tracking-widest uppercase font-medium">Disponível para Projetos</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif mb-6 text-white leading-[1.1]">
          Marketing <span className="text-brand-accent italic">&</span> <br/>
          Criatividade Estratégica.
        </h1>
        <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
          {PORTFOLIO_CONTEXT.bio}
        </p>
      </section>

      {/* Skills / Services Highlight */}
      <section className="px-6 mb-20 relative z-10">
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto">
            {SERVICES.map((service, idx) => (
              <div key={service.id} className="glass-panel p-6 rounded-xl hover:border-brand-accent/30 transition-colors group cursor-default flex flex-col h-full">
                <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-brand-accent mb-4 group-hover:scale-110 transition-transform duration-300">
                  {idx === 0 && <Share2 size={24} />}
                  {idx === 1 && <Search size={24} />}
                  {idx === 2 && <PenTool size={24} />}
                  {idx === 3 && <TrendingUp size={24} />}
                </div>
                <h3 className="text-lg font-serif text-white mb-2">{service.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
         </div>
      </section>

      {/* Filter Tabs */}
      <section className="sticky top-24 z-30 px-6 mb-12 flex justify-center pointer-events-none">
        <div className="glass-panel p-1.5 rounded-full inline-flex flex-wrap justify-center gap-1 shadow-2xl pointer-events-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-brand-accent text-brand-dark font-medium shadow-[0_4px_20px_rgba(212,185,150,0.3)] transform scale-105'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {getCategoryIcon(cat.id)}
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 pb-20 relative z-10 max-w-7xl mx-auto min-h-[500px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={index} 
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>
        {filteredProjects.length === 0 && (
           <div className="text-center py-20 text-white/30">
             <p>Nenhum projeto encontrado nesta categoria.</p>
           </div>
        )}
      </section>

      {/* Footer Call to Action */}
      <section className="px-6 py-24 text-center relative z-10 bg-gradient-to-b from-transparent to-black/40">
        <h3 className="text-3xl md:text-4xl font-serif mb-6 text-white">Vamos construir algo memorável?</h3>
        <button className="group relative px-8 py-4 bg-brand-accent text-brand-dark font-medium rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(212,185,150,0.4)]">
          <span className="relative z-10 flex items-center gap-2">
            Entrar em Contato <Mail size={18} />
          </span>
        </button>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 pt-4 pb-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-md animate-in fade-in duration-300" 
            onClick={() => setSelectedProject(null)}
          />
          
          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#1A1A1A] border border-white/10 rounded-3xl shadow-2xl animate-in zoom-in-95 duration-300 flex flex-col md:flex-row overflow-hidden">
            
            {/* Close Button */}
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-white text-white hover:text-black rounded-full backdrop-blur-sm transition-all"
            >
              <X size={20} />
            </button>

            {/* Image Side */}
            <div className="w-full md:w-2/5 h-64 md:h-auto relative">
               <img 
                src={selectedProject.image} 
                alt={selectedProject.title} 
                className="w-full h-full object-cover"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] md:from-transparent md:to-transparent to-transparent opacity-60 md:opacity-30" />
               
               {/* Floating Stats on Image */}
               {selectedProject.stats && (
                 <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8 md:right-8">
                   <div className="bg-brand-accent/90 backdrop-blur-md p-4 rounded-xl border border-white/20 shadow-xl">
                     <p className="text-[10px] uppercase tracking-widest text-brand-dark font-bold mb-1">Resultados</p>
                     <p className="text-xl font-serif font-medium text-brand-dark flex items-center gap-2">
                       <TrendingUp size={20} />
                       {selectedProject.stats}
                     </p>
                   </div>
                 </div>
               )}
            </div>

            {/* Content Side */}
            <div className="flex-1 p-6 md:p-10 flex flex-col">
               <div className="mb-6">
                 <span className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-brand-accent text-xs uppercase tracking-widest mb-4">
                    {CATEGORIES.find(c => c.id === selectedProject.category)?.label}
                 </span>
                 <h2 className="text-3xl md:text-4xl font-serif text-white mb-2">{selectedProject.title}</h2>
                 <p className="text-white/40 text-sm uppercase tracking-wider">{selectedProject.client}</p>
               </div>

               <div className="space-y-8">
                 <div>
                   <h3 className="text-brand-accent font-medium mb-2 flex items-center gap-2 text-sm uppercase tracking-wide">
                     <FileText size={16} /> O Projeto
                   </h3>
                   <p className="text-white/70 leading-relaxed">
                     {selectedProject.description}
                   </p>
                 </div>

                 {(selectedProject.challenge || selectedProject.solution) && (
                   <div className="grid gap-6 p-6 bg-white/[0.02] rounded-2xl border border-white/5">
                      {selectedProject.challenge && (
                        <div>
                          <h4 className="text-white font-medium mb-2 text-sm">O Desafio</h4>
                          <p className="text-white/60 text-sm leading-relaxed">{selectedProject.challenge}</p>
                        </div>
                      )}
                      {selectedProject.solution && (
                        <div>
                          <h4 className="text-white font-medium mb-2 text-sm">A Solução</h4>
                          <p className="text-white/60 text-sm leading-relaxed">{selectedProject.solution}</p>
                        </div>
                      )}
                   </div>
                 )}

                 <div>
                   <h3 className="text-white/40 text-xs uppercase tracking-wider mb-3">Skills Aplicadas</h3>
                   <div className="flex flex-wrap gap-2">
                     {selectedProject.tags.map(tag => (
                       <span key={tag} className="px-3 py-1.5 bg-white/5 hover:bg-brand-accent/10 hover:text-brand-accent rounded-lg text-xs text-white/60 border border-white/5 transition-colors">
                         #{tag}
                       </span>
                     ))}
                   </div>
                 </div>
               </div>
               
               <div className="mt-auto pt-8">
                  <button className="w-full py-4 bg-white text-brand-dark font-medium rounded-xl hover:bg-brand-accent transition-colors flex items-center justify-center gap-2">
                    Ver Projeto Completo <ExternalLink size={16} />
                  </button>
               </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

const ProjectCard: React.FC<{ project: Project; index: number; onClick: () => void }> = ({ project, index, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="group relative flex flex-col bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden cursor-pointer hover:border-brand-accent/30 transition-all duration-500 animate-in fade-in slide-in-from-bottom-8 fill-mode-backwards hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Image Container */}
      <div className="relative aspect-video overflow-hidden bg-brand-gray">
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent" />
        
        {/* Overlay Icon for "Click to Open" */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20 backdrop-blur-[2px]">
           <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white transform scale-50 group-hover:scale-100 transition-transform duration-300">
              <ArrowRight size={20} />
           </div>
        </div>
        
        {/* Overlay Stats */}
        {project.stats && (
          <div className="absolute top-4 right-4 px-3 py-1.5 bg-brand-accent/90 text-brand-dark backdrop-blur-md rounded-lg shadow-lg transform translate-y-[-10px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <span className="text-xs font-bold tracking-wide flex items-center gap-1">
              <TrendingUp size={12} />
              {project.stats}
            </span>
          </div>
        )}

        {/* Category Badge */}
        <div className="absolute top-4 left-4 px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-lg border border-white/10">
          <span className="text-[10px] uppercase tracking-wider text-white font-medium">
            {CATEGORIES.find(c => c.id === project.category)?.label || project.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-auto">
           <div className="text-brand-accent text-xs tracking-widest uppercase mb-2 opacity-80 flex justify-between items-center">
             <span>{project.client}</span>
           </div>
           <h3 className="font-serif text-2xl text-white mb-3 leading-tight group-hover:text-brand-accent transition-colors">{project.title}</h3>
           <p className="text-sm text-white/60 mb-4 leading-relaxed line-clamp-2">
             {project.description}
           </p>
        </div>
        
        <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
          {project.tags.slice(0, 3).map(tag => (
            <span key={tag} className="px-2.5 py-1 bg-white/5 rounded-md text-[11px] text-white/40 border border-white/5">
              #{tag}
            </span>
          ))}
          {project.tags.length > 3 && (
             <span className="px-2.5 py-1 bg-transparent text-[11px] text-white/30">
               +{project.tags.length - 3}
             </span>
          )}
        </div>
      </div>
    </div>
  );
};