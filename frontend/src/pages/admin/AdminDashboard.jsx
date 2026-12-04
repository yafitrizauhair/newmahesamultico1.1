
import { useEffect, useState } from "react";
import {
  Package,
  BriefcaseBusiness,
  Mail,
  Handshake,
  RefreshCw,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import api from "../../services/api";

const cards = [
  { key: "products", label: "Total Products", icon: Package, path: "/admin/products" },
  { key: "services", label: "Total Services", icon: BriefcaseBusiness, path: "/admin/services" },
  { key: "inquiries", label: "Total Inquiries", icon: Mail, path: "/admin/inquiries" },
  { key: "partnerships", label: "Partnerships", icon: Handshake, path: "/admin/partnerships" },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/admin/dashboard");
      setStats(response.data.data || {});
    } catch (err) {
      setError(
        err.response?.data?.message || "Gagal mengambil statistik dashboard."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const getValue = (key) => {
    const value = stats[key];
    if (typeof value === "number" || typeof value === "string") {
      return value;
    }
    if (value && typeof value === "object") {
      return value.total ?? value.count ?? 0;
    }
    return 0;
  };

  return (
    <div className="admin-page">
      <div className="page-heading-row">
        <div>
          <span className="eyebrow">OVERVIEW</span>
          <h1>Dashboard.</h1>
          <p>Ringkasan aktivitas dan konten Mahesa Multico.</p>
        </div>

        <button
          className="admin-outline-button"
          onClick={loadDashboard}
          disabled={loading}
        >
          <RefreshCw size={15} />
          Refresh
        </button>
      </div>

      {error && <div className="admin-error">{error}</div>}

      <div className="stats-grid">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <Link to={card.path} className="stat-card" key={card.key}>
              <div className="stat-card-top">
                <div className="stat-icon"><Icon size={20} /></div>
                <ArrowUpRight size={17} />
              </div>

              <div className="stat-number">
                {loading ? "—" : getValue(card.key)}
              </div>

              <div className="stat-label">{card.label}</div>
            </Link>
          );
        })}
      </div>

      <section className="dashboard-welcome">
        <span className="eyebrow">CONTENT MANAGEMENT</span>
        <h2>Manage your digital presence.</h2>
        <p>
          Kelola produk, layanan, dan partnership melalui
          satu pusat pengelolaan konten.
        </p>
        <Link to="/admin/products" className="admin-primary-link">
          Manage Content <ArrowUpRight size={16} />
        </Link>
      </section>

      <div className="dashboard-info-grid">
        <section className="dashboard-info-card">
          <span className="eyebrow">SYSTEM</span>
          <h3>Content Management System</h3>
          <p>Panel administrasi Mahesa Multico.</p>
          <span className="system-status">
            <i /> API Connected
          </span>
        </section>

        <section className="dashboard-info-card">
          <span className="eyebrow">QUICK ACCESS</span>
          <h3>Content Management</h3>
          <div className="quick-links">
            <Link to="/admin/products">Products <ArrowUpRight size={14} /></Link>
            <Link to="/admin/services">Services <ArrowUpRight size={14} /></Link>
            <Link to="/admin/partnerships">Partnerships <ArrowUpRight size={14} /></Link>
          </div>
        </section>
      </div>
    </div>
  );
}
