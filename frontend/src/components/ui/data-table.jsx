import { Alert } from "./alert";
import { Pencil, Trash2 } from "lucide-react";

export function DataTable(props) {
  const {
    columns = [],
    rows = [],
    loading = false,
    error = "",
    editingId,
    onUpdate,
    onDelete,
  } = props;

  if (error) return <Alert type="error">{error}</Alert>;
  if (loading) return <p className="table-empty" role="status">Cargando…</p>;
  if (rows.length === 0) return <p className="table-empty">No hay registros.</p>;

  const hasActions = onUpdate || onDelete;

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} scope="col">{column.header}</th>
            ))}
            {hasActions && <th scope="col" className="actions">Acciones</th>}
          </tr>
        </thead>

        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className={row.id === editingId ? "is-editing" : undefined}>
              {columns.map((column) => (
                <td key={column.key}>
                  {column.render ? column.render(row) : row[column.key]}
                </td>
              ))}

              {hasActions && (
                <td className="actions">
                  {onUpdate && (
                    <button type="button" className="btn btn-secondary" onClick={() => onUpdate(row)}>
                      <Pencil size={13} />
                    </button>
                  )}

                  {onDelete && (
                    <button type="button" className="btn btn-danger" onClick={() => onDelete(row)}>
                      <Trash2 size={13} />
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}