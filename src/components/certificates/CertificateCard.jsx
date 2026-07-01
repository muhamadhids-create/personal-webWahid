import { motion } from "framer-motion";
import { FiEye } from "react-icons/fi";

export default function CertificateCard({ certificate, onPreview }) {
  return (
    <motion.article
      className="certificate-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -7 }}
    >
      <img src={certificate.image} alt={certificate.title} loading="lazy" />
      <div>
        <span>{certificate.issuer}</span>
        <h3>{certificate.title}</h3>
        <p>{certificate.date} • {certificate.credential}</p>
        <button onClick={() => onPreview(certificate)}><FiEye /> Lihat Sertifikat</button>
      </div>
    </motion.article>
  );
}
