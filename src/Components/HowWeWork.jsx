
const workflowSteps = [
  {
    number: "01",
    icon: "🔍",
    title: "Identify Community Needs",
    description:
      "We conduct surveys, interact with local communities, and identify the most pressing social challenges that require immediate attention.",
  },
  {
    number: "02",
    icon: "📋",
    title: "Plan Sustainable Solutions",
    description:
      "Our experts and volunteers design impactful programs with clear objectives, resource planning, and measurable outcomes.",
  },
  {
    number: "03",
    icon: "🤝",
    title: "Execute Projects",
    description:
      "With the support of volunteers, donors, and partners, we implement projects that directly benefit communities.",
  },
  {
    number: "04",
    icon: "📈",
    title: "Measure Impact",
    description:
      "We continuously monitor, evaluate, and publish transparent reports to ensure every contribution creates lasting change.",
  },
];

export default function HowWeWork() {
  return (
    <section className="svf-workflow-section">
      <div className="svf-workflow-container">
        <span className="svf-workflow-badge">
          How We Work
        </span>

        <h2 className="svf-workflow-heading">
          Our Process for <span>Creating Impact</span>
        </h2>

        <p className="svf-workflow-subtitle">
          Every initiative follows a transparent and structured approach,
          ensuring that donations and volunteer efforts create meaningful,
          measurable, and sustainable results.
        </p>

        <div className="svf-workflow-grid">
          {workflowSteps.map((step) => (
            <div className="svf-workflow-card" key={step.number}>
              <div className="svf-workflow-number">
                {step.number}
              </div>

              <div className="svf-workflow-icon">
                {step.icon}
              </div>

              <h3 className="svf-workflow-title">
                {step.title}
              </h3>

              <p className="svf-workflow-text">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}