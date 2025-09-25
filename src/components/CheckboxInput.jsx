const CheckboxInput = ({ checked, onChange, disabled = false }) => (
    <div className="text-center">
        <input
            type="checkbox"
            className="form-check-input"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            disabled={disabled}
        />
    </div>
);

export default CheckboxInput;