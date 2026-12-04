export function Card(props) {
  const { title, subtitle, badge, children } = props;

  return (
    <section className="card">
      <div className="card-head">
        <div>
          <h2 className="card-title">{title}</h2>
          {subtitle && <p className="card-subtitle">{subtitle}</p>}
        </div>
        {badge && <span className="badge">{badge}</span>}
      </div>

      {children}
    </section>
  );
}
