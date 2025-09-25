import TextInput from './TextInput';
import CheckboxInput from './CheckboxInput';
import SelectInput from './SelectInput';
import TagsInput from './TagsInput';

const TableRow = ({ row, rowIndex, onFieldChange, options, suggestions }) => {
    const disabled = row.text === "";

    const handleChange = (field, value) => {
        onFieldChange(rowIndex, field, value);
    };

    return (
        <tr>
            <td>
                <TextInput
                    value={row.text}
                    onChange={(value) => handleChange("text", value)}
                    placeholder="Nom du film"
                    disabled={false}
                />
            </td>
            <td>
                <CheckboxInput
                    checked={row.active}
                    onChange={(value) => handleChange("active", value)}
                    disabled={disabled}
                />
            </td>
            <td>
                <SelectInput
                    value={row.option}
                    onChange={(value) => handleChange("option", value)}
                    options={options}  // ✅ Maintenant passé en prop
                    disabled={disabled}
                />
            </td>
            <td>
                <TagsInput
                    value={row.tags}
                    onChange={(value) => handleChange("tags", value)}
                    suggestions={suggestions}  // ✅ Maintenant passé en prop
                    disabled={disabled}
                />
            </td>
        </tr>
    );
};

export default TableRow;