import React from 'react';

function TotalMois({ total, mois, onChangeMois }) {
    const moisNoms = [
        "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
        "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
    ];

    function moisPrecedent() {
        const nouveauMois = (mois - 1 + 12) % 12;
        console.log("Changement vers mois précédent:", nouveauMois, moisNoms[nouveauMois]);
        onChangeMois(nouveauMois);
    }

    function moisSuivant() {
        const nouveauMois = (mois + 1) % 12;
        console.log("Changement vers mois suivant:", nouveauMois, moisNoms[nouveauMois]);
        onChangeMois(nouveauMois);
    }

    console.log("TotalMois rendu avec mois:", mois, moisNoms[mois], "Total:", total);

    return (
        <div className="total-container">
            <button onClick={moisPrecedent} className="nav-button">
                ← Précédent
            </button>
            <h2>
                <span style={{ color: '#fff' }}>{moisNoms[mois]}</span>
                {': '}
                <span style={{ color: '#fff' }}>{total.toFixed(2)} €</span>
            </h2>
            <button onClick={moisSuivant} className="nav-button">
                Suivant →
            </button>                   
        </div>
    );
}

export default TotalMois;