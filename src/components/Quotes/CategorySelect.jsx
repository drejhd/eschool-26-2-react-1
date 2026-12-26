const CATEGORIES = ['wisdom', 'life', 'love', 'humor', 'success', 'courage', 'happiness'];

export default function CategorySelect({ value, onChange }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)}>
      <option value="">любая</option>
      {CATEGORIES.map(c => (
        <option key={c} value={c}>{c}</option>
      ))}
    </select>
  );
}