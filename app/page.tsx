const pages = [
  {
    num: "01",
    title: "LLD Interview Masterclass",
    desc: "9 complete LLD problems — Stack, LRU Cache, HashMap, Parking Lot, Library, Shopping Cart, Hotel Booking, Food Delivery & more. Each with class diagrams, code, and deep Q&A.",
    href: "/pages/lld.html",
    icon: "🏗️",
    theme: "accent",
    tags: ["9 Problems", "Java", "Interview Ready"],
  },
  {
    num: "02",
    title: "Design Patterns — GoF 23",
    desc: "All 23 Gang of Four design patterns with Java code examples, real-world analogies, interview priority badges, and detailed modal explanations for each pattern.",
    href: "/pages/design-patterns.html",
    icon: "🧩",
    theme: "cyan",
    tags: ["23 Patterns", "Creational", "Structural", "Behavioral"],
  },
  {
    num: "03",
    title: "SOLID Principles",
    desc: "Deep-dive into all 5 SOLID principles with Java code, violation examples, system design applications, and interview strategies. Before & after refactoring for each.",
    href: "/pages/solid.html",
    icon: "⚙️",
    theme: "green",
    tags: ["SRP", "OCP", "LSP", "ISP", "DIP"],
  },
  {
    num: "04",
    title: "LLD Syllabus & Question Bank",
    desc: "Complete topic-wise syllabus overview plus a curated bank of interview questions organized by category — OOPS, Design Patterns, and Interview Problems.",
    href: "/pages/lld-syllabus.html",
    icon: "📋",
    theme: "gold",
    tags: ["Syllabus", "Questions", "Topics"],
  },
  {
    num: "05",
    title: "System Design — HLD Mastery",
    desc: "Complete high-level design guide covering scalability, load balancing, caching, databases, CAP theorem, and full system walkthroughs for Twitter, YouTube, Uber & more.",
    href: "/pages/system-design.html",
    icon: "🌐",
    theme: "blue",
    tags: ["HLD", "Scalability", "6 Systems"],
  },
  {
    num: "06",
    title: "Class Diagram Tutorial",
    desc: "Learn UML class diagrams from scratch — fundamentals, components, relationships, multiplicity, inheritance, and real-world examples with interactive SVG diagrams.",
    href: "/pages/class-diagram-tutorial.html",
    icon: "📐",
    theme: "pink",
    tags: ["UML", "Beginner", "Visual"],
  },
  {
    num: "07",
    title: "UML Class Diagram — Advanced",
    desc: "Complete advanced UML tutorial with tabbed navigation — basics, components, relationships, multiplicity, interfaces, abstract classes, and real-world SVG examples.",
    href: "/pages/class-diagram.html",
    icon: "🔷",
    theme: "orange",
    tags: ["UML", "Advanced", "SVG"],
  },
  {
    num: "08",
    title: "Hospital Management System",
    desc: "Full UML case study — system overview, class hierarchy, detailed design with all entities (Doctor, Patient, Staff, Ward, Room), and complete Java implementation code.",
    href: "/pages/hospital-mgmt.html",
    icon: "🏥",
    theme: "rose",
    tags: ["Case Study", "UML", "Full Design"],
  },
];

export default function Home() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="hero">
        <div className="hero-badge">Study Dashboard</div>
        <h1>
          Master <em>Low-Level Design</em>
        </h1>
        <p className="hero-sub">
          Your complete interview preparation hub — LLD problems, design
          patterns, SOLID principles, system design, and UML diagrams. All in
          one place.
        </p>
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-num">8</div>
            <div className="hero-stat-label">Modules</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">23</div>
            <div className="hero-stat-label">Design Patterns</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">9</div>
            <div className="hero-stat-label">LLD Problems</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">5</div>
            <div className="hero-stat-label">SOLID Principles</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">6</div>
            <div className="hero-stat-label">System Designs</div>
          </div>
        </div>
      </section>

      {/* ─── CARD GRID ─── */}
      <section className="section">
        <div className="section-label">All Modules</div>
        <h2 className="section-title">Choose a Topic to Study</h2>
        <div className="card-grid">
          {pages.map((page) => (
            <a
              key={page.num}
              href={page.href}
              className="card"
              data-theme={page.theme}
            >
              <div className="card-number">{page.num}</div>
              <div className="card-icon">{page.icon}</div>
              <h3>{page.title}</h3>
              <p>{page.desc}</p>
              <div className="card-tags">
                {page.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="card-arrow">Open Module</div>
            </a>
          ))}
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="footer">
        <p>
          <span>LLD Hub</span> — Interview Preparation Dashboard
        </p>
      </footer>
    </>
  );
}
