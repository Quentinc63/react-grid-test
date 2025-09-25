import DataTable from './components/DataTable';
import useTableRows from "./hook/useTableRows";

const suggestions = ["Peur", "Rire", "Pleure"];
const options = ["nul", "moyen", "bien"];

function App() {
  const { rows, handleRowChange } = useTableRows();
  const headers = ["Nom du film", "Recommande", "Note", "Émotions"];

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Gestionnaire de données</h2>
      <DataTable
        rows={rows}
        onRowChange={handleRowChange}
        headers={headers}
        options={options}
        suggestions={suggestions}
      />
    </div>
  );
}

export default App;