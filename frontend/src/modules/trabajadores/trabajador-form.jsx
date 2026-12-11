import { useEffect, useId, useRef, useState } from "react";
import { Alert } from "../../components/ui/alert";
import { validarWorker } from "./trabajadores.validaton";

const FIELDS = [
  {
    name: "nombres",
    label: "Nombres",
    type: "text",
    maxLength: 100,
    minLength: 3,
    autoFocus: true,
  },
  {
    name: "ape_paterno",
    label: "Apellido paterno",
    type: "text",
    maxLength: 60,
    minLength: 3,
  },
  {
    name: "ape_materno",
    label: "Apellido materno",
    type: "text",
    maxLength: 60,
    minLength: 3,
  },
  { name: "dni", label: "DNI", type: "text", maxLength: 8, minLength: 8 },
  {
    name: "genero",
    label: "Género",
    type: "select",
    empty: "Selecciona…",
    required: true,
    options: [
      { value: "f", label: "Femenino" },
      { value: "m", label: "Masculino" },
    ],
  },
  {
    name: "fecha_nacimiento",
    label: "Fecha de nacimiento",
    type: "date",
    required: true,
  },
  {
    name: "tipo_contrato",
    label: "Tipo de contrato",
    type: "select",
    empty: "Selecciona…",
    required: true,
    options: [
      { value: "directo", label: "Directo" },
      { value: "tercero", label: "Tercero" },
    ],
  },
];

const toForm = (worker) =>
  Object.fromEntries(
    FIELDS.map((f) => {
      const value = worker?.[f.name];
      if (!value) return [f.name, ""];
      return [
        f.name,
        f.type === "date" ? String(value).slice(0, 10) : String(value),
      ];
    }),
  );

const toPayload = (form) => ({
  nombres: form.nombres.trim(),
  ape_paterno: form.ape_paterno.trim(),
  ape_materno: form.ape_materno.trim(),
  dni: form.dni.trim(),
  genero: form.genero,
  fecha_nacimiento: form.fecha_nacimiento,
  tipo_contrato: form.tipo_contrato,
});

function Field(props) {
  const { id, field, value, onChange } = props;

  return (
    <div className="form-field">
      <label htmlFor={id} className="form-label">
        {field.label}
      </label>

      {field.type === "select" ? (
        <select
          id={id}
          className="form-input"
          data-autofocus={field.autoFocus ? "" : undefined}
          value={value}
          onChange={onChange}
        >
          <option value="">{field.empty}</option>
          {field.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          className="form-input"
          type={field.type}
          maxLength={field.maxLength}
          minLength={field.minLength}
          autoComplete="off"
          data-autofocus={field.autoFocus ? "" : undefined}
          value={value}
          onChange={onChange}
        />
      )}
    </div>
  );
}

export default function WorkerForm(props) {
  const { worker, onSave, onCancel } = props;

  const formId = useId();
  const formRef = useRef(null);

  const [form, setForm] = useState(() => toForm(worker));
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (name) => (e) =>
    setForm((f) => ({ ...f, [name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const mensaje = validarWorker(form, FIELDS);
    if (mensaje) {
      setError(mensaje);
      return;
    }

    setSaving(true);

    try {
      await onSave(worker?.id, toPayload(form));
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <form ref={formRef} className="form" onSubmit={handleSubmit} noValidate>
      {FIELDS.map((field) => (
        <Field
          key={field.name}
          id={`${formId}-${field.name}`}
          field={field}
          value={form[field.name]}
          onChange={handleChange(field.name)}
        />
      ))}

      {error && <Alert type="error">{error}</Alert>}

      <div className="dialog-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancelar
        </button>

        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? "Guardando…" : "Guardar"}
        </button>
      </div>
    </form>
  );
}
