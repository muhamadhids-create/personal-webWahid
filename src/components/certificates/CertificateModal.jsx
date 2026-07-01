import { FiX } from "react-icons/fi";

export default function CertificateModal({ certificate, onClose }) {
  if (!certificate) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <section className="modal certificate-preview" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true">
        <button className="modal-close" onClick={onClose} aria-label="Close modal"><FiX /></button>
        <img src={certificate.image} alt={certificate.title} />
        <h2>{certificate.title}</h2>
      </section>
    </div>
  );
}
