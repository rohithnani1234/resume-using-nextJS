const projects = [
  {
    id: "1",
    name: "Offline Private GPT",
    description:
      "Built a web-based LLM system delivering personalized information (~90% accuracy, <2s response). Includes an admin panel for monitoring and analytics. ",
    tech: ["HTML", "CSS", "JavaScript", "LLMs (Orca mini, qwen2)", "OpenWebUI"],
  },
  {
    id: "2",
    name: "Travel & Tourism Recommendation System",
    description:
      "Hybrid recommender (content + collaborative) improved accuracy by ~18%. Processed 5k+ entries with Pandas & Scikit-learn and deployed via Flask for fast responses (<1.5s).",
    tech: ["HTML", "CSS", "Python", "Machine Learning", "Flask"],
  },
  {
    id: "3",
    name: "Hotel Reservation System (Java)",
    description:
      "Console-based system using Java, JDBC and MySQL — CRUD operations, validations and formatted reservation displays.",
    tech: ["Java", "JDBC", "MySQL"],
  },
  {
    id: "4",
    name: "Hospital Management System (Java)",
    description:
      "Patient record & appointment management using Java, JDBC and MySQL. Implemented PreparedStatements for secure DB operations and availability checks.",
    tech: ["Java", "JDBC", "MySQL", "OOPS"],
  },
];
export default function Projects() {
  return (
    <section id="projects">
      <h2 style={{ color: "red" }}>Projects</h2>
      <ul>
        {projects.map((project) => (
          <li key={project.id}>
            <h2 style={{ color: "green" }}>{project.name}</h2>
            <p>{project.description}</p>
            <ul>
              {project.tech.map((skill, index) => (
                <li key={index}>{skill}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
