import TableHeader from "./TableHeader";
import TableRow from "./TableRow";

const DataTable = ({ rows, onRowChange, headers, options, suggestions }) => (
    <table className="table table-bordered">
        <TableHeader headers={headers} />
        <tbody>
            {rows.map((row, rowIndex) => (
                <TableRow
                    key={rowIndex}
                    row={row}
                    rowIndex={rowIndex}
                    onFieldChange={onRowChange}
                    options={options}
                    suggestions={suggestions}
                />
            ))}
        </tbody>
    </table>
);

export default DataTable