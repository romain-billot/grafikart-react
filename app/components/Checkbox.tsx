export function Checkbox({
	checked,
	onChange,
	label,
	id,
}: {
	checked: boolean;
	onChange: (checked: boolean) => void;
	label: string;
	id: string;
}) {
	return (
		<div className="form-check">
			<input
				id={id}
				type="checkbox"
				className="form-check-input"
				checked={checked}
				onChange={(e) => onChange(e.target.checked)}
			/>
			<label htmlFor={id} className="form-check-label">
				{label}
			</label>
		</div>
	);
}
