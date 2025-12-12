import { useSelector, useDispatch } from "react-redux";
import { supprimerVente, fetchVentes } from "../features/ventesSlice";
import { Link } from "react-router-dom";
import { useEffect } from "react";

export default function VentesList() {
  const dispatch = useDispatch();
  const { list: ventes, loading } = useSelector((state) => state.ventes);

  useEffect(() => {
    if (ventes.length === 0) {
      dispatch(fetchVentes());
    }
  }, [dispatch, ventes]);

  const handleDelete = (id) => {
    if (confirm("Voulez-vous vraiment supprimer cette vente ?")) {
      dispatch(supprimerVente(id));
    }
  };

  // --- 🎨 Improved Design Styles ---

  const PRIMARY_COLOR = "#3498db"; // Modern Blue
  const ACCENT_COLOR = "#2ecc71"; // Fresh Green for CTA
  const DELETE_COLOR = "#e74c3c"; // Standard Red

  const containerStyle = {
    padding: "40px",
    backgroundColor: "#f5f7f9", // Light grey background for the page
    minHeight: "100vh",
  };

  const headerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px", // More space below the header
  };

  const titleStyle = {
    fontSize: "1.8em",
    fontWeight: "600",
    color: "#333",
  };

  const addBtnStyle = {
    padding: "10px 18px",
    backgroundColor: ACCENT_COLOR,
    color: "white",
    border: "none",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "1em",
    boxShadow: "0 2px 5px rgba(46, 204, 113, 0.4)", // Subtle shadow
    transition: "background-color 0.2s",
  };

  const tableWrapperStyle = {
    backgroundColor: "white",
    borderRadius: "8px", // Rounded corners for the table wrapper
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)", // Professional shadow
    overflow: "hidden", // Ensures borders/shadows apply correctly
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse", // Clean table lines
  };

  const tableHeaderStyle = {
    backgroundColor: "#ecf0f1", // Light grey header background
    color: "#7f8c8d", // Darker text color for header
    fontWeight: "700",
    textAlign: "left", // Default alignment
    padding: "15px 12px",
    borderBottom: "2px solid #bdc3c7",
  };

  // Styles for the data columns (right-align numbers)
  const numericCellStyle = {
    textAlign: "right",
  };
  const defaultCellStyle = {
    textAlign: "left",
    padding: "12px",
    borderBottom: "1px solid #ecf0f1", // Very light row separator
  };
  const rowStyle = {
    // Zebra striping would be done via CSS classes, but here's the base row
    transition: "background-color 0.1s",
  };

  const actionLinkStyle = {
    display: "inline-block",
    padding: "6px 10px",
    marginRight: "8px",
    borderRadius: "4px",
    textDecoration: "none",
    fontWeight: "500",
    fontSize: "0.9em",
    border: "1px solid", // Outline style
  };

  const editBtnStyle = {
    ...actionLinkStyle,
    color: PRIMARY_COLOR,
    borderColor: PRIMARY_COLOR,
    backgroundColor: "white",
  };

  const deleteBtnStyle = {
    ...actionLinkStyle,
    color: DELETE_COLOR,
    borderColor: DELETE_COLOR,
    backgroundColor: "white",
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h2 style={titleStyle}>Liste des Ventes</h2>
        <Link to="/ventes/ajouter" style={addBtnStyle}>
          ➕ Ajouter une Vente
        </Link>
      </div>

      {loading && <p style={{ marginTop: 20, color: "#95a5a6" }}>Chargement...</p>}

      {!loading && ventes.length === 0 && (
        <p style={{ marginTop: 20, color: "#95a5a6" }}>Aucune vente enregistrée.</p>
      )}

      {ventes.length > 0 && (
        <div style={tableWrapperStyle}>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={{ ...tableHeaderStyle, width: "30%" }}>Produit</th>
                <th style={{ ...tableHeaderStyle, ...numericCellStyle }}>Quantité</th>
                <th style={{ ...tableHeaderStyle, ...numericCellStyle }}>Prix (DH)</th>
                <th style={{ ...tableHeaderStyle, ...numericCellStyle }}>Total (DH)</th>
                <th style={tableHeaderStyle}>Mode Paiement</th>
                <th style={{ ...tableHeaderStyle, width: "20%", textAlign: "center" }}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {ventes.map((v, index) => {
                // Apply a slight background change for alternate rows (Zebra Striping effect)
                const rowBackgroundColor = index % 2 === 0 ? "white" : "#fbfcfc";
                return (
                  <tr key={v.id} style={{ ...rowStyle, backgroundColor: rowBackgroundColor }}>
                    <td style={defaultCellStyle}>{v.produit}</td>
                    <td style={{ ...defaultCellStyle, ...numericCellStyle }}>{v.quantite}</td>
                    <td style={{ ...defaultCellStyle, ...numericCellStyle }}>
                      {v.prix}
                    </td>
                    <td
                      style={{
                        ...defaultCellStyle,
                        ...numericCellStyle,
                        fontWeight: "700", // Highlight total
                        color: PRIMARY_COLOR,
                      }}
                    >
                      {(v.prix * v.quantite).toFixed(2)}
                    </td>
                    <td style={defaultCellStyle}>{v.paiement}</td>

                    <td style={{ ...defaultCellStyle, textAlign: "center" }}>
                      <Link to={`/ventes/modifier/${v.id}`} style={editBtnStyle}>
                        ✏ Modifier
                      </Link>

                      <button
                        onClick={() => handleDelete(v.id)}
                        style={deleteBtnStyle}
                      >
                        🗑 Supprimer
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}