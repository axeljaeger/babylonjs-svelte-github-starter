<script lang="ts">
import { FreeCamera } from '@babylonjs/core/Cameras/freeCamera';
import { Engine } from '@babylonjs/core/Engines/engine';
import { HemisphericLight } from '@babylonjs/core/Lights/hemisphericLight';
import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial';
import { Color3 } from '@babylonjs/core/Maths/math.color';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { CreateGround } from '@babylonjs/core/Meshes/Builders/groundBuilder';
import { CreateSphere } from '@babylonjs/core/Meshes/Builders/sphereBuilder';
import type { Mesh } from '@babylonjs/core/Meshes/mesh';
import { Scene } from '@babylonjs/core/scene';
import { onMount } from 'svelte';
import type { ColorPreset } from './Sidebar.svelte';

interface Props {
  color: ColorPreset;
  fps: (value: number) => void;
}

let { color, fps }: Props = $props();

let canvasRef: HTMLCanvasElement;
let camera: FreeCamera | undefined;
let sphere: Mesh | undefined;

const initialCameraPosition = new Vector3(0, 5, -10);
const initialCameraTarget = Vector3.Zero();

onMount(() => {
  const engine = new Engine(canvasRef, true);
  const scene = new Scene(engine);

  camera = new FreeCamera('camera1', initialCameraPosition.clone(), scene);
  camera.setTarget(initialCameraTarget);
  camera.attachControl(canvasRef, true);

  // Create light
  const light = new HemisphericLight('light1', new Vector3(0, 1, 0), scene);
  light.intensity = 0.7;

  // Create sphere
  sphere = CreateSphere('sphere', { diameter: 2 }, scene);
  sphere.position.y = 1;

  // Create material for sphere
  const material = new StandardMaterial('sphereMaterial', scene);
  material.diffuseColor = new Color3(0.4, 0.4, 0.8);
  material.specularColor = new Color3(0.4, 0.4, 0.4);
  sphere.material = material;

  // Create ground
  const ground = CreateGround('ground', { width: 10, height: 10 }, scene);
  const groundMaterial = new StandardMaterial('groundMaterial', scene);
  groundMaterial.diffuseColor = new Color3(0.5, 0.5, 0.5);
  ground.material = groundMaterial;

  // Start the render loop
  engine.runRenderLoop(() => {
    scene.render();
  });

  const resizeObserver = new ResizeObserver(() => {
    engine.resize(true);
    scene.render();
  });

  resizeObserver.observe(canvasRef);

  // Update FPS counter
  const fpsInterval = setInterval(() => fps(Math.round(engine.getFps())), 1000);

  // Runs when the component is unmounted
  return () => {
    clearInterval(fpsInterval);
    resizeObserver.disconnect();
    engine.dispose();
  };
});

export function resetCamera() {
  if (camera) {
    camera.position = initialCameraPosition.clone();
    camera.setTarget(initialCameraTarget);
  }
}

const colorLookup: Record<ColorPreset, Color3> = {
  red: Color3.Red(),
  green: Color3.Green(),
  blue: Color3.Blue(),
};

$effect(() => {
  changeColor(color);
});

function changeColor(color: ColorPreset) {
  const material = sphere?.material;
  if (material instanceof StandardMaterial) {
    material.diffuseColor = colorLookup[color];
  }
}
</script>
<canvas bind:this={canvasRef}></canvas>
