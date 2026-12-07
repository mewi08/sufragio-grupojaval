export function ItemCard(props) {
  const { title, description, details = [], content, children } = props;
  return (
    <article className="item-card">
      <div className="item-card-main">
        <h3 className="item-card-title">{title}</h3>
        {description && <p className="item-card-description">{description}</p>}
      </div>

      {details.length > 0 && (
        <dl className="item-card-details">
          {details.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}

      {content}

      {children && <div className="item-card-actions">{children}</div>}
    </article>
  );
}