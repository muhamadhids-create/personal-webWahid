import alquranHome from "../assets/images/alquran-home.png";
import alquranDetail from "../assets/images/alquran-detail.png";
import alquranList from "../assets/images/alquran-list.png";
import coffeeHome from "../assets/images/coffee-home.png";
import coffeeMenu from "../assets/images/coffee-menu.png";
import coffeeCart from "../assets/images/coffee-cart.png";
import coffeeDashboard from "../assets/images/coffee-dashboard.png";
import coffeeOrders from "../assets/images/coffee-orders.png";
import coffeeKasir from "../assets/images/coffee-kasir.png";

export const projects = [
  {
    id: "alquran-digital",
    title: "Al-Qur'an Digital",
    category: "React",
    year: "2026",
    featured: true,
    description:
      "Aplikasi Al-Qur'an digital untuk mencari surah, melihat daftar ayat, memilih qori, dan memutar audio ayat.",
    tech: ["React", "API Al-Qur'an", "CSS", "JavaScript"],
    images: [alquranHome, alquranDetail, alquranList],
    demo: "#",
    github: "#"
  },
  {
    id: "coffee-kiosk",
    title: "Self Ordering Kiosk Coffee Shop",
    category: "Fullstack",
    year: "2026",
    featured: true,
    description:
      "Website self ordering untuk coffee shop dengan halaman menu, cart, admin panel, kasir panel, order status, dan export data.",
    tech: ["React", "Express", "MySQL", "Sequelize"],
    images: [coffeeHome, coffeeMenu, coffeeCart, coffeeDashboard, coffeeOrders, coffeeKasir],
    demo: "#",
    github: "#"
  }
];
