export default function SkillsSection() {
  const skills = ['HTML/CSS', 'JavaScript', 'React', 'Next.js', 'Python', 'Git'];
  return (
    <section id="skills" className="container section-padding">
      <h2 className="section-title">Skills</h2>
      <div className="skills-grid">
        {skills.map((skill) => (
          <div key={skill} className="skill-item">{skill}</div>
        ))}
      </div>
    </section>
  );
}