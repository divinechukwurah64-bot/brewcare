const DEMO = [
  { slug: 'ventori-descaler-tablets', price: 1.11, available: false, url: null },
  { slug: 'ventori-espresso-cleaning-tablets', price: 2.22, available: false, url: null },
];

export const dynamic = 'force-dynamic';

export async function GET() {
  const url = process.env.VENTORI_FEED_URL;
  const key = process.env.VENTORI_API_KEY;

  if (!url || !key || url.includes('example.com')) {
    return Response.json({ demo: true, products: DEMO });
  }

  try {
    // Check Ventori's docs: the header and field names below are assumptions.
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${key}` },
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error(`Feed returned ${res.status}`);
    const data = await res.json();
    const products = data.products.map((p) => ({
      slug: p.slug,
      price: Number(p.price),
      available: Boolean(p.available),
      url: p.tracking_url,
    }));
    return Response.json({ demo: false, products });
  } catch {
    return Response.json({ error: 'Could not load the Ventori feed' }, { status: 502 });
  }
}
