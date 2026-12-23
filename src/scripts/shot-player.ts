import { formatClock, progressOf, seekSteps, stepOf, timeOfStep } from '../site/shot-player.ts'

// a svg that moves, shown on the page of a job or of a side project, gets the controls of a video player: its animations are driven through the web animations api, all of them at once, since they share the same loop
for (const wrapper of document.querySelectorAll<HTMLElement>('[data-shot-player]')) {
  const object = wrapper.querySelector('object')
  const bar = wrapper.querySelector<HTMLElement>('[data-shot-bar]')
  const toggle = wrapper.querySelector<HTMLButtonElement>('[data-shot-toggle]')
  const play = wrapper.querySelector<SVGElement>('[data-shot-play]')
  const pause = wrapper.querySelector<SVGElement>('[data-shot-pause]')
  const seek = wrapper.querySelector<HTMLInputElement>('[data-shot-seek]')
  const clock = wrapper.querySelector<HTMLElement>('[data-shot-clock]')
  if (object === null || bar === null || toggle === null || play === null || pause === null || seek === null || clock === null) continue
  let plugged = false
  const plug = () => {
    const animations = object.contentDocument?.getAnimations() ?? []
    if (plugged || animations.length === 0) return
    plugged = true
    const duration = Math.max(...animations.map(animation => Number(animation.effect?.getComputedTiming().duration ?? 0)))
    let playing = true
    let dragging = false
    const label = (name: 'pause' | 'play') => toggle.dataset[name === 'pause' ? 'labelPause' : 'labelPlay'] ?? ''
    const render = () => {
      play.classList.toggle('hidden', playing)
      pause.classList.toggle('hidden', !playing)
      toggle.setAttribute('aria-label', label(playing ? 'pause' : 'play'))
    }
    const tick = () => {
      const time = Number(animations[0].currentTime ?? 0)
      if (!dragging) seek.value = String(stepOf(progressOf(time, duration)))
      clock.textContent = formatClock(progressOf(time, duration) * duration)
      globalThis.requestAnimationFrame(tick)
    }
    const flip = () => {
      playing = !playing
      for (const animation of animations)
        if (playing) animation.play()
        else animation.pause()
      render()
    }
    toggle.addEventListener('click', flip)
    // a click on the picture itself plays or pauses it too, like on a video
    wrapper.addEventListener('click', event => {
      if (!bar.contains(event.target as Node)) flip()
    })
    seek.addEventListener('input', () => {
      dragging = true
      const time = timeOfStep(Number(seek.value), duration)
      for (const animation of animations) {
        animation.pause()
        animation.currentTime = time
      }
      clock.textContent = formatClock(time)
    })
    seek.addEventListener('change', () => {
      dragging = false
      if (playing) for (const animation of animations) animation.play()
    })
    seek.max = String(seekSteps)
    bar.hidden = false
    render()
    tick()
  }
  // before the svg arrives the object can hold a blank document that already reads as complete, so try now and on load
  object.addEventListener('load', plug)
  plug()
}
