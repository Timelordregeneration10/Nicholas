// Camera and panel dimensions shared by the live view and the baked still.
export const ART_FOV = 19
export const PANEL_WIDTH = 18
export const PANEL_HEIGHT = 17.5
export const STILL_SPAN = .8
export const STILL_TOP = .26
export const FACE_DEPTH = .09

export function fullWidth(width: number, height: number) {
  return Math.max(width * 1.2, height * 1.1)
}

export function plateCell(frame: number) {
  const columns = 9
  const gutter = 1
  const width = 220
  const height = 124
  const x = gutter + (frame % columns) * (width + 2 * gutter)
  const y = gutter + Math.floor(frame / columns) * (height + 2 * gutter)
  return { x, y, width, height }
}
