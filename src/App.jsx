import { useState } from "react";
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

const suggestions = ["Peur", "Rire", "Pleure"];
const options = ["nul", "moyen", "bien"];

function App() {
  const [rows, setRows] = useState([
    { text: "", active: false, option: "", tags: [] }
  ]);

  const handleChange = (index, field, value) => {
    const newRows = [...rows];
    newRows[index][field] = value;
    const lastRow = newRows[newRows.length - 1];
    if (
      lastRow.text !== "" ||
      lastRow.active !== false ||
      lastRow.option !== "" ||
      lastRow.tags.length > 0
    ) {
      newRows.push({ text: "", active: false, option: "", tags: [] });
    }

    setRows(newRows);
  };

  return (
    <div className="container mt-4">
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Nom du film</th>
            <th>Recommande</th>
            <th>Note</th>
            <th>Émotions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => {
            const disabled = row.text === ""; 

            return (
              <tr key={rowIndex}>
                <td>
                  <input
                    type="text"
                    className="form-control"
                    value={row.text}
                    onChange={(e) => handleChange(rowIndex, "text", e.target.value)}
                  />
                </td>
                <td className="text-center">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    checked={row.active}
                    onChange={(e) => handleChange(rowIndex, "active", e.target.checked)}
                    disabled={disabled} 
                  />
                </td>
                <td>
                  <select
                    className="form-select"
                    value={row.option}
                    onChange={(e) => handleChange(rowIndex, "option", e.target.value)}
                    disabled={disabled} 
                  >
                    <option value="">-- Choisir --</option>
                    {options.map((opt, i) => (
                      <option key={i} value={opt}>{opt}</option>
                    ))}
                  </select>
                </td>
                <td>
                  <Autocomplete
                    multiple
                    freeSolo
                    limitTags={2}
                    options={suggestions}
                    value={row.tags}
                    onChange={(e, newValue) => handleChange(rowIndex, "tags", newValue)}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Tags"
                        placeholder="Ajouter"
                        size="small"
                      />
                    )}
                    sx={{ width: 300 }}
                    disabled={disabled} 
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default App;
