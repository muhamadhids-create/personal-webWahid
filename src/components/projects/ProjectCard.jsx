import { motion } from "framer-motion";
import { FiExternalLink, FiGithub, FiInfo } from "react-icons/fi";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import ProjectFeedback from "./ProjectFeedback.jsx";

export default function ProjectCard({ project, onDetail }) {
  const openFromCard = (event) => {
    if (event.target.closest("a, button, .swiper-button-next, .swiper-button-prev, .swiper-pagination")) return;
    onDetail(project);
  };

  return (
    <motion.article
      className="project-card"
      onClick={openFromCard}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
    >
      <div className="project-media">
        <Swiper modules={[Navigation, Pagination]} navigation pagination={{ clickable: true }} loop={project.images.length > 1}>
          {project.images.map((image) => (
            <SwiperSlide key={image}>
              <img src={image} alt={`${project.title} preview`} loading="lazy" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="project-body">
        <div className="project-meta">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="badges">
          {project.tech.map((item) => <span key={item}>{item}</span>)}
        </div>
        <ProjectFeedback projectId={project.id} />
        <div className="card-actions">
          <a href={project.demo} aria-label="Demo project"><FiExternalLink /> Demo</a>
          <a href={project.github} aria-label="GitHub project"><FiGithub /> GitHub</a>
          <button onClick={() => onDetail(project)}><FiInfo /> Detail</button>
        </div>
      </div>
    </motion.article>
  );
}
