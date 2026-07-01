import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiGithub, FiInstagram, FiLinkedin, FiMail } from "react-icons/fi";
import SectionTitle from "../components/common/SectionTitle.jsx";
import ProjectCard from "../components/projects/ProjectCard.jsx";
import { personalData } from "../data/personalData.js";
import { projects } from "../data/projectsData.js";
import { skills } from "../data/skillsData.js";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-bg" />
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
          <span className="eyebrow">Hello, I'm</span>
          <h1>{personalData.name}</h1>
          <p className="typing">{personalData.roles.join(" | ")}</p>
          <p>Siswa PPLG SMK Wikrama Bogor yang fokus membangun website modern, backend yang rapi, dan pengalaman pengguna yang enak dipakai.</p>
          <div className="hero-actions">
            <Link className="btn primary" to="/projects">Lihat Project</Link>
            <Link className="btn" to="/contact">Hubungi Saya</Link>
          </div>
          <div className="socials">
            <a href={personalData.socials.github}><FiGithub /></a>
            <a href={personalData.socials.instagram}><FiInstagram /></a>
            <a href={personalData.socials.linkedin}><FiLinkedin /></a>
            <a href={`mailto:${personalData.email}`}><FiMail /></a>
          </div>
        </motion.div>
        <motion.div className="hero-photo" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}>
          <img src={personalData.profileImage} alt={personalData.name} />
        </motion.div>
      </section>

      <section className="stats">
        <div><strong>{projects.length}+</strong><span>Project</span></div>
        <div><strong>2</strong><span>Sertifikat</span></div>
        <div><strong>{skills.length}+</strong><span>Teknologi</span></div>
      </section>

      <section className="section">
        <SectionTitle eyebrow="Featured" title="Project Terbaru" text="Project utama yang sudah memakai gambar asli dari folder assets." />
        <div className="grid two">
          {projects.filter((item) => item.featured).map((project) => (
            <ProjectCard key={project.id} project={project} onDetail={() => {}} />
          ))}
        </div>
      </section>
    </>
  );
}
