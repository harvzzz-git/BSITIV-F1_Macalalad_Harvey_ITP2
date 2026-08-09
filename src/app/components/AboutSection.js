import Image from 'next/image';

export default function AboutSection() {
  return (
    <section id="about" className="container section-padding">
      <h2 className="section-title">About Me</h2>
      <div className="about-card" style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <Image src="/images/profile.jpg" alt="Profile" width={120} height={120} style={{ borderRadius: '50%' }} />
        <p style={{ flex: 1 }}>
          I'm a [year]‑year BSIT student with a passion for building clean and functional digital experiences...
        </p>
      </div>
    </section>
  );
}