import {
  SiteHeader,
  Hero,
  Services,
  Projects,
  Process,
  Faq,
  Contact,
  Footer,
  type Project,
} from "@/components/landing";

const projects: Project[] = [
  {
    title: "Dashboard Operasional",
    category: "SISTEM BISNIS",
    description:
      "Pantau aktivitas dan data bisnis melalui satu dashboard yang mudah digunakan.",
    visual: "dashboard",
  },
  {
    title: "Etalase Digital",
    category: "E-COMMERCE",
    description:
      "Tampilkan produk dan bantu pelanggan menemukan koleksi yang sesuai.",
    visual: "commerce",
  },
  {
    title: "Aplikasi Layanan",
    category: "APLIKASI SELULER",
    description:
      "Sederhanakan aktivitas harian dengan pengalaman yang praktis di ponsel.",
    visual: "mobile",
  },
];

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <Projects projects={projects} />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
