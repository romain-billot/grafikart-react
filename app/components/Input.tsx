export function Input (
	{placeholder, value, onChange}
	: {placeholder:string, value:any, onChange:any}
){
	return <div>
		<input
			type="text"
			className={"form-control"}
			value={value}
			placeholder={placeholder}
			onChange={(e)=> onChange(e.target.value)}
		/>
	</div>
}