import React from "react";
import PaidIcon from "@mui/icons-material/Paid";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import DeleteIcon from "@mui/icons-material/Delete";

function DepenseItem({ depense, onDelete }) {
  const dateLocale = new Date(depense.date).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
  });

  return (
    <div className="depense-item">
      {/* ✅ Zone d'information */}
      <div className="info">
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <PaidIcon style={{ color: "#1565c0", fontSize: "1.2rem" }} />
          <strong>{depense.nom}</strong>
        </div>
        <small
          style={{
            color: "#666",
            display: "flex",
            alignItems: "center",
            gap: "4px",
            marginTop: "4px",
          }}
        >
          <CalendarTodayIcon style={{ fontSize: "0.9rem" }} /> {dateLocale}
        </small>
      </div>

      {/* ✅ Zone d'actions (montant + suppression) */}
      <div
        className="actions"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          gap: "12px",
        }}
      >
        <span className="montant">{depense.montant.toFixed(2)} €</span>
        <DeleteIcon
          titleAccess="Supprimer la dépense"
          onClick={() => onDelete(depense.id)}
          style={{
            cursor: "pointer",
            color: "#d32f2f",
            transition: "0.2s",
          }}
          onMouseOver={(e) => (e.currentTarget.style.color = "#b71c1c")}
          onMouseOut={(e) => (e.currentTarget.style.color = "#d32f2f")}
        />
      </div>
    </div>
  );
}

export default DepenseItem;
