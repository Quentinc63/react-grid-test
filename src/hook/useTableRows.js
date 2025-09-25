import { useState } from "react";

const useTableRows = () => {
    const [rows, setRows] = useState([
        { text: "", active: false, option: "", tags: [] }
    ]);

    const handleRowChange = (index, field, value) => {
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

    return { rows, handleRowChange };
};

export default useTableRows;