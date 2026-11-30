const BASE_URL = import.meta.env.VITE_API_URL ?? "/api";

/**
 * Erreur HTTP typée : permet de distinguer un 422 (validation) d'un 500
 * dans les ErrorBoundary / catch sans parser de message.
 */
export class HttpError extends Error {
	constructor(
		public readonly status: number,
		public readonly body: unknown,
	) {
		super(`HTTP ${status}`);
		this.name = "HttpError";
	}
}

function getToken(): string | null {
	if (typeof localStorage === "undefined") return null;
	return localStorage.getItem("token");
}

type RequestOptions = Omit<RequestInit, "body"> & {
	body?: unknown;
};

/**
 * Point d'entrée unique vers l'API.
 * Centralise : base URL, headers, auth Bearer, parsing JSON et erreurs.
 */
export async function http<T>(
	path: string,
	{ body, headers, ...init }: RequestOptions = {},
): Promise<T> {
	const token = getToken();

	const response = await fetch(`${BASE_URL}${path}`, {
		...init,
		headers: {
			Accept: "application/json",
			...(body !== undefined ? { "Content-Type": "application/json" } : {}),
			...(token ? { Authorization: `Bearer ${token}` } : {}),
			...headers,
		},
		body: body !== undefined ? JSON.stringify(body) : undefined,
	});

	if (!response.ok) {
		throw new HttpError(response.status, await safeJson(response));
	}

	if (response.status === 204) {
		return undefined as T;
	}

	return (await response.json()) as T;
}

async function safeJson(response: Response): Promise<unknown> {
	try {
		return await response.json();
	} catch {
		return null;
	}
}
