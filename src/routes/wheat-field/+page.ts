export async function load({ fetch }) {
  const res = await fetch(
    'https://collectionapi.metmuseum.org/public/collection/v1/objects/436535'
  );
  if (!res.ok) throw new Error('Failed to fetch');
  const data = await res.json();
  return data;
}