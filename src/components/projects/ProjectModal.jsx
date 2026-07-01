import { useEffect } from "react";
import { FiX } from "react-icons/fi";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import ProjectFeedback from "./ProjectFeedback.jsx";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <section className="modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true">
        <button className="modal-close" onClick={onClose} aria-label="Close modal"><FiX /></button>
        <Swiper modules={[Navigation, Pagination]} navigation pagination={{ clickable: true }}>
          {project.images.map((image) => (
            <SwiperSlide key={image}>
              <img src={image} alt={`${project.title} detail`} />
            </SwiperSlide>
          ))}
        </Swiper>
        <h2>{project.title}</h2>
        <p>{project.description}</p>
        <div className="badges">
          {project.tech.map((item) => <span key={item}>{item}</span>)}
        </div>
        <ProjectFeedback projectId={project.id} />
      </section>
    </div>
  );
}
