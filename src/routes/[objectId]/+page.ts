// params is provided by SvelteKit and contains the dynamic route values from the URL
// params.objectId matches the folder name [objectId] in the routes directory
export async function load({ fetch, params }) {
  const res = await fetch(
    `https://collectionapi.metmuseum.org/public/collection/v1/objects/${params.objectId}`
  );
  if (!res.ok) throw new Error('Failed to fetch');
  const data = await res.json();
  return data;
}