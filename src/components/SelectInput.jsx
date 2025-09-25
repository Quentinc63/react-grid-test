const SelectInput = ({ value, onChange, options, placeholder = "Choisir", disabled = false }) => (
    <select
        className="form-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
    >
        <option value="">{placeholder}</option>
        {options.map((opt, i) => (
            <option key={i} value={opt}>{opt}</option>
        ))}
    </select>
);

export default SelectInput;