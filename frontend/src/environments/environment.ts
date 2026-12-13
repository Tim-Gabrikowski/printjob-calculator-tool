declare global {
	interface Window {
		/** set by /config.js, which is loaded before the app */
		__env?: { apiUrl?: string };
	}
}

export const environment = {
	production: true,
	// contract paths start with a slash
	apiUrl: (window.__env?.apiUrl || 'http://localhost:3055').replace(/\/+$/, ''),
};
