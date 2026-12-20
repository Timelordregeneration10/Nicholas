// One explicit opt-in for the visit. Only the foreground scene receives it.
// A track owns its fade and its AudioContext, even during a visual overlap.
export type Track = (on: boolean) => void
let current: Track | undefined
let enabled = false

export function selectTrack(next?: Track) {
  if (next === current) {
    return
  }
  if (enabled) {
    current?.(false)
  }
  current = next
  if (enabled) {
    current?.(true)
  }
}

export function toggleSound() {
  enabled = !enabled
  document.querySelectorAll('[data-audio]').forEach(button => {
    button.setAttribute('aria-pressed', String(enabled))
  })
  const prompt = document.querySelector('.prompt')
  if (prompt) {
    prompt.textContent = enabled ? 'Sound enabled' : 'Click to enable sound'
  }
  current?.(enabled)
}
