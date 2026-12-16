import { skills } from "../data/skills";

function Skills() {
  return (
    <section id="habilidades" className="py-5 bg-body-tertiary">
      <div className="container">
        <h2 className="text-center mb-4">Habilidades</h2>
        {skills.map((skill) => (
          <div key={skill.name} className="mb-3">
            <div className="d-flex justify-content-between">
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>
            <div className="progress">
              <div
                className="progress-bar"
                role="progressbar"
                style={{ width: `${skill.level}%` }}
                aria-valuenow={skill.level}
                aria-valuemin="0"
                aria-valuemax="100"
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export default Skills;
