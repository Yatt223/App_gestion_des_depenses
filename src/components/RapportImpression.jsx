import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

function RapportImpression({ depenses, moisFiltre, graphiqueImage }) {
  const moisNoms = [
    "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre",
  ];

  const depensesFiltrees = depenses.filter(
    (dep) => new Date(dep.date).getMonth() === moisFiltre
  );

  const totalMois = depensesFiltrees.reduce(
    (total, dep) => total + dep.montant,
    0
  );

  const depenseMoyenne = depensesFiltrees.length > 0 
    ? totalMois / depensesFiltrees.length 
    : 0;

  const depenseMax = depensesFiltrees.length > 0 
    ? Math.max(...depensesFiltrees.map(d => d.montant)) 
    : 0;

  const generateHTML = () => {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>Rapport de Dépenses - ${moisNoms[moisFiltre]}</title>
        <style>
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          body {
            font-family: 'Segoe UI', Arial, sans-serif;
            padding: 40px;
            color: #2c3e50;
            background: white;
          }
          
          .header {
            text-align: center;
            margin-bottom: 40px;
            border-bottom: 3px solid #3498db;
            padding-bottom: 20px;
          }
          
          .header h1 {
            color: #2c3e50;
            font-size: 2.5em;
            margin-bottom: 10px;
          }
          
          .header h2 {
            color: #3498db;
            font-size: 1.8em;
            font-weight: normal;
          }
          
          .date-impression {
            text-align: right;
            color: #7f8c8d;
            font-size: 0.9em;
            margin-bottom: 30px;
          }
          
          .graphique-section {
            margin: 40px 0;
            text-align: center;
            page-break-inside: avoid;
          }
          
          .graphique-section h3 {
            color: #2c3e50;
            margin-bottom: 20px;
            font-size: 1.5em;
          }
          
          .graphique-section img {
            max-width: 100%;
            height: auto;
            border: 1px solid #ddd;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          }
          
          .tableau-section {
            margin: 40px 0;
            page-break-inside: avoid;
          }
          
          .tableau-section h3 {
            color: #2c3e50;
            margin-bottom: 20px;
            font-size: 1.5em;
          }
          
          table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 30px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          }
          
          thead {
            background: linear-gradient(135deg, #3498db, #5dade2);
            color: white;
          }
          
          th {
            padding: 15px;
            text-align: left;
            font-weight: 600;
            font-size: 1.1em;
          }
          
          td {
            padding: 12px 15px;
            border-bottom: 1px solid #ecf0f1;
          }
          
          tbody tr:nth-child(even) {
            background-color: #f8f9fa;
          }
          
          .montant-col {
            text-align: right;
            font-weight: bold;
            color: #27ae60;
          }
          
          .date-col {
            color: #7f8c8d;
            font-size: 0.95em;
          }
          
          .total-section {
            background: linear-gradient(135deg, #2ecc71, #27ae60);
            color: white;
            padding: 25px;
            border-radius: 10px;
            text-align: center;
            margin-top: 30px;
            box-shadow: 0 4px 15px rgba(46, 204, 113, 0.3);
          }
          
          .total-section h2 {
            font-size: 2em;
            margin: 0;
          }
          
          .footer {
            margin-top: 50px;
            text-align: center;
            color: #95a5a6;
            font-size: 0.9em;
            padding-top: 20px;
            border-top: 1px solid #ecf0f1;
          }
          
          .stats {
            display: flex;
            justify-content: space-around;
            margin: 30px 0;
            flex-wrap: wrap;
          }
          
          .stat-card {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 8px;
            text-align: center;
            min-width: 200px;
            margin: 10px;
            border-left: 4px solid #3498db;
          }
          
          .stat-card h4 {
            color: #7f8c8d;
            font-size: 0.9em;
            margin-bottom: 10px;
            text-transform: uppercase;
            letter-spacing: 1px;
          }
          
          .stat-card p {
            color: #2c3e50;
            font-size: 1.5em;
            font-weight: bold;
          }
          
          .message-vide {
            text-align: center;
            color: #7f8c8d;
            padding: 40px;
            background: #f8f9fa;
            border-radius: 8px;
            margin: 20px 0;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>📊 Rapport de Dépenses</h1>
          <h2>${moisNoms[moisFiltre]} ${new Date().getFullYear()}</h2>
        </div>
        
        <div class="date-impression">
          Généré le ${new Date().toLocaleDateString("fr-FR", {
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
          })}
        </div>
        
        <div class="stats">
          <div class="stat-card">
            <h4>Nombre de dépenses</h4>
            <p>${depensesFiltrees.length}</p>
          </div>
          <div class="stat-card">
            <h4>Dépense moyenne</h4>
            <p>${depenseMoyenne.toFixed(2)} €</p>
          </div>
          <div class="stat-card">
            <h4>Dépense maximale</h4>
            <p>${depenseMax.toFixed(2)} €</p>
          </div>
        </div>
        
        ${graphiqueImage ? `
          <div class="graphique-section">
            <h3>📈 Vue annuelle des dépenses</h3>
            <img src="${graphiqueImage}" alt="Graphique des dépenses annuelles" />
          </div>
        ` : ''}
        
        <div class="tableau-section">
          <h3>📋 Détail des dépenses</h3>
          ${depensesFiltrees.length > 0 ? `
            <table>
              <thead>
                <tr>
                  <th>Nom</th>
                  <th>Date</th>
                  <th style="text-align: right;">Montant</th>
                </tr>
              </thead>
              <tbody>
                ${depensesFiltrees
                  .sort((a, b) => new Date(b.date) - new Date(a.date))
                  .map(dep => `
                    <tr>
                      <td>${dep.nom}</td>
                      <td class="date-col">${new Date(dep.date).toLocaleDateString("fr-FR", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric"
                      })}</td>
                      <td class="montant-col">${dep.montant.toFixed(2)} €</td>
                    </tr>
                  `).join("")}
              </tbody>
            </table>
          ` : '<div class="message-vide"><p>Aucune dépense pour ce mois.</p></div>'}
        </div>
        
        <div class="total-section">
          <h2>Total du mois : ${totalMois.toFixed(2)} €</h2>
        </div>
        
        <div class="footer">
          <p>Gestionnaire de Dépenses - Document généré automatiquement</p>
        </div>
      </body>
      </html>
    `;
  };

  const imprimer = () => {
    const html = generateHTML();
    const newWindow = window.open("", "", "width=900,height=800");
    newWindow.document.write(html);
    newWindow.document.close();
    
    setTimeout(() => {
      newWindow.print();
    }, 500);
  };

  const telechargerPDF = () => {
    try {
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 15;
      let yPosition = 15;

      // ===== EN-TÊTE (plus compact) =====
      doc.setFillColor(52, 152, 219);
      doc.rect(0, 0, pageWidth, 30, 'F');
      
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(20);
      doc.setFont(undefined, 'bold');
      doc.text("Rapport de Dépenses", pageWidth / 2, 12, { align: 'center' });
      
      doc.setFontSize(14);
      doc.setFont(undefined, 'normal');
      doc.text(`${moisNoms[moisFiltre]} ${new Date().getFullYear()}`, pageWidth / 2, 22, { align: 'center' });
      
      yPosition = 35;

      // ===== DATE (inline avec stats) =====
      doc.setTextColor(127, 140, 141);
      doc.setFontSize(8);
      const dateStr = new Date().toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
      doc.text(`Généré le ${dateStr}`, pageWidth - margin, yPosition, { align: 'right' });

      // ===== STATISTIQUES (version compacte en ligne) =====
      doc.setFillColor(248, 249, 250);
      doc.roundedRect(margin, yPosition + 2, pageWidth - (margin * 2), 18, 2, 2, 'F');
      
      doc.setTextColor(44, 62, 80);
      doc.setFontSize(9);
      doc.setFont(undefined, 'normal');
      
      const statY = yPosition + 8;
      doc.text(`Dépenses: ${depensesFiltrees.length}`, margin + 5, statY);
      doc.text(`Moyenne: ${depenseMoyenne.toFixed(2)} €`, pageWidth / 2, statY, { align: 'center' });
      doc.text(`Maximum: ${depenseMax.toFixed(2)} €`, pageWidth - margin - 5, statY, { align: 'right' });
      
      yPosition += 25;

      // ===== GRAPHIQUE (plus petit) =====
      if (graphiqueImage) {
        doc.setTextColor(44, 62, 80);
        doc.setFontSize(11);
        doc.setFont(undefined, 'bold');
        doc.text("📈 Vue annuelle", margin, yPosition);
        yPosition += 5;

        try {
          const imgWidth = pageWidth - (margin * 2);
          const imgHeight = 50; // Réduit de 80 à 50
          doc.addImage(graphiqueImage, 'PNG', margin, yPosition, imgWidth, imgHeight);
          yPosition += imgHeight + 8;
        } catch (error) {
          console.error("Erreur graphique:", error);
        }
      }

      // ===== TITRE TABLEAU =====
      doc.setFontSize(11);
      doc.setFont(undefined, 'bold');
      doc.text("📋 Détail des dépenses", margin, yPosition);
      yPosition += 3;

      // ===== TABLEAU (compact) =====
      if (depensesFiltrees.length > 0) {
        const tableData = depensesFiltrees
          .sort((a, b) => new Date(b.date) - new Date(a.date))
          .map(dep => [
            dep.nom,
            new Date(dep.date).toLocaleDateString("fr-FR", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric"
            }),
            `${dep.montant.toFixed(2)} €`
          ]);

        // Calculer la hauteur disponible
        const availableHeight = pageHeight - yPosition - 30; // 30 pour le total et footer
        const maxRows = Math.floor(availableHeight / 8); // 8 = hauteur moyenne d'une ligne

        autoTable(doc, {
          startY: yPosition,
          head: [['Nom', 'Date', 'Montant']],
          body: tableData.slice(0, maxRows), // Limiter le nombre de lignes
          theme: 'striped',
          headStyles: {
            fillColor: [52, 152, 219],
            textColor: [255, 255, 255],
            fontStyle: 'bold',
            fontSize: 9,
            cellPadding: 3
          },
          bodyStyles: {
            fontSize: 8,
            cellPadding: 2
          },
          alternateRowStyles: {
            fillColor: [248, 249, 250]
          },
          columnStyles: {
            0: { cellWidth: 'auto' },
            1: { cellWidth: 35, halign: 'center' },
            2: { cellWidth: 30, halign: 'right', textColor: [39, 174, 96], fontStyle: 'bold' }
          },
          margin: { left: margin, right: margin },
          tableWidth: 'auto'
        });

        yPosition = doc.lastAutoTable.finalY + 8;

        // Message si trop de lignes
        if (tableData.length > maxRows) {
          doc.setFontSize(7);
          doc.setTextColor(231, 76, 60);
          doc.text(`Note: ${tableData.length - maxRows} dépenses supplémentaires non affichées`, margin, yPosition);
          yPosition += 5;
        }
      } else {
        doc.setTextColor(127, 140, 141);
        doc.setFontSize(9);
        doc.setFont(undefined, 'normal');
        doc.text("Aucune dépense pour ce mois.", pageWidth / 2, yPosition + 10, { align: 'center' });
        yPosition += 20;
      }

      // ===== TOTAL (compact) =====
      doc.setFillColor(46, 204, 113);
      doc.roundedRect(margin, yPosition, pageWidth - (margin * 2), 18, 3, 3, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(14);
      doc.setFont(undefined, 'bold');
      doc.text(`Total : ${totalMois.toFixed(2)} €`, pageWidth / 2, yPosition + 12, { align: 'center' });

      // ===== FOOTER =====
      const footerY = pageHeight - 10;
      doc.setTextColor(149, 165, 166);
      doc.setFontSize(7);
      doc.setFont(undefined, 'normal');
      doc.text("Gestionnaire de Dépenses - Document généré automatiquement", pageWidth / 2, footerY, { align: 'center' });

      // ===== SAUVEGARDE =====
      doc.save(`rapport-depenses-${moisNoms[moisFiltre]}-${new Date().getFullYear()}.pdf`);
      console.log("✅ PDF généré sur 1 page!");

    } catch (error) {
      console.error("❌ ERREUR:", error);
      alert(`Erreur: ${error.message}`);
    }
  };

  return { imprimer, telechargerPDF };
}

export default RapportImpression;