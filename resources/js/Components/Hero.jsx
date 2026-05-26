export default function Hero() {
  return (
    <section id="home" style={{ minHeight: "90vh", display: "flex", alignItems: "center", justifyContent: "center", paddingTop: 112 }}>
      <div style={{ textAlign: "center", maxWidth: 800, margin: "0 auto" }}>
        <h1 style={{ fontSize: "2rem", color: "#e11d48" }}>
          (っ◔◡◔)っ ♥ Halo ♥
        </h1>

        <h2 style={{ fontSize: "3rem", color: "#5d3142", marginTop: 10 }}>
          Nazwa Putri Aulia
        </h2>

        <p style={{ marginTop: 20, color: "#e11d48", lineHeight: 1.8 }}>
          Web Developer & UI Designer yang fokus membangun website modern, responsive, dan aesthetic.
        </p>

        <div style={{ marginTop: 30, display: "flex", gap: 16, justifyContent: "center" }}>
          <a href="#contact" style={btn}>Contact</a>
          <a href="#project" style={btn}>Project</a>
        </div>
      </div>
    </section>
  );
}

const btn = {
  padding: "0.75rem 1.5rem",
  borderRadius: 999,
  background: "#5d3142",
  color: "#f9a8d4",
  textDecoration: "none",
};