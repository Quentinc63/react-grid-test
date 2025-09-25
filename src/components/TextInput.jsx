const TextInput = ({ value, onChange, placeholder, disabled = false }) => (
    <input
        type="text"
        className="form-control"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
    />
);

export default TextInput;