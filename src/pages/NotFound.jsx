import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="section page not-found">
      <h1>404</h1>
      <p>Halaman yang kamu cari tidak ditemukan.</p>
      <Link className="btn primary" to="/">Kembali ke Home</Link>
    </section>
  );
}
