import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import TaskForm from "../components/TaskForm.jsx";
import {
  deleteInterventie,
  fetchCategorii,
  fetchInterventie,
  updateInterventie,
} from "../api.js";
import { ETICHETE_SERVICII } from "../constants.js";
import styles from "./InterventieDetaliuPage.module.css";

export default function InterventieDetaliuPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [categorii, setCategorii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editare, setEditare] = useState(false);

  useEffect(() => {
    let ignore = false;
    Promise.all([fetchInterventie(id), fetchCategorii()])
      .then(([dateItem, dateCategorii]) => {
        if (!ignore) {
          setItem(dateItem);
          setCategorii(dateCategorii);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  async function handleSave(modificari) {
    const actualizat = await updateInterventie(item.id, modificari);
    setItem(actualizat);
    setEditare(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Ștergi fișa "${item.interventie}"?`)) return;
    try {
      await deleteInterventie(item.id);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <p className="info" data-testid="loading">
        📡 Se încarcă fișa intervenției...
      </p>
    );
  }

  if (error && !item) {
    return (
      <section className="panel">
        <p className="error" data-testid="error">
          Intervenția nu a putut fi încărcată: {error}
        </p>
        <Link to="/" className={styles.back}>
          ← Înapoi la lista de intervenții
        </Link>
      </section>
    );
  }

  return (
    <section className={`panel ${styles.detail}`} data-testid="detail">
      <Link to="/" className={styles.back}>
        ← Înapoi la lista de intervenții
      </Link>

      {editare ? (
        <>
          <h2>Editează fișa de intervenție</h2>
          <TaskForm
            categorii={categorii}
            initial={item}
            onSubmit={handleSave}
            submitLabel="Salvează modificările"
            resetDupaSalvare={false}
            arataStatus
          />
          <button
            type="button"
            className={styles.cancel}
            onClick={() => setEditare(false)}
          >
            Renunță
          </button>
        </>
      ) : (
        <>
          <h2 className={item.completed ? styles.done : undefined} data-testid="detail-title">
            {item.interventie}
          </h2>
          <dl className={styles.fields}>
            <dt>Departament</dt>
            <dd>
              <span className={`badge badge-${item.serviceType.toLowerCase()}`}>
                {ETICHETE_SERVICII[item.serviceType] ?? item.serviceType}
              </span>
            </dd>
            <dt>Categorie vehicul</dt>
            <dd>{item.categorie_nume ?? "Fără categorie"}</dd>
            <dt>Status lucrare</dt>
            <dd>{item.completed ? "✅ Finalizată" : "🔧 În lucru pe elevator"}</dd>
            <dt>Creat la</dt>
            <dd>{new Date(item.created_at).toLocaleString("ro-RO")}</dd>
            <dt>Număr fișă (ID)</dt>
            <dd>#{item.id}</dd>
            <dt>Standard calitate</dt>
            <dd>Verificare multipunct BMW ISTA+ & Garaj emax Motorsport</dd>
          </dl>

          {error && (
            <p className="error" data-testid="error">
              {error}
            </p>
          )}

          <div className={styles.actions}>
            <button
              type="button"
              className="btn"
              onClick={() => setEditare(true)}
              data-testid="detail-edit"
            >
              Editează
            </button>
            <button
              type="button"
              className="btn-danger"
              onClick={handleDelete}
              data-testid="detail-delete"
            >
              Șterge
            </button>
          </div>
        </>
      )}
    </section>
  );
}