import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ajouterVente } from "../features/ventesSlice";
import { useNavigate } from "react-router-dom";

export default function AjouterVente() {
  const [form, setForm] = useState({
    produit: "",
    quantite: 1,
    prix: 0,
    paiement: "Espèces",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const loading = useSelector(state => state.ventes.loading);

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!form.produit.trim() || form.quantite <= 0 || form.prix <= 0 || !form.paiement.trim()) {
      alert("Veuillez remplir tous les champs correctement !");
      return;
    }

    // Envoi des données à l'API
    const result = await dispatch(ajouterVente(form));

    if (!result.error) {
      navigate("/ventes");
    }
  };

  return (
    <div style={{
      padding: "40px",
      maxWidth: "500px",
      margin: "0 auto",
      background: "#fff",
      borderRadius: "10px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
    }}>
      
      <h2 style={{ marginBottom: "20px", textAlign: "center" }}>
        Ajouter une Vente
      </h2>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>

        <label>
          Produit :
          <input
            placeholder="Nom du produit"
            value={form.produit}
            onChange={(e) => handleChange("produit", e.target.value)}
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
            style={inputStyle}
          />
        </label>

        <label>
          Prix unitaire :
          <input
            type="number"
            min="0"
            value={form.prix}
            onChange={(e) => handleChange("prix", Number(e.target.value))}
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
            padding: "12px",
            border: "none",
            borderRadius: "6px",
            background: loading ? "#999" : "#007bff",
            color: "#fff",
            fontSize: "16px",
            cursor: loading ? "not-allowed" : "pointer",
            transition: "0.3s"
          }}
        >
          {loading ? "Enregistrement..." : "Enregistrer"}
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  marginTop: "5px",
};
