import SectionTitle from "../components/common/SectionTitle.jsx";
import { experiences } from "../data/experienceData.js";

export default function Experience() {
  return (
    <section className="section page">
      <SectionTitle eyebrow="Experience" title="Perjalanan Belajar" text="Ringkasan pengalaman project, sekolah, dan proses belajar programming." />
      <div className="timeline">
        {experiences.map((item) => (
          <article key={item.title}>
            <span>{item.period}</span>
            <h3>{item.title}</h3>
            <b>{item.place}</b>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
