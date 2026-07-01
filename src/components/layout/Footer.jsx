import { personalData } from "../../data/personalData.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <h3>{personalData.name}</h3>
        <p>Portfolio web developer dengan fokus pada React, backend, dan aplikasi yang rapi dipakai.</p>
      </div>
      <p>© {new Date().getFullYear()} {personalData.shortName}. All rights reserved.</p>
    </footer>
  );
}
