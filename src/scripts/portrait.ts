import { portraitTransforms } from '../site/portrait.ts'

// the arch and the photo follow the pointer a little
const portrait = document.querySelector<HTMLElement>('[data-portrait]')
const arch = portrait?.querySelector<HTMLElement>('[data-arch]')
const photo = portrait?.querySelector<HTMLElement>('[data-photo]')
portrait?.addEventListener('pointermove', event => {
  const transforms = portraitTransforms(event, portrait.getBoundingClientRect())
  if (arch) arch.style.transform = transforms.arch
  if (photo) photo.style.transform = transforms.photo
})
portrait?.addEventListener('pointerleave', () => {
  if (arch) arch.style.transform = ''
  if (photo) photo.style.transform = ''
})
