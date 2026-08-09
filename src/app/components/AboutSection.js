import Image from 'next/image';

export default function AboutSection() {
  return (
    <section id="about" className="container section-padding">
      <h2 className="section-title">About Me</h2>
      <div className="about-card" style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <Image src="/images/profile.jpg" alt="Harvey" width={140} height={140} style={{ borderRadius: '50%', objectFit: 'cover' }} />
        <div style={{ flex: 1 }}>
          <p>
            I'm a 4th‑year BSIT student who loves building clean, user‑friendly web experiences. 
            I'm passionate about learning new technologies, solving real‑world problems, and continuously improving my craft. 
            When I'm not coding, I enjoy gaming, reading tech blogs, and exploring new tools.
          </p>
          <div style={{ marginTop: '1rem', display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
            <span className="tag">4th Year BSIT</span>
            <span className="tag">Front‑end Focus</span>
           
          </div>
        </div>
      </div>
    </section>
  );
}