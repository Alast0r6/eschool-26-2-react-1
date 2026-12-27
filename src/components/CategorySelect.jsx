const CATEGORIES = [
    { value: '', label: 'Любая' },
    { value: 'wisdom', label: 'Мудрость (wisdom)' },
    { value: 'life', label: 'Жизнь (life)' },
    { value: 'love', label: 'Любовь (love)' },
    { value: 'humor', label: 'Юмор (humor)' },
    { value: 'success', label: 'Успех (success)' },
    { value: 'courage', label: 'Смелость (courage)' },
    { value: 'happiness', label: 'Счастье (happiness)' },
];

function CategorySelect({ value, onChange }) {
    return (
        <label className="category-select">
            <span>Категория:</span>
            <select value={value} onChange={(e) => onChange(e.target.value)}>
                {CATEGORIES.map((item) => (
                    <option key={item.value} value={item.value}>
                        {item.label}
                    </option>
                ))}
            </select>
        </label>
    );
}

export default CategorySelect