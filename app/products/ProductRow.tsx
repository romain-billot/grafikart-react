import { formatPrice, type Product } from "~/products/product";

export function ProductRow({ product }: { product: Product }) {
	return (
		<tr>
			<td className={product.stocked ? undefined : "text-danger"}>
				{product.name}
			</td>
			<td>{formatPrice(product.price)}</td>
		</tr>
	);
}
