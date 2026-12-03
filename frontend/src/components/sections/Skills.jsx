const stack = [
  ['Languages', 'Java, Python, JavaScript, SQL'],
  ['Backend', 'Node.js, Express, JWT, REST APIs'],
  ['Databases & Caching', 'MongoDB, MySQL, Redis'],
  ['AI / ML', 'Gemini, LLM integration, PyTorch, Flask'],
  ['DevOps & Tools', 'Docker, Git, GitHub, Postman'],
  ['Frontend', 'React, HTML5, CSS3, Tailwind CSS'],
];

export default function Skills() {
  return (
    <section id="skills" className="wrap split section">
      <h2>Tech Stack</h2>
      <dl className="tech-stack">
        {stack.map(([label, tools]) => (
          <div key={label}><dt>{label}</dt><dd>{tools}</dd></div>
        ))}
      </dl>
    </section>
  );
}
