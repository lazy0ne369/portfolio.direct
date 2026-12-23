export function SkillOrbitCube() {
  return (
    <div className="skill-cube-wrap" aria-hidden="true">
      <div className="skill-cube-orbit">
        <div className="skill-cube">
          <span className="skill-cube__face skill-cube__face--front" />
          <span className="skill-cube__face skill-cube__face--back" />
          <span className="skill-cube__face skill-cube__face--left" />
          <span className="skill-cube__face skill-cube__face--right" />
          <span className="skill-cube__face skill-cube__face--top" />
          <span className="skill-cube__face skill-cube__face--bottom" />
        </div>
        <span className="skill-cube-ring" />
      </div>
    </div>
  );
}
