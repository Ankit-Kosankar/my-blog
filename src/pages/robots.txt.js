export const prerender = true;

export function GET({ site }) {
	return new Response(
		`User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${new URL('sitemap-index.xml', site)}\n`,
	);
}
