
import { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
  X,
} from "lucide-react";

import api from "../../services/api";

const configurations = {
  products: {
    title: "Products",
    description: "Kelola produk yang ditampilkan pada website.",
    fields: [
      { name: "title", label: "Product Name", required: true },
      { name: "description", label: "Description", type: "textarea" },
      { name: "image_url", label: "Image URL" },
      { name: "sort_order", label: "Sort Order", type: "number" },
      { name: "is_active", label: "Status", type: "status" },
    ],
    columns: ["id", "title", "is_active"],
  },

  services: {
    title: "Services",
    description: "Kelola layanan Mahesa Multico.",
    fields: [
      { name: "title", label: "Service Name", required: true },
      { name: "description", label: "Description", type: "textarea" },
      { name: "icon", label: "Icon Name" },
      { name: "sort_order", label: "Sort Order", type: "number" },
      { name: "is_active", label: "Status", type: "status" },
    ],
    columns: ["id", "title", "is_active"],
  },

  partnerships: {
    title: "Partnerships",
    description: "Kelola informasi program kemitraan.",
    fields: [
      { name: "audience", label: "Audience", required: true },
      { name: "title", label: "Title", required: true },
      { name: "description", label: "Description", type: "textarea" },
      {
        name: "features",
        label: "Features (JSON atau teks)",
        type: "textarea",
      },
      { name: "cta_label", label: "CTA Label" },
      { name: "cta_target", label: "CTA Target" },
      { name: "sort_order", label: "Sort Order", type: "number" },
      { name: "is_active", label: "Status", type: "status" },
    ],
    columns: ["id", "title", "audience", "is_active"],
  },
};

export default function ContentManager({ resource }) {
  const config = configurations[resource];

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Membedakan formulir tambah dan edit
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});

  const loadData = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get(`/admin/cms/${resource}`);
      const data = response.data.data;

      setRows(
        Array.isArray(data)
          ? data
          : Array.isArray(data?.items)
            ? data.items
            : []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Gagal mengambil data konten."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (config) {
      loadData();
    } else {
      setLoading(false);
    }
  }, [resource]);

  // Membuka formulir tambah atau edit
  const openForm = (item = null) => {
    setError("");
    setEditing(item);

    if (item) {
      setForm({ ...item });
    } else {
      const initial = {};

      config.fields.forEach((field) => {
        initial[field.name] =
          field.type === "status"
            ? 1
            : field.type === "number"
              ? 0
              : "";
      });

      setForm(initial);
    }

    setFormOpen(true);
  };

  // Menutup formulir
  const closeForm = () => {
    setFormOpen(false);
    setEditing(null);
    setForm({});
  };

  // Menyimpan data baru atau perubahan
  const saveData = async (e) => {
    e.preventDefault();

    setError("");
    setSaving(true);

    try {
      if (editing) {
        await api.put(
          `/admin/cms/${resource}/${editing.id}`,
          form
        );
      } else {
        await api.post(
          `/admin/cms/${resource}`,
          form
        );
      }

      closeForm();
      await loadData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Gagal menyimpan konten."
      );
    } finally {
      setSaving(false);
    }
  };

  // Menghapus data
  const deleteData = async (item) => {
    const confirmed = window.confirm(
      `Yakin ingin menghapus "${item.title || item.id}"?`
    );

    if (!confirmed) return;

    setError("");

    try {
      await api.delete(
        `/admin/cms/${resource}/${item.id}`
      );

      await loadData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Gagal menghapus konten."
      );
    }
  };

  // Menampilkan nilai tabel
  const renderValue = (item, key) => {
    if (key === "is_active") {
      return (
        <span
          className={
            Number(item[key]) === 1
              ? "status-active"
              : "status-inactive"
          }
        >
          {Number(item[key]) === 1 ? "Active" : "Inactive"}
        </span>
      );
    }

    return item[key] ?? "—";
  };

  if (!config) {
    return <p>Modul tidak ditemukan.</p>;
  }

  return (
    <div className="admin-page">

      {/* HEADER HALAMAN */}
      <div className="page-heading-row">
        <div>
          <span className="eyebrow">
            CONTENT MANAGEMENT
          </span>

          <h1>{config.title}.</h1>

          <p>{config.description}</p>
        </div>

        <div className="heading-actions">
          <button
            className="admin-outline-button"
            onClick={loadData}
            disabled={loading}
          >
            <RefreshCw size={15} />
            Refresh
          </button>

          <button
            className="admin-primary-button"
            onClick={() => openForm()}
          >
            <Plus size={17} />
            Add New
          </button>
        </div>
      </div>

      {/* PESAN ERROR */}
      {error && (
        <div className="admin-error">
          {error}
        </div>
      )}

      {/* FORM TAMBAH DAN EDIT */}
      {formOpen && (
        <section className="content-form-panel">

          <div className="form-panel-heading">
            <div>
              <span className="eyebrow">
                CONTENT EDITOR
              </span>

              <h2>
                {editing ? "Edit Content" : "Create Content"}
              </h2>
            </div>

            <button
              className="icon-button"
              onClick={closeForm}
              type="button"
              aria-label="Tutup formulir"
            >
              <X size={19} />
            </button>
          </div>

          <form
            onSubmit={saveData}
            className="content-form"
          >
            {config.fields.map((field) => (
              <div
                className="form-field"
                key={field.name}
              >
                <label>
                  {field.label}
                  {field.required ? " *" : ""}
                </label>

                {field.type === "textarea" ? (
                  <textarea
                    rows="4"
                    required={field.required}
                    value={form[field.name] ?? ""}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        [field.name]: e.target.value,
                      })
                    }
                  />

                ) : field.type === "status" ? (
                  <select
                    value={form[field.name] ?? 1}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        [field.name]: Number(e.target.value),
                      })
                    }
                  >
                    <option value={1}>Active</option>
                    <option value={0}>Inactive</option>
                  </select>

                ) : (
                  <input
                    type={
                      field.type === "number"
                        ? "number"
                        : "text"
                    }
                    required={field.required}
                    value={form[field.name] ?? ""}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        [field.name]:
                          field.type === "number"
                            ? Number(e.target.value)
                            : e.target.value,
                      })
                    }
                  />
                )}
              </div>
            ))}

            <div className="form-actions">
              <button
                type="button"
                className="admin-outline-button"
                onClick={closeForm}
              >
                Cancel
              </button>

              <button
                className="admin-primary-button"
                type="submit"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Content"}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* TABEL DATA */}
      <section className="content-table-panel">

        <div className="table-panel-heading">
          <h2>Content List</h2>

          <span>
            {rows.length} records
          </span>
        </div>

        <div className="table-scroll">
          <table className="admin-table">

            <thead>
              <tr>
                {config.columns.map((column) => (
                  <th key={column}>
                    {column.replaceAll("_", " ")}
                  </th>
                ))}

                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={config.columns.length + 1}>
                    Loading content...
                  </td>
                </tr>

              ) : rows.length === 0 ? (
                <tr>
                  <td colSpan={config.columns.length + 1}>
                    Belum ada data. Klik Add New untuk menambahkan.
                  </td>
                </tr>

              ) : (
                rows.map((item) => (
                  <tr key={item.id}>
                    {config.columns.map((column) => (
                      <td key={column}>
                        {renderValue(item, column)}
                      </td>
                    ))}

                    <td>
                      <div className="table-actions">
                        <button
                          className="table-edit-button"
                          onClick={() => openForm(item)}
                          title="Edit"
                          type="button"
                        >
                          <Pencil size={15} />
                        </button>

                        <button
                          className="table-delete-button"
                          onClick={() => deleteData(item)}
                          title="Hapus"
                          type="button"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>

          </table>
        </div>
      </section>
    </div>
  );
}
