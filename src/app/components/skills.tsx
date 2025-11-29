const skills = [
  "Java",
  "JDBC",
  "SQL",
  "HTML",
  "CSS",
  "JavaScript",
  "Git",
  "GitHub",
  "OOP Concepts",
  "DSA",
];
export default function Skills() {
  return (
    <section id="skills">
      <h2 style={{ color: "red" }}>Skills</h2>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}
