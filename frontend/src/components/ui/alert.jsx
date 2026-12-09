export function Alert(props) {
  const { type = "info", children } = props;

  return (
    <p className={`alert alert-${type}`}>
      {children}
    </p>
  );
}
