import { FreeCamera } from '@babylonjs/core/Cameras/freeCamera';
import { Engine } from '@babylonjs/core/Engines/engine';
import { HemisphericLight } from '@babylonjs/core/Lights/hemisphericLight';
import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial';
import { Color3 } from '@babylonjs/core/Maths/math.color';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { CreateGround } from '@babylonjs/core/Meshes/Builders/groundBuilder';
import { CreateSphere } from '@babylonjs/core/Meshes/Builders/sphereBuilder';
import { Scene } from '@babylonjs/core/scene';
import type { Attachment } from 'svelte/attachments';
import type { ColorPreset } from './Sidebar.svelte';

const initialCameraPosition = new Vector3(0, 5, -10);

const colorLookup: Record<ColorPreset, Color3> = {
  red: Color3.Red(),
  green: Color3.Green(),
  blue: Color3.Blue(),
};

/** Connects BabylonJS with Svelte. */
export class Babylon {
  // Shown in the UI, so it is state. BabylonJS draws its own objects, so they are not.
  fps = $state(0);
  #camera?: FreeCamera;

  /**
   * Shows the 3D scene in a canvas: `<canvas {@attach babylon.scene(() => color)}>`
   *
   * The color is a function, so that only the $effect below depends on it. If the attachment read the
   * color itself, Svelte would create the engine again for every new color.
   */
  scene(color: () => ColorPreset): Attachment<HTMLCanvasElement> {
    return (canvas) => {
      const engine = new Engine(canvas, true);
      const scene = new Scene(engine);

      const camera = new FreeCamera(
        'camera',
        initialCameraPosition.clone(),
        scene,
      );
      camera.setTarget(Vector3.Zero());
      camera.attachControl(canvas, true);
      this.#camera = camera;

      const light = new HemisphericLight('light', new Vector3(0, 1, 0), scene);
      light.intensity = 0.7;

      const sphere = CreateSphere(
        'sphere',
        { diameter: 2, segments: 32 },
        scene,
      );
      sphere.position.y = 1;
      const sphereMaterial = new StandardMaterial('sphereMaterial', scene);
      sphere.material = sphereMaterial;

      CreateGround('ground', { width: 6, height: 6 }, scene);

      $effect(() => {
        sphereMaterial.diffuseColor = colorLookup[color()];
      });

      engine.runRenderLoop(() => scene.render());

      const resizeObserver = new ResizeObserver(() => {
        engine.resize(true);
        scene.render();
      });
      resizeObserver.observe(canvas);

      const fpsInterval = setInterval(() => {
        this.fps = Math.round(engine.getFps());
      }, 1000);

      // Runs when the canvas is removed
      return () => {
        clearInterval(fpsInterval);
        resizeObserver.disconnect();
        engine.dispose();
        this.#camera = undefined;
      };
    };
  }

  resetCamera() {
    if (!this.#camera) return;
    this.#camera.position = initialCameraPosition.clone();
    this.#camera.setTarget(Vector3.Zero());
  }
}
