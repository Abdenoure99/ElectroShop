import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { modifierVente, fetchVentes } from "../features/ventesSlice";

export default function ModifierVente() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { list: ventes, loading } = useSelector((state) => state.ventes);

  // Load ventes if empty (refresh problem)
  useEffect(() => {
    if (ventes.length === 0) {
      dispatch(fetchVentes());
    }
  }, [ventes, dispatch]);

  const vente = ventes.find((v) => String(v.id) === String(id));

  const [form, setForm] = useState({
    produit: "",
    quantite: 1,
    prix: 0,
    paiement: "Espèces",
  });

  useEffect(() => {
    if (vente) {
      setForm({
        produit: vente.produit,
        quantite: vente.quantite,
        prix: vente.prix,
        paiement: vente.paiement,
      });
    }
  }, [vente]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await dispatch(
      modifierVente({
        id,
        data: form,
      })
    );

    if (!result.error) navigate("/ventes");
  };

  if (!vente) {
    return (
      <div style={notFoundStyle}>
        <h2>Vente introuvable</h2>
        <p>L’identifiant demandé n’existe pas dans la base.</p>
        <button onClick={() => navigate("/ventes")} style={btnStyle}>Retour</button>
      </div>
    );
  }

  return (
    <div style={cardStyle}>
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>Modifier la Vente</h2>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>

        <label>
          Produit :
          <input
            value={form.produit}
            onChange={(e) => handleChange("produit", e.target.value)}
            required
            style={inputStyle}
          />
        </label>

        <label>
          Quantité :
          <input
            type="number"
            min="1"
            value={form.quantite}
            onChange={(e) => handleChange("quantite", Number(e.target.value))}
            required
            style={inputStyle}
          />
        </label>

        <label>
          Prix unitaire :
          <input
            type="number"
            min="0"
            step="0.01"
            value={form.prix}
            onChange={(e) => handleChange("prix", Number(e.target.value))}
            required
            style={inputStyle}
          />
        </label>

        <label>
          Mode de paiement :
          <select
            value={form.paiement}
            onChange={(e) => handleChange("paiement", e.target.value)}
            style={inputStyle}
          >
            <option value="Espèces">Espèces</option>
            <option value="Carte">Carte</option>
            <option value="Virement">Virement</option>
            <option value="Chèque">Chèque</option>
          </select>
        </label>

        <button
          type="submit"
          disabled={loading}
          style={{
            ...btnStyle,
            background: loading ? "#888" : "#28a745",
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Enregistrement..." : "Enregistrer"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/ventes")}
          style={{
            ...btnStyle,
            background: "#6c757d",
          }}
        >
          Annuler
        </button>
      </form>

      <div style={{ marginTop: 20, fontSize: 16, textAlign: "center" }}>
        <strong>Total :</strong> {(form.quantite * form.prix).toFixed(2)} DH
      </div>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const cardStyle = {
  padding: "40px",
  maxWidth: "500px",
  margin: "0 auto",
  background: "#fff",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  marginTop: "5px",
};

const btnStyle = {
  padding: "12px",
  border: "none",
  borderRadius: "6px",
  color: "#fff",
  fontSize: "16px",
  cursor: "pointer",
  transition: "0.3s",
};

const notFoundStyle = {
  padding: 40,
  textAlign: "center",
};
