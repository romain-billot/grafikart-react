import {useState} from "react";
import {Input} from "~/components/Input"
import {Checkbox} from "~/components/Checkbox"
import {ProductCategoryRow} from "~/products/ProductCategoryRow";
import {ProductRow} from "~/products/ProductRow";

const PRODUCTS = [
	{category: "Fruits", price: "$1", stocked: true, name: "Apple"},
	{category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit"},
	{category: "Fruits", price: "$2", stocked: false, name: "Passionfruit"},
	{category: "Vegetables", price: "$2", stocked: true, name: "Spinash"},
	{category: "Vegetables", price: "$4", stocked: false, name: "Pumpkin"},
	{category: "Vegetables", price: "$1", stocked: true, name: "Peas"},
]

export function Products(){
	const [showStockedOnly, setShowStockedOnly] = useState(false)
	const [search, setSearch] = useState('')

	const visibleProducts = PRODUCTS.filter(p => {
		if (showStockedOnly && !p.stocked) return false
		if (search && !p.name.toUpperCase().includes(search.toUpperCase())) return false
		return true
	})

	return <div className="container my-3">
		<SearchBar
			showStockedOnly={showStockedOnly}
			onStockedOnlyChange={setShowStockedOnly}
			search={search}
			onSearchChange={setSearch}
		/>
		<ProductTable products={visibleProducts}/>
	</div>
}

function SearchBar(
	{
		showStockedOnly,
		onStockedOnlyChange,
		search,
		onSearchChange
	}: {
		showStockedOnly: boolean,
		onStockedOnlyChange: any,
		search: string,
		onSearchChange: any
	}
) {
	return <div className="mb-3">
		<Input
			value={search}
			onChange={onSearchChange}
			placeholder="Rechercher"
		/>
		<Checkbox
			id="stocked" checked={showStockedOnly}
			onChange={onStockedOnlyChange}
			label="En stock"
		/>
	</div>
}

function ProductTable({products}: { products: any[] }) {
	const rows = []
	let lastCategory = null

	for (let product of products) {
		if (product.category !== lastCategory) {
			rows.push(
				<ProductCategoryRow key={product.category} name={product.category}/>
			)
		}
		lastCategory = product.category
		rows.push(<ProductRow product={product} key={product.name}/>)
	}


	return <table className="table">
		<thead>
		<tr>
			<th>Nom</th>
			<th>Prix</th>
		</tr>
		</thead>

		<tbody>
		{rows}
		</tbody>
	</table>
}