<script lang="ts">
import { Babylon } from './lib/babylon.svelte';
import Sidebar, { type ColorPreset } from './lib/Sidebar.svelte';

const babylon = new Babylon();
let color = $state<ColorPreset>('red');
</script>
<canvas {@attach babylon.scene(() => color)}></canvas>
<Sidebar
  bind:color
  fps={babylon.fps}
  onResetCamera={() => babylon.resetCamera()}
/>
