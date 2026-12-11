export const EDAD_MINIMA = 18;
export const EDAD_MAXIMA = 60;

export function calcularEdad(fechaNacimiento, hoy = new Date()) {
  const nacimiento = new Date(`${fechaNacimiento}T00:00:00`);
  let edad = hoy.getFullYear() - nacimiento.getFullYear();
  const aunNoCumple =
    hoy.getMonth() < nacimiento.getMonth() ||
    (hoy.getMonth() === nacimiento.getMonth() &&
      hoy.getDate() < nacimiento.getDate());

  return aunNoCumple ? edad - 1 : edad;
}

export function validarWorker(form, fields) {
  for (const field of fields) {
    const value = String(form[field.name] ?? "").trim();

    if (field.required && !value) {
      return `El campo ${field.label} es obligatorio.`;
    }

    if (field.minLength && value.length < field.minLength) {
      return `${field.label} debe tener al menos ${field.minLength} caracteres.`;
    }

    if (field.name === "dni" && !/^\d+$/.test(value)) {
      return "El DNI solo debe contener números.";
    }
  }

  if (form.fecha_nacimiento) {
    const edad = calcularEdad(form.fecha_nacimiento);

    if (Number.isNaN(edad)) {
      return "La fecha de nacimiento no es válida.";
    }
    if (edad < EDAD_MINIMA) {
      return `El trabajador debe tener al menos ${EDAD_MINIMA} años.`;
    }
    if (edad > EDAD_MAXIMA) {
      return `El trabajador no puede tener más de ${EDAD_MAXIMA} años.`;
    }
  }

  return null;
}