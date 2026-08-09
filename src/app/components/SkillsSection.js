export default function SkillsSection() {
  const skills = [
    { name: 'HTML/CSS', icon: '🌐' },
    { name: 'JavaScript', icon: '⚡' },
    { name: 'React', icon: '⚛️' },
    { name: 'Next.js', icon: '▲' },
    { name: 'Python', icon: '🐍' },
    { name: 'Git', icon: '🔀' },
  ];
  return (
    <section id="skills" className="container section-padding">
      <h2 className="section-title">Skills</h2>
      <div className="skills-grid">
        {skills.map((skill) => (
          <div key={skill.name} className="skill-item">
            <span style={{ fontSize: '2rem', display: 'block', marginBottom: '0.3rem' }}>{skill.icon}</span>
            {skill.name}
          </div>
        ))}
      </div>
    </section>
  );
}