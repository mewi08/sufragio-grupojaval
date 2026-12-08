import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Trash2 } from "lucide-react";
import {
  Alert,
  Card,
  ConfirmDialog,
  DataTable,
  Dialog,
  Page,
} from "../../components/ui/";
import WorkerForm from "./trabajador-form";
import { useWorkers } from "./use-trabajador";

const trail = [{ label: "Menú", to: "/" }, { label: "Trabajadores" }];

const GENDER_LABEL = { f: "Femenino", m: "Masculino" };
const CONTRACT_LABEL = { directo: "Directo", tercero: "Tercero" };

const COLUMNS = [
  { key: "nombres", header: "Nombres" },
  {
    key: "apellidos",
    header: "Apellidos",
    render: (worker) => `${worker.ape_paterno} ${worker.ape_materno}`,
  },
  { key: "dni", header: "DNI" },
  {
    key: "genero",
    header: "Género",
    render: (worker) => GENDER_LABEL[worker.genero],
  },
  {
    key: "fecha_nacimiento",
    header: "Fecha de nacimiento",
    render: (worker) => String(worker.fecha_nacimiento).slice(0, 10),
  },
  {
    key: "tipo_contrato",
    header: "Tipo de contrato",
    render: (worker) => CONTRACT_LABEL[worker.tipo_contrato],
  },
];

const fullName = (worker) =>
  [worker.nombres, worker.ape_paterno, worker.ape_materno]
    .filter(Boolean)
    .join(" ");

const countLabel = (n) => `${n} ${n === 1 ? "Trabajador" : "Trabajadores"}`;

export default function Workers() {
  const titleRef = useRef(null);

  const { workers, loading, error, getWorker, saveWorker, removeWorker } =
    useWorkers();

  const [status, setStatus] = useState("");
  const [actionError, setActionError] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const PAGE_SIZE = 5;

  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(workers.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);

  const pageRows = workers.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openUpdate = async (worker) => {
    setActionError("");
    try {
      setEditing(await getWorker(worker.id));
      setFormOpen(true);
    } catch (err) {
      setActionError(err.message);
    }
  };

  const handleSave = async (id, data) => {
    await saveWorker(id, data);
    setStatus(
      `Trabajador «${data.nombres} ${data.ape_paterno}» ${id ? "actualizado" : "creado"}`,
    );
    setFormOpen(false);
  };

  const askDelete = (worker) => {
    setDeleteError("");
    setToDelete(worker);
  };

  const confirmDelete = async () => {
    setDeleting(true);
    setDeleteError("");

    try {
      await removeWorker(toDelete.id);
      setStatus(`Trabajador «${fullName(toDelete)}» eliminado`);
      setToDelete(null);
    } catch (err) {
      setDeleteError(err.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Page
      title="Trabajadores"
      subtitle="Administra los trabajadores de tu tienda."
      route={trail}
      status={status}
      titleRef={titleRef}
      action={
        <button
          type="button"
          className="btn btn-primary btn-block"
          onClick={openCreate}
        >
          <Plus size={20} />
          Crear trabajador
        </button>
      }
    >
      {actionError && <Alert type="error">{actionError}</Alert>}

      <Card
        title="Trabajadores de tu tienda"
        subtitle="Ordenados de la A a la Z"
        badge={loading || error ? undefined : countLabel(workers.length)}
      >
        <DataTable
          columns={COLUMNS}
          rows={pageRows}
          loading={loading}
          error={error}
          editingId={editing?.id}
          onUpdate={openUpdate}
          onDelete={askDelete}
        />
      </Card>
      {totalPages > 1 && (
        <nav className="pagination" aria-label="Paginación">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          <span>
            Página {currentPage} de {totalPages}
          </span>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setPage(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </nav>
      )}

      <Dialog
        open={formOpen}
        title={editing ? "Actualizar trabajador" : "Crear trabajador"}
        onClose={() => setFormOpen(false)}
      >
        {formOpen && (
          <WorkerForm
            key={editing?.id ?? "new"}
            worker={editing}
            onSave={handleSave}
            onCancel={() => setFormOpen(false)}
          />
        )}
      </Dialog>

      <ConfirmDialog
        open={toDelete !== null}
        title="¿Eliminar este trabajador?"
        confirmText="Eliminar trabajador"
        loadingText="Eliminando…"
        type="danger"
        ConfirmIcon={Trash2}
        loading={deleting}
        error={deleteError}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      >
        <p>
          El trabajador «{toDelete ? fullName(toDelete) : ""}» se quitará del
          sistema. No podrás deshacer esta acción.
        </p>
      </ConfirmDialog>
    </Page>
  );
}
