import React, { useState, useEffect } from 'react';
import { FaGithub, FaExternalLinkAlt, FaPlus } from 'react-icons/fa';
import { client, urlFor } from '../sanityClient';

function Projects() {
  // Start with an empty array so it shows nothing until Sanity loads
  const [projects, setProjects] = useState([]);
  const [expandedIds, setExpandedIds] = useState([]);

  useEffect(() => {
    // Fetch live projects from Sanity
    client.fetch('*[_type == "project"] | order(year desc)').then((docs) => {
      if (!docs || docs.length === 0) return;
      setProjects(docs.map((doc) => ({
        ...doc,
        id: doc._id,
        image: doc.image ? urlFor(doc.image).url() : null,
      })));
    });
  }, []);

  const toggleProject = (id) => {
    setExpandedIds(prev => 
      prev.includes(id) 
        ? prev.filter(i => i !== id) 
        : [...prev, id] 
    );
  };

  // If there are no projects yet, just return the header (or you can return null to hide the whole section)
  if (projects.length === 0) {
    return (
      <section id="projects" className="py-24 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-accent font-medium tracking-wider text-sm uppercase mb-2">Selected Work</p>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-text">Projects I've Built</h2>
          <p className="text-text/50 mt-8">No projects published yet.</p>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="py-24 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="mb-16">
          <p className="text-accent font-medium tracking-wider text-sm uppercase mb-2">Selected Work</p>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-text">Projects I've Built</h2>
        </div>

        {/* Projects List */}
        <div className="space-y-4">
          {projects.map((project) => {
            const isExpanded = expandedIds.includes(project.id);
            
            return (
              <div 
                key={project.id} 
                className="border border-white/10 rounded-2xl bg-white/[0.02] hover:border-accent/30 transition-colors duration-300 overflow-hidden"
              >
                {/* Clickable Header Row */}
                <button 
                  onClick={() => toggleProject(project.id)}
                  className="w-full flex items-center justify-between p-6 md:p-8 text-left"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className={`text-xl md:text-2xl font-heading font-semibold transition-colors duration-300 ${isExpanded ? 'text-accent' : 'text-text'}`}>
                        {project.title}
                      </h3>
                      <span className="text-xs text-text/40 font-mono border border-white/10 px-2 py-0.5 rounded">
                        {project.year}
                      </span>
                    </div>
                    <p className="text-sm text-text/60 font-medium">
                      {project.shortTech}
                    </p>
                  </div>

                  {/* The Plus Icon */}
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border border-white/20 transition-all duration-500 ${isExpanded ? 'bg-accent/10 border-accent' : 'hover:border-accent hover:text-accent'}`}>
                    <FaPlus className={`w-4 h-4 transition-transform duration-500 ${isExpanded ? 'rotate-45' : ''}`} />
                  </div>
                </button>

                {/* Expandable Content Area (Safe Animation) */}
                <div 
                  className={`transition-all duration-500 ease-in-out overflow-hidden ${isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="px-6 md:px-8 pb-8 pt-2 border-t border-white/5">
                    <div className="flex flex-col md:flex-row gap-8">
                      
                      {/* Project Image */}
                      <div className="w-full md:w-1/2 aspect-video rounded-xl overflow-hidden border border-white/10 bg-bg">
                        {project.image && (
                          <img 
                            src={project.image} 
                            alt={project.title} 
                            className="w-full h-full object-cover" 
                          />
                        )}
                      </div>

                      {/* Details & Links */}
                      <div className="flex-1 flex flex-col justify-center">
                        <p className="text-text/70 leading-relaxed mb-6">
                          {project.description}
                        </p>
                        
                        <div className="flex flex-wrap gap-4">
                          {project.githubLink && (
                            <a 
                              href={project.githubLink} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 px-5 py-2.5 border border-white/10 rounded-lg text-sm font-medium text-text/80 hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-300"
                            >
                              <FaGithub className="w-4 h-4" />
                              View Code
                            </a>
                          )}
                          
                          {project.liveLink && (
                            <a 
                              href={project.liveLink} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 px-5 py-2.5 bg-accent text-bg rounded-lg text-sm font-bold hover:bg-accent/90 transition-all duration-300"
                            >
                              <FaExternalLinkAlt className="w-4 h-4" />
                              Live Demo
                            </a>
                          )}
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;