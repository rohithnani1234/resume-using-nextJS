const educations = [
  {
    id: "1",
    name: "Parul University",
    description: "B.Tech — Artificial Intelligence (2021 - 2025)",
    cgpa: "8.02",
  },
  {
    id: "2",
    name: "Narayana Jr College",
    description: "Intermediate  (2019 - 2021)",
    cgpa: "92.8",
  },
  {
    id: "3",
    name: "Sri Chiatanya School",
    description: "Schooling  (2018 - 2019)",
    cgpa: "9.8",
  },
];
export default function Education() {
  return (
    <section id="education">
      <h2>Education</h2>
      <ul>
        {educations.map((education) => (
          <li key={education.id}>
            <h2>{education.name}</h2>
            <p>{education.description}</p>
            <span>{education.cgpa}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
