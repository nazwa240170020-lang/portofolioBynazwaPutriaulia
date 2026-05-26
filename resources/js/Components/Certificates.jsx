const certificates = [
  { title: "Pythagoras Fisika" },
  { title: "Olimpiade SKD" },
  { title: "Lomba Menulis" },
];

export default function Certificates() {
  return (
    <section id="certificate" style={{ padding: "6rem 1.5rem" }}>
      <h2 style={{ textAlign: "center", fontSize: "2.5rem", color: "#5d3142" }}>
        Certificates
      </h2>

      <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap", marginTop: 40 }}>
        {certificates.map((c, i) => (
          <div key={i} style={box}>
            {c.title}
          </div>
        ))}
      </div>
    </section>
  );
}

const box = {
  padding: 20,
  borderRadius: 20,
  background: "#fff",
  border: "1px solid #f9a8d4",
};