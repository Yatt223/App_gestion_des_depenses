import React from "react";
import AddCircleIcon from "@mui/icons-material/AddCircle";

function DepensesForm({ onAddDepense }) {
  const [nom, setNom] = React.useState("");
  const [montant, setMontant] = React.useState(0);

  function handleSubmit(e) {
    e.preventDefault();
    // validation simple
    const montantNum = parseFloat(montant);

    if(!nom.trim()){
        alert("Le nom de la dépense est requis.");
        return;
    }

    if(isNaN(montantNum) || montantNum <= 0){
        alert("Le montant doit être un nombre positif.");
        return;
    }

    

    onAddDepense(nom.trim(), montantNum);
    setNom("");
    setMontant("");
  }

  return (
    <form className="depense-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nom de la dépense"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Montant de la dépense"
        value={montant}
        onChange={(e) => setMontant(parseFloat(e.target.value))}
        required
      />
      <button type="submit">
       <AddCircleIcon/> Ajouter
      </button>
    </form>
  );
}

export default DepensesForm;
