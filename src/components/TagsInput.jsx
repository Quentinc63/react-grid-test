import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';


const TagsInput = ({ value, onChange, suggestions, label = "Tags", placeholder = "Ajouter", disabled = false }) => (
    <Autocomplete
        multiple
        freeSolo
        limitTags={2}
        options={suggestions}
        value={value}
        onChange={(e, newValue) => onChange(newValue)}
        renderInput={(params) => (
            <TextField
                {...params}
                label={label}
                placeholder={placeholder}
                size="small"
            />
        )}
        sx={{ width: 300 }}
        disabled={disabled}
    />
);

export default TagsInput;