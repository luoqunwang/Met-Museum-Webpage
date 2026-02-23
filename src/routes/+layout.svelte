<script lang="ts">
  // importing the css file to apply global styles including Tailwind
  import '../app.css';
</script>

<header class="bg-red-600 text-white">
  <div class="px-6 py-4">
    <h1 class="text-3xl font-bold">The Met Inventory Pages</h1>
  </div>
  <nav class="px-6 pb-3 flex gap-8">
    <a href="/" class="font-semibold hover:underline">Home</a>
    <a href="/wheat-field" class="font-semibold hover:underline">Wheat Field with Cypresses</a>
    <a href="/washington" class="font-semibold hover:underline">Washington Crossing the Delaware</a>
  </nav>
</header>

<main>
  <!-- slot is a Svelte built in element that renders the current page content inside the layout -->
  <slot />
</main>