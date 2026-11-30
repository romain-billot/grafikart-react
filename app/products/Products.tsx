import { useMemo, useState } from "react";
import { Input } from "~/components/Input";
import { Checkbox } from "~/components/Checkbox";
import { ProductCategoryRow } from "~/products/ProductCategoryRow";
import { ProductRow } from "~/products/ProductRow";
import { groupByCategory, type Product } from "~/products/product";

/**
 * Composant présentationnel : il ne sait pas d'où viennent les produits
 * (API, props, fixtures de test). Rend le composant testable sans réseau.
 */
export function Products({ products }: { products: Product[] }) {
	const [showStockedOnly, setShowStockedOnly] = useState(false);
	const [search, setSearch] = useState("");

	const visibleProducts = useMemo(
		() =>
			products.filter((product) => {
				if (showStockedOnly && !product.stocked) return false;
				if (search && !product.name.toLowerCase().includes(search.toLowerCase()))
					return false;
				return true;
			}),
		[products, showStockedOnly, search],
	);

	return (
		<div className="container my-3">
			<SearchBar
				showStockedOnly={showStockedOnly}
				onStockedOnlyChange={setShowStockedOnly}
				search={search}
				onSearchChange={setSearch}
			/>
			<ProductTable products={visibleProducts} />
		</div>
	);
}

function SearchBar({
	showStockedOnly,
	onStockedOnlyChange,
	search,
	onSearchChange,
}: {
	showStockedOnly: boolean;
	onStockedOnlyChange: (value: boolean) => void;
	search: string;
	onSearchChange: (value: string) => void;
}) {
	return (
		<div className="mb-3">
			<Input
				value={search}
				onChange={onSearchChange}
				placeholder="Rechercher"
			/>
			<Checkbox
				id="stocked"
				checked={showStockedOnly}
				onChange={onStockedOnlyChange}
				label="En stock"
			/>
		</div>
	);
}

function ProductTable({ products }: { products: Product[] }) {
	if (products.length === 0) {
		return <p className="text-muted">Aucun produit ne correspond.</p>;
	}

	return (
		<table className="table">
			<thead>
				<tr>
					<th>Nom</th>
					<th>Prix</th>
				</tr>
			</thead>
			<tbody>
				{groupByCategory(products).map(([category, categoryProducts]) => (
					<ProductCategoryRow key={category} name={category}>
						{categoryProducts.map((product) => (
							<ProductRow product={product} key={product.id} />
						))}
					</ProductCategoryRow>
				))}
			</tbody>
		</table>
	);
}
