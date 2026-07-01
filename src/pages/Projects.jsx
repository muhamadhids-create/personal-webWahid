import { useMemo, useState } from "react";
import SectionTitle from "../components/common/SectionTitle.jsx";
import ProjectCard from "../components/projects/ProjectCard.jsx";
import ProjectModal from "../components/projects/ProjectModal.jsx";
import { projects } from "../data/projectsData.js";

export default function Projects() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [active, setActive] = useState(null);
  const categories = ["All", ...new Set(projects.map((item) => item.category))];
  const filtered = useMemo(() => projects.filter((item) => {
    const matchCategory = category === "All" || item.category === category;
    const matchQuery = item.title.toLowerCase().includes(query.toLowerCase());
    return matchCategory && matchQuery;
  }), [category, query]);

  return (
    <section className="section page">
      <SectionTitle eyebrow="Projects" title="Karya yang Pernah Dibuat" text="Klik tombol detail atau geser gambar di card untuk melihat halaman project lainnya." />
      <div className="toolbar">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari project..." />
        <div className="chips">
          {categories.map((item) => <button className={category === item ? "active" : ""} onClick={() => setCategory(item)} key={item}>{item}</button>)}
        </div>
      </div>
      {filtered.length ? (
        <div className="grid two">
          {filtered.map((project) => <ProjectCard key={project.id} project={project} onDetail={setActive} />)}
        </div>
      ) : <p className="empty">Project tidak ditemukan.</p>}
      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
