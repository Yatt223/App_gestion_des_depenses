import React, { useState, useEffect, useRef } from "react";
import DepensesForm from "./components/DepensesForm";
import DepensesListe from "./components/DepensesListe";
import TotalMois from "./components/TotalMois";
import GraphiqueMois from "./components/GraphiqueMois";
import RapportImpression from "./components/RapportImpression";
import "./index.css";

function App() {
  const [depenses, setDepenses] = useState(() => {
    const saved = localStorage.getItem("depense");
    return saved ? JSON.parse(saved) : [];
  });

  const [moisFiltre, setMoisFiltre] = useState(new Date().getMonth());
  const [updateKey, setUpdateKey] = useState(0); // ✅ Forcer le re-render
  const graphiqueRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("depense", JSON.stringify(depenses));
  }, [depenses]);

  // ✅ Force le re-render quand le mois change
  useEffect(() => {
    console.log("Mois filtré a changé:", moisFiltre);
    setUpdateKey(prev => prev + 1);
  }, [moisFiltre]);

  function ajouterDepense(nom, montant) {
    const nouvelleDepense = {
      id: Date.now(),
      nom,
      montant: parseFloat(montant),
      date: new Date().toISOString(),
    };
    setDepenses((prev) => [...prev, nouvelleDepense]);
    setMoisFiltre(new Date().getMonth());
  }

  function supprimerDepense(id) {
    setDepenses((prev) => prev.filter((dep) => dep.id !== id));
  }

  function handleChangeMois(nouveauMois) {
    console.log("handleChangeMois appelé avec:", nouveauMois);
    setMoisFiltre(nouveauMois);
  }

  function imprimerMois() {
    let graphiqueImage = "";
    if (graphiqueRef.current) {
      try {
        const canvas = graphiqueRef.current.querySelector("canvas");
        if (canvas) {
          graphiqueImage = canvas.toDataURL("image/png");
        }
      } catch (error) {
        console.error("Erreur lors de la capture du graphique:", error);
      }
    }

    const rapport = RapportImpression({
      depenses,
      moisFiltre,
      graphiqueImage
    });
    
    rapport.imprimer();
  }

  async function telechargerPDF() {
    let graphiqueImage = "";
    if (graphiqueRef.current) {
      try {
        const canvas = graphiqueRef.current.querySelector("canvas");
        if (canvas) {
          graphiqueImage = canvas.toDataURL("image/png");
        }
      } catch (error) {
        console.error("Erreur lors de la capture du graphique:", error);
      }
    }

    const rapport = RapportImpression({
      depenses,
      moisFiltre,
      graphiqueImage
    });
    
    await rapport.telechargerPDF();
  }

  const depensesFiltrees = depenses.filter(
    (dep) => new Date(dep.date).getMonth() === moisFiltre
  );

  const totalMois = depensesFiltrees.reduce(
    (total, dep) => total + dep.montant,
    0
  );

  
  return (
    <div className="app-container" key={updateKey}>
      <h1>Gestionnaire de Dépenses</h1>

      <DepensesForm onAddDepense={ajouterDepense} />
      
      <TotalMois
        total={totalMois}
        mois={moisFiltre}
        onChangeMois={handleChangeMois}
      />
      
      <div className="actions-buttons">
        <button onClick={imprimerMois} className="btn-imprimer">
          🖨️ Imprimer ce mois
        </button>
        <button onClick={telechargerPDF} className="btn-pdf">
          📥 Télécharger PDF
        </button>
      </div>

      {depensesFiltrees.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '20px',
          background: '#f8f9fa',
          borderRadius: '8px',
          margin: '20px 0',
          color: '#7f8c8d'
        }}>
          <p>📭 Aucune dépense pour ce mois.</p>
          <p style={{ fontSize: '0.9em', marginTop: '10px' }}>
            Ajoutez une dépense ou changez de mois pour voir vos données.
          </p>
        </div>
      )}

      <DepensesListe depenses={depensesFiltrees} onDelete={supprimerDepense} />

      <div className="graphique-section" ref={graphiqueRef}>
        <h2>📊 Vue annuelle</h2>
        <GraphiqueMois depenses={depenses} />
      </div>
    </div>
  );
}

export default App;