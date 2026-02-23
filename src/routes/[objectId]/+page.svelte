<script lang="ts">
  // data: any tells TypeScript to accept any shape of data without strict type checking
  // this is needed because the Met API response has many fields and we did not define a strict type
  const { data }: { data: any } = $props();
</script>

<div class="max-w-3xl mx-auto px-6 py-8 space-y-2">
  <h2 class="text-2xl font-bold mb-4">{data.title}</h2>
  <p><strong>Medium:</strong> {data.medium}</p>
  <p><strong>Dimensions:</strong> {data.dimensions}</p>
  <p><strong>Artist Name:</strong> {data.artistDisplayName}</p>
  <p><strong>Artist Bio:</strong> {data.artistDisplayBio}</p>
  <p><strong>Department:</strong> {data.department}</p>
  <p><strong>Repository:</strong> {data.repository}</p>

  <!-- isPublicDomain is a boolean field returned by the Met API -->
  <!-- if true we display the Creative Commons public domain badge -->
  {#if data.isPublicDomain}
    <p class="flex items-center gap-2">
      <strong>Public Domain</strong>
      <!-- this badge image and link come from the Creative Commons website as mentioned in the assignment -->
      <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank">
        <img src="https://licensebuttons.net/p/zero/1.0/88x31.png" alt="Public Domain" class="h-6" />
      </a>
    </p>
  {/if}

  <!-- primaryImage is a field in the Met API response that contains the main image URL -->
  <!-- some items do not have an image so we use an if else block to handle both cases -->
  {#if data.primaryImage}
    <div class="flex justify-center mt-4">
      <!-- clicking the image links to the artwork page on the Met website -->
      <a href={data.objectURL} target="_blank">
        <img src={data.primaryImage} alt={data.title} class="max-w-lg w-full rounded shadow" />
      </a>
    </div>
  {:else}
    <p class="text-gray-500 italic mt-4">No image available for this artwork.</p>
  {/if}

  <!-- objectURL is the link to the artwork page on the official Met website -->
  {#if data.objectURL}
    <div class="mt-4">
      <a href={data.objectURL} target="_blank" class="text-blue-600 hover:underline">
        View on The Met website →
      </a>
    </div>
  {/if}
</div>