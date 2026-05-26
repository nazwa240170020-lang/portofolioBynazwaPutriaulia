const projects = [
  { title: "Portfolio V1", desc: "UI modern aesthetic", link: "#" },
  { title: "Sistem Rawat Inap", desc: "Laravel project", link: "#" },
  { title: "SIA System", desc: "Academic system", link: "#" },
];

export default function Projects() {
  return (
    <section id="project" style={{ padding: "6rem 1.5rem" }}>
      <h2 style={{ textAlign: "center", fontSize: "2.5rem", color: "#5d3142" }}>
        Projects
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 20, marginTop: 40 }}>
        {projects.map((p, i) => (
          <div key={i} style={card}>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <a href={p.link} style={btn}>View</a>
          </div>
        ))}
      </div>
    </section>
  );
}

const card = {
  padding: 20,
  borderRadius: 20,
  background: "rgba(255,255,255,0.7)",
  border: "1px solid #f9a8d4",
};

const btn = {
  display: "inline-block",
  marginTop: 10,
  padding: "0.5rem 1rem",
  background: "#5d3142",
  color: "#f9a8d4",
  borderRadius: 999,
  textDecoration: "none",
};