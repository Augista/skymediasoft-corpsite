import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Check,
  Code2,
  Layers3,
  Menu,
  MessagesSquare,
  MonitorSmartphone,
  PenTool,
  Sparkles,
  Workflow,
} from "lucide-react";

const services = [
  {
    icon: MonitorSmartphone,
    title: "Website & aplikasi",
    description:
      "Website dan aplikasi yang intuitif, cepat, dan dirancang untuk kebutuhan pengguna Anda.",
    tag: "WEB & SELULER",
  },
  {
    icon: Blocks,
    title: "Software custom",
    description:
      "Solusi yang dibuat khusus untuk menyederhanakan proses dan tantangan bisnis Anda.",
    tag: "SOFTWARE KHUSUS",
  },
  {
    icon: Layers3,
    title: "Sistem terintegrasi",
    description:
      "Hubungkan data dan operasional dalam satu sistem yang bekerja lebih efisien.",
    tag: "SISTEM BISNIS",
  },
  {
    icon: PenTool,
    title: "UI/UX design",
    description:
      "Pengalaman digital yang tidak hanya terlihat baik, tetapi juga nyaman digunakan.",
    tag: "DESAIN PRODUK",
  },
];

function Brand() {
  return (
    <a
      href="#beranda"
      className="brand"
      aria-label="SkyMediaSoft, kembali ke beranda"
    >
      <span className="brand-mark">
        <span />
        <span />
        <span />
        <span />
      </span>
      <span>
        sky<span className="brand-accent">mediasoft</span>
        <span className="brand-dot">.</span>
      </span>
    </a>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Navigasi utama">
          <a href="#beranda">Beranda</a>
          <a href="#layanan">Layanan</a>
          <a href="#solusi">Solusi</a>
          <a href="#tentang">Tentang Kami</a>
        </nav>
        <a className="header-cta" href="#kontak">
          Mulai Konsultasi <ArrowUpRight size={16} />
        </a>
        <details className="mobile-menu">
          <summary aria-label="Buka menu navigasi">
            <Menu size={23} />
          </summary>
          <nav aria-label="Navigasi seluler">
            <a href="#beranda">Beranda</a>
            <a href="#layanan">Layanan</a>
            <a href="#solusi">Solusi</a>
            <a href="#tentang">Tentang Kami</a>
            <a href="#kontak">Mulai Konsultasi</a>
          </nav>
        </details>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section className="hero" id="beranda">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" /> PARTNER DIGITAL ANDA
          </div>
          <h1>
            Ide besar dimulai dari <span>solusi digital</span> yang tepat
            <span className="orange-dot">.</span>
          </h1>
          <p>
            Kami membantu bisnis bertumbuh melalui teknologi yang tepat guna,
            mudah digunakan, dan dibuat untuk masa depan.
          </p>
          <div className="hero-actions">
            <a href="#kontak" className="button button-primary">
              Ceritakan Ide Anda <ArrowUpRight size={17} />
            </a>
            <a href="#layanan" className="text-link">
              Jelajahi Layanan <ArrowDown size={16} />
            </a>
          </div>
          <div className="hero-note">
            <span className="note-icon">
              <Sparkles size={17} />
            </span>
            <span>
              Dari ide hingga implementasi,
              <br />
              <strong>kami siap menjadi partner Anda.</strong>
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="photo-wrap">
            <Image
              src="/hero-studio.png"
              alt="Tim pengembang berdiskusi di studio kerja"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 50vw"
              className="hero-image"
            />
            <div className="image-label">
              <span className="label-dot" /> SIAP UNTUK MASA DEPAN
            </div>
          </div>
          <div className="floating-card">
            <div className="floating-icon">
              <Code2 size={22} />
            </div>
            <div>
              <strong>Teknologi yang tepat.</strong>
              <span>Untuk langkah yang lebih besar.</span>
            </div>
            <ArrowUpRight size={18} />
          </div>
          <div className="visual-caption">
            <span>BERPIKIR BERSAMA.</span>
            <span>BERKEMBANG BERSAMA.</span>
          </div>
        </div>
      </div>
      <div className="hero-bottom">
        <div className="container hero-bottom-inner">
          <span>PARTNER DIGITAL UNTUK SETIAP LANGKAH</span>
          <div>
            <span>Strategi</span>
            <i /> <span>Desain</span>
            <i /> <span>Teknologi</span>
          </div>
          <a href="#layanan" aria-label="Lihat layanan">
            <ArrowDown size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="section services" id="layanan">
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" /> APA YANG KAMI LAKUKAN
            </div>
            <h2>
              Solusi digital, <span>untuk tujuan nyata.</span>
            </h2>
          </div>
          <p>
            Setiap bisnis punya cerita dan tantangan yang berbeda. Kami hadir
            dengan solusi yang dibuat sesuai kebutuhan Anda.
          </p>
        </div>
        <div className="services-grid">
          {services.map(({ icon: Icon, title, description, tag }, i) => (
            <article className="service-card" key={title}>
              <div className="service-top">
                <div className="service-icon">
                  <Icon size={23} strokeWidth={1.7} />
                </div>
                <span>0{i + 1}</span>
              </div>
              <div>
                <span className="card-tag">{tag}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <a href="#kontak" aria-label={`Diskusikan ${title}`}>
                <ArrowUpRight size={19} />
              </a>
            </article>
          ))}
        </div>
        <div className="services-foot">
          <span>Belum yakin solusi yang Anda butuhkan?</span>
          <a href="#kontak">
            Mari diskusikan bersama <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

export type Project = {
  title: string;
  category: string;
  description: string;
  visual: "dashboard" | "commerce" | "mobile";
};
function ProjectVisual({ type }: { type: Project["visual"] }) {
  if (type === "dashboard")
    return (
      <div className="project-art art-dashboard">
        <div className="browser">
          <div className="browser-top">
            <span />
            <span />
            <span />
          </div>
          <div className="dashboard-content">
            <div className="dashboard-sidebar">
              <b />
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="dashboard-main">
              <div className="mock-title">
                Overview <span>Dashboard</span>
              </div>
              <div className="mock-stats">
                <i />
                <i />
                <i />
              </div>
              <div className="mock-chart">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  if (type === "commerce")
    return (
      <div className="project-art art-commerce">
        <div className="commerce-window">
          <div className="commerce-nav">
            STUDIO <span>COLLECTION &nbsp;&nbsp; ABOUT</span>
          </div>
          <div className="commerce-body">
            <small>THOUGHTFULLY MADE</small>
            <strong>
              Made for
              <br />
              the everyday.
            </strong>
            <span>DISCOVER THE COLLECTION &nbsp; ↗</span>
          </div>
          <div className="commerce-shape" />
        </div>
      </div>
    );
  return (
    <div className="project-art art-mobile">
      <div className="phone">
        <div className="phone-speaker" />
        <small>Selamat pagi,</small>
        <strong>
          Mulai hari
          <br />
          lebih mudah.
        </strong>
        <div className="phone-box">
          <span>Ringkasan aktivitas</span>
          <b>Semua dalam satu tempat.</b>
        </div>
        <div className="phone-row">
          <i />
          <i />
          <i />
        </div>
      </div>
    </div>
  );
}

export function Projects({ projects }: { projects: Project[] }) {
  return (
    <section className="section projects" id="solusi">
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" /> DIBUAT UNTUK BERDAMPAK
            </div>
            <h2>
              Teknologi yang bekerja <span>untuk Anda.</span>
            </h2>
          </div>
          <p>
            Dari gagasan awal hingga solusi yang siap digunakan, inilah gambaran
            yang bisa kita wujudkan bersama.
          </p>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <ProjectVisual type={project.visual} />
              <div className="project-meta">
                <span>{project.category}</span>
                <ArrowUpRight size={19} />
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </article>
          ))}
        </div>
        <p className="project-disclaimer">Ilustrasi konsep solusi digital.</p>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="section process" id="tentang">
      <div className="container process-grid">
        <div>
          <div className="eyebrow light-eyebrow">
            <span className="eyebrow-line" /> CARA KAMI BEKERJA
          </div>
          <h2>
            Partner yang memahami <span>arah Anda.</span>
          </h2>
          <p className="process-intro">
            Teknologi yang baik dimulai dari mendengarkan. Kami bekerja bersama
            Anda untuk menemukan solusi yang benar-benar berarti bagi bisnis.
          </p>
          <a href="#kontak" className="button button-light">
            Kenali Kami Lebih Dekat <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="process-list">
          <div>
            <span>
              <MessagesSquare size={22} />
            </span>
            <div>
              <h3>Mulai dengan mendengarkan</h3>
              <p>Kami pelajari kebutuhan, tantangan, dan tujuan bisnis Anda.</p>
            </div>
          </div>
          <div>
            <span>
              <Workflow size={22} />
            </span>
            <div>
              <h3>Rancang solusi yang tepat</h3>
              <p>
                Strategi dan desain disusun agar teknologi bekerja untuk Anda.
              </p>
            </div>
          </div>
          <div>
            <span>
              <Check size={22} />
            </span>
            <div>
              <h3>Wujudkan dan berkembang</h3>
              <p>Kami membangun, menguji, dan mendampingi setiap langkahnya.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="contact-section" id="kontak">
      <div className="container">
        <div className="contact-box">
          <div>
            <div className="eyebrow light-eyebrow">
              <span className="eyebrow-line" /> MARI MULAI SESUATU
            </div>
            <h2>
              Punya ide? <span>Mari wujudkan bersama.</span>
            </h2>
            <p>
              Cerita besar selalu dimulai dari percakapan sederhana. Yuk,
              diskusikan kebutuhan digital bisnis Anda.
            </p>
          </div>
          <div className="contact-action">
            <a
              href="https://wa.me/6281329128393?text=Halo%2C%20saya%20ingin%20konsultasi%20proyek%20digital."
              className="button button-light"
            >
              Mulai Percakapan <ArrowUpRight size={17} />
            </a>
            <span>Chat langsung melalui WhatsApp.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const questions = [
    {
      question: "Software seperti apa yang bisa dibuat?",
      answer:
        "Kami membantu membuat website, aplikasi mobile, dashboard interaktif, dan sistem bisnis sesuai kebutuhan Anda.",
    },
    {
      question: "Berapa lama proses pembuatan software?",
      answer:
        "Waktunya bergantung pada ruang lingkup dan kompleksitas. Estimasi akan dibahas setelah kebutuhan proyek dipahami.",
    },
    {
      question: "Apakah saya perlu memahami hal teknis?",
      answer:
        "Tidak perlu. Kami akan mendampingi dari penggalian kebutuhan hingga solusi siap digunakan.",
    },
    {
      question: "Apakah software bisa dikembangkan lagi nanti?",
      answer:
        "Bisa. Solusi dapat dievaluasi dan dikembangkan seiring perubahan kebutuhan bisnis Anda.",
    },
  ];

  return (
    <section className="section faq" id="faq">
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" /> Pertanyaan yang sering ditanyakan
            </div>
            <h2>
              Tentang solusi kami, <span>jawabannya di sini.</span>
            </h2>
          </div>
          <p>
            Ada yang ingin diketahui sebelum memulai? Berikut beberapa jawaban
            singkat.
          </p>
        </div>
        <div className="faq-list">
          {questions.map(({ question, answer }) => (
            <details className="faq-item" key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}



export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div>
            <Brand />
            <p>
              Partner teknologi untuk ide yang lebih besar dan bisnis yang terus
              berkembang.
            </p>
          </div>
          <div className="footer-nav">
            <span>JELAJAHI</span>
            <a href="#layanan">Layanan</a>
            <a href="#solusi">Solusi</a>
            <a href="#tentang">Tentang Kami</a>
          </div>
          <div className="footer-nav">
            <span>MARI TERHUBUNG</span>
            <a href="#kontak">
              Mulai Konsultasi <ArrowUpRight size={15} />
            </a>
            <p>Siap mendengarkan ide Anda.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 SkyMediaSoft.</span>
          <a href="#beranda">Kembali ke atas</a>
        </div>
      </div>
    </footer>
  );
}
