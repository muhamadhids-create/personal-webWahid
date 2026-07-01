import { useState } from "react";
import { FiCopy, FiSend } from "react-icons/fi";
import SectionTitle from "../components/common/SectionTitle.jsx";
import { personalData } from "../data/personalData.js";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const copy = (text) => navigator.clipboard?.writeText(text);

  return (
    <section className="section page">
      <SectionTitle eyebrow="Contact" title="Mari Terhubung" text="Form ini siap dihubungkan ke EmailJS atau backend saat dibutuhkan." />
      <div className="contact-grid">
        <form className="panel" onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
          <input required placeholder="Nama" />
          <input required type="email" placeholder="Email" />
          <input required placeholder="Subjek" />
          <textarea required rows="6" placeholder="Pesan" />
          <button className="btn primary"><FiSend /> Kirim Pesan</button>
          {sent && <p className="success">Pesan berhasil divalidasi. Tinggal hubungkan service email.</p>}
        </form>
        <div className="panel contact-info">
          <p><b>Email</b><br />{personalData.email} <button onClick={() => copy(personalData.email)}><FiCopy /></button></p>
          <p><b>Telepon</b><br />{personalData.phone} <button onClick={() => copy(personalData.phone)}><FiCopy /></button></p>
          <p><b>Lokasi</b><br />{personalData.location}</p>
          <a className="btn" href={`https://wa.me/${personalData.phone.replace("+", "")}?text=Halo%20Wahidin,%20saya%20melihat%20portfolio%20kamu.`}>WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
