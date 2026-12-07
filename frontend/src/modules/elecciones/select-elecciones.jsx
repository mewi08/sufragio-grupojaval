export function ElectionSelect(props) {
  const { elections = [], value, onChange, disabled = false} = props;

  return (
    <select
      className="select"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
    >
      <option value="">Selecciona</option>
      {elections.map((e) => (
        <option key={e.id} value={e.id}>
          {e.descripcion}
        </option>
      ))}
    </select>
  );
}