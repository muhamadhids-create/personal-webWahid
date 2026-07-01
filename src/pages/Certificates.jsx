import { useState } from "react";
import SectionTitle from "../components/common/SectionTitle.jsx";
import CertificateCard from "../components/certificates/CertificateCard.jsx";
import CertificateModal from "../components/certificates/CertificateModal.jsx";
import { certificates } from "../data/certificatesData.js";

export default function Certificates() {
  const [active, setActive] = useState(null);

  return (
    <section className="section page">
      <SectionTitle eyebrow="Certificates" title="Sertifikat" text="Sertifikat Dicoding disimpan sebagai asset lokal dan bisa dibuka lewat modal preview." />
      <div className="grid two">
        {certificates.map((certificate) => (
          <CertificateCard key={certificate.id} certificate={certificate} onPreview={setActive} />
        ))}
      </div>
      <CertificateModal certificate={active} onClose={() => setActive(null)} />
    </section>
  );
}
