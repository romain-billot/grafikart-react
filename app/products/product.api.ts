import { http } from "~/api/http";
import { type Product, type ProductResource, toProduct } from "./product";

type Collection<T> = { data: T[] };

export type FindProductsParams = {
	search?: string;
	stocked?: boolean;
};

/**
 * Récupère les produits. `signal` permet au routeur d'annuler
 * la requête si l'utilisateur navigue ailleurs.
 */
export async function findProducts(
	params: FindProductsParams = {},
	signal?: AbortSignal,
): Promise<Product[]> {
	const query = new URLSearchParams();
	if (params.search) query.set("search", params.search);
	if (params.stocked) query.set("stocked", "1");

	const suffix = query.size > 0 ? `?${query}` : "";
	const response = await http<Collection<ProductResource>>(
		`/products${suffix}`,
		{ signal },
	);

	return response.data.map(toProduct);
}
