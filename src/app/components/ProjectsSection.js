export default function ProjectsSection() {
  const projects = [
    { title: 'Project One', tech: 'React, API', desc: 'A brief description of the project.' },
    { title: 'Project Two', tech: 'Node.js, Express', desc: 'Another project description.' },
    { title: 'Project Three', tech: 'Next.js, Firebase', desc: 'A third project description.' },
  ];
  return (
    <section id="projects" className="container section-padding">
      <h2 className="section-title">Projects</h2>
      <div className="projects-grid">
        {projects.map((p, idx) => (
          <div key={idx} className="project-card">
            <h3>{p.title}</h3>
            <p className="tech">{p.tech}</p>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}