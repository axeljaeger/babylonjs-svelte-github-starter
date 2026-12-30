<script lang="ts">
export type ColorPreset = 'red' | 'green' | 'blue';

interface Props {
  color: ColorPreset;
  onResetCamera: () => void;
  fps: number;
}

let { onResetCamera, color = $bindable(), fps }: Props = $props();
</script>
<details open>
  <summary>Svelte + BabylonJS</summary>
  <span class="label">Sphere Color</span>
  <div class="colors">
    <label class="color red">
      <input type="radio" name="color" value="red" aria-label="red" bind:group={color} />
      R
    </label>
    <label class="color green">
      <input type="radio" name="color" value="green" aria-label="green" bind:group={color} />
      G
    </label>
    <label class="color blue">
      <input type="radio" name="color" value="blue" aria-label="blue" bind:group={color} />
      B
    </label>
  </div>
  <span class="label">Camera</span>
  <button type="button" onclick={onResetCamera}>Reset Camera</button>
  <label for="fps" class="label">FPS:</label>
  <output id="fps">{fps}</output>
  <a href="https://github.com/axeljaeger/babylonjs-svelte-github-starter" target="_blank" rel="noopener noreferrer">
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
    View on GitHub
  </a>
</details>
<style>
details {
  position: absolute;
  top: 0;
  right: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 14rem;
  margin: 1rem;
  padding: 0.5rem;
  border-radius: 0.5rem;
  background-color: #ffffff22;
  color: white;

  summary {
    grid-column: 1 / 3;
    cursor: pointer;
  }

  &[open]::details-content {
    display: grid;
    grid-column: 1 / 3;
    grid-template-columns: subgrid;
    grid-auto-rows: max-content;
    gap: 0.25rem;
    padding: 0.5rem 0;
  }

  button {
    border: none;
    border-radius: 0.5rem;
    cursor: pointer;
  }
}

.label {
  text-align: right;
}

/* Keeps the colors in one row, whatever the font */
.colors {
  display: flex;
}

.color {
  padding: 0 0.7rem;
  font-weight: bold;
  cursor: pointer;

  &:first-child {
    border-radius: 1rem 0 0 1rem;
  }

  &:last-child {
    border-radius: 0 1rem 1rem 0;
  }

  /* Invisible, but still reachable with the keyboard */
  input {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }

  &:has(:focus-visible) {
    outline: 2px solid white;
  }
}

.red {
  background-color: red;
}

.green {
  background-color: green;
}

.blue {
  background-color: blue;
}

a {
  display: flex;
  grid-column: 1 / 3;
  align-items: center;
  gap: 0.25rem;
  color: white;
}
</style>
