import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function GraphiqueMois({ depenses }) {
  const moisNoms = [
    "Janvier",
    "Février",
    "Mars",
    "Avril",
    "Mai",
    "Juin",
    "Juillet",
    "Août",
    "Septembre",
    "Octobre",
    "Novembre",
    "Décembre",
  ];
  
  const dataMois = Array(12).fill(0);

  // ✅ Correction : Convertir la string date en Date
  depenses.forEach((dep) => {
    const mois = new Date(dep.date).getMonth();
    dataMois[mois] += dep.montant;
  });

  const data = {
    labels: moisNoms,
    datasets: [
      {
        label: "Dépenses par mois (€)",
        data: dataMois,
        backgroundColor: "rgba(75, 192, 192, 0.6)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `${context.parsed.y.toFixed(2)} €`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return value + ' €';
          }
        }
      }
    }
  };

  return (
    <div style={{ height: '400px', marginTop: '20px' }}>
      <Bar data={data} options={options} />
    </div>
  );
}

export default GraphiqueMois;