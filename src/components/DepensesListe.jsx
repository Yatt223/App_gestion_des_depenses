import { AnimatePresence, motion } from "framer-motion";
import DepenseItem from "./DepenseItem";

function DepensesListe({ depenses, onDelete }) {
  return (
    <div className="depenses-liste" style={{ marginTop: "1rem" }}>
      <AnimatePresence mode="popLayout">
        {depenses.length === 0 ? (
          <motion.p
            key="vide"
            className="vide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            Aucune dépense pour ce mois.
          </motion.p>
        ) : (
          depenses.map((dep) => (
            <motion.div
              key={dep.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <DepenseItem depense={dep} onDelete={onDelete} />
            </motion.div>
          ))
        )}
      </AnimatePresence>
    </div>
  );
}

export default DepensesListe;
