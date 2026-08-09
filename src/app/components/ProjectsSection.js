export default function ProjectsSection() {
  const projects = [
    {
      title: 'CamiasDryer',
      desc: 'An IoT-Based Camias Drying System with E-Commerce for Agrigold Farm Learning Center',
      status: 'Capstone Project',
    },
    {
      title: 'Agribid',
      desc: 'An application for bidding of agricultural products',
      status: 'Project',
    },
   
  ];
  return (
    <section id="projects" className="container section-padding">
      <h2 className="section-title">Projects</h2>
      <div className="projects-grid">
        {projects.map((p, idx) => (
          <div key={idx} className="project-card">
            <h3>{p.title}</h3>
            <p className="tech">{p.status}</p>
            <p>{p.desc}</p>
            <div className="project-overlay">
              <span>🔜</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}