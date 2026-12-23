import { num } from './css.ts'
import type { Crop, Size, View } from './types.ts'

/** how the page sits in the scene: the scale and the offset of the page in scene pixels, the cut margins already left out */
export type Fit = { offsetX: number; offsetY: number; scale: number }

const half = 2

/**
 * Fit the page in the scene: the scale makes the cropped page as wide as the scene, and it is centered up and down when it is shorter than the scene, and aligned on the top when it is taller.
 * @param scene - the size of the scene
 * @param page - the size of the page
 * @param crop - the margins cut away on each side of the page
 * @returns the scale and the offset
 */
export function pageFit(scene: Size, page: Size, crop: Crop): Fit {
  const scale = scene.width / (page.width - crop.left - crop.right)
  return { offsetX: -crop.left * scale, offsetY: Math.max(0, (scene.height - page.height * scale) / half), scale }
}

/**
 * Write the transform of the camera group that puts a view in the middle of the scene.
 * @param view - the view, undefined for the overview that shows the whole scene
 * @param fit - how the page sits in the scene
 * @param scene - the size of the scene
 * @returns the css declaration
 */
export function viewStyle(view: View | undefined, fit: Fit, scene: Size) {
  if (view === undefined) return 'transform:translate(0px,0px) scale(1)'
  const zoom = view.scale / fit.scale
  const shiftX = scene.width / half - zoom * (fit.scale * view.px + fit.offsetX)
  const shiftY = scene.height / half - zoom * (fit.scale * view.py + fit.offsetY)
  return `transform:translate(${num(shiftX)}px,${num(shiftY)}px) scale(${num(zoom)})`
}

/** a view, and what it is looked at in */
export type Look = { crop: Crop; page: Size; scene: Size; view: View }

/**
 * Tell which sides of the cropped page a view looks past, there the camera would show what the crop cut away.
 * @param look - the view, the size of the scene and of the page, and the margins cut away on each side of the page
 * @returns the sides that overflow, none when the view stays on the page
 */
export function viewOverflow(look: Look) {
  const { crop, page, scene, view } = look
  const reachX = scene.width / half / view.scale
  const reachY = scene.height / half / view.scale
  const sides = [
    { name: 'left', over: view.px - reachX < crop.left },
    { name: 'right', over: view.px + reachX > page.width - crop.right },
    { name: 'top', over: view.py - reachY < 0 },
    { name: 'bottom', over: view.py + reachY > page.height },
  ]
  return sides.filter(side => side.over).map(side => side.name)
}
