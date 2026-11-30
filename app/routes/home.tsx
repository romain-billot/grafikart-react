import type { Route } from "./+types/home";
import { Products } from "~/products/Products";
import { findProducts } from "~/products/product.api";
import { HttpError } from "~/api/http";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "Produits" },
		{ name: "description", content: "Catalogue produits" },
	];
}

/**
 * Chargement des données AVANT le rendu du composant :
 * pas de useEffect, pas d'état de loading à gérer à la main,
 * et la requête est annulée si on navigue ailleurs.
 */
export async function clientLoader({ request }: Route.ClientLoaderArgs) {
	const products = await findProducts({}, request.signal);
	return { products };
}

/** Affiché pendant le premier chargement du loader. */
export function HydrateFallback() {
	return (
		<div className="container my-3">
			<div className="spinner-border" role="status">
				<span className="visually-hidden">Chargement…</span>
			</div>
		</div>
	);
}

export default function Home({ loaderData }: Route.ComponentProps) {
	return <Products products={loaderData.products} />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	const message =
		error instanceof HttpError
			? `L'API a répondu ${error.status}.`
			: "Impossible de charger les produits.";

	return (
		<div className="container my-3">
			<div className="alert alert-danger">{message}</div>
		</div>
	);
}
