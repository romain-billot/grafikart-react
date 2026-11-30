/** Modèle utilisé par l'UI (camelCase, prix numérique). */
export type Product = {
	id: number;
	name: string;
	category: string;
	price: number;
	stocked: boolean;
};

/** Forme brute renvoyée par l'API Laravel (snake_case). */
export type ProductResource = {
	id: number;
	name: string;
	category: string;
	price: number | string;
	in_stock: boolean;
};

/**
 * Frontière entre l'API et le domaine : si l'API change de contrat,
 * seul ce mapper bouge, pas les composants.
 */
export function toProduct(resource: ProductResource): Product {
	return {
		id: resource.id,
		name: resource.name,
		category: resource.category,
		price: Number(resource.price),
		stocked: resource.in_stock,
	};
}

const priceFormatter = new Intl.NumberFormat("fr-FR", {
	style: "currency",
	currency: "EUR",
});

export function formatPrice(price: number): string {
	return priceFormatter.format(price);
}

/** Regroupe par catégorie sans dépendre de l'ordre renvoyé par l'API. */
export function groupByCategory(
	products: Product[],
): Array<[category: string, products: Product[]]> {
	const groups = new Map<string, Product[]>();

	for (const product of products) {
		const group = groups.get(product.category);
		if (group) {
			group.push(product);
		} else {
			groups.set(product.category, [product]);
		}
	}

	return [...groups];
}
