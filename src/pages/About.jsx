import SectionTitle from "../components/common/SectionTitle.jsx";
import { personalData } from "../data/personalData.js";

export default function About() {
  return (
    <section className="section page">
      <SectionTitle eyebrow="Tentang Saya" title="Belajar, membangun, lalu memperbaiki." text="Saya suka membuat aplikasi web yang jelas alurnya, rapi datanya, dan nyaman digunakan." />
      <div className="about-grid">
        <img src={personalData.profileImage} alt={personalData.name} />
        <div className="panel">
          <h3>{personalData.name}</h3>
          <p>Saya adalah siswa {personalData.major} di {personalData.school}. Saat ini saya mendalami React, backend dengan Express/Laravel, database MySQL, dan cara membuat UI yang responsif.</p>
          <div className="info-list">
            <p><b>Lokasi:</b> {personalData.location}</p>
            <p><b>Kelas:</b> {personalData.className}</p>
            <p><b>Rayon:</b> {personalData.rayon}</p>
            <p><b>Minat:</b> Web development, backend API, dashboard, dan produk digital.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
