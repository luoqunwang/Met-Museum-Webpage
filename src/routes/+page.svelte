<!-- comments in this hw were added with the help of AI to better understand syntax differences between Svelte 4 and Svelte 5, and help me understand content not taught on the class -->
<script lang="ts">
  // Svelte 5 new syntax
  // number[] is a TypeScript generic meaning "an array of numbers"
  let searchTerm = $state('');
  let objectIDs = $state<number[]>([]);
  let searched = $state(false);

  async function search() {
    if (!searchTerm.trim()) return;
    const res = await fetch(
      `https://collectionapi.metmuseum.org/public/collection/v1/search?q=${searchTerm}`
    );
    const data = await res.json();
    objectIDs = data.objectIDs?.slice(0, 10) ?? [];
    searched = true;
  }

  async function getObjectData(id: number) {
    const res = await fetch(
      `https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`
    );
    return await res.json();
  }

  // It is an extra feature that allows pressing Enter to trigger search
  // KeyboardEvent is a TypeScript type for keyboard events
  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter') search();
  }
</script>

<div class="max-w-3xl mx-auto px-6 py-8">
  <img
    src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Metropolitan_Museum_of_Art_%28The_Met%29_-_Central_Park%2C_NYC.jpg/1280px-Metropolitan_Museum_of_Art_%28The_Met%29_-_Central_Park%2C_NYC.jpg"
    alt="The Met"
    class="w-full h-64 object-cover mb-8 rounded"
  />

  <h2 class="text-2xl font-bold mb-2">Welcome to the Met Inventory Info Website</h2>
  <p class="mb-2">This website displays information on two artworks at the Metropolitan Museum of Art:</p>
  <ol class="list-decimal list-inside mb-4 space-y-1">
    <li><a href="/wheat-field" class="text-blue-600 hover:underline">Wheat Field with Cypresses</a> by Vincent van Gogh</li>
    <li><a href="/washington" class="text-blue-600 hover:underline">Washington Crossing the Delaware</a> by Emanuel Leutze</li>
  </ol>
  <p class="mb-6">
    You can learn about the artist, medium, dimensions, and location of the artworks, and check out more information about them on the official Met website. Enjoy the exploration!
  </p>

  <div class="flex gap-2 mb-4">
    <input
      type="text"
      bind:value={searchTerm}
      onkeydown={handleKeydown}
      placeholder="Search for artworks by keyword (limit 10) ..."
      class="border border-gray-300 rounded px-3 py-2 w-80 focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
    <!-- onclick is Svelte 5 new syntax, older Svelte 4 syntax would be on:click -->
    <button
      onclick={search}
      class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
    >
      Search
    </button>
  </div>

  {#if searched && objectIDs.length === 0}
    <p class="text-gray-500">No results found. Try searching for "sunflower" or "monet".</p>
  {/if}

  <div class="space-y-1">
    {#each objectIDs as id}
      {#await getObjectData(id)}
        <p class="text-gray-400">Loading...</p>
      {:then obj}
        <div>
          <a href="/{id}" class="text-blue-600 hover:underline">
            {obj.title || `Object ${id}`}
          </a>
        </div>
      {:catch}
        <p class="text-red-500">Failed to load item {id}</p>
      {/await}
    {/each}
  </div>
</div>