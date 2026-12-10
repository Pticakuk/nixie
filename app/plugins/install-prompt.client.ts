/**
 * Chrome / Edge / Samsung Internet offer «install the app» by firing `beforeinstallprompt`, often right as the page
 * loads, before any component exists. Its own banner shows once and then stays away for a long time (also after the app
 * was removed), so Nixie keeps the event and lets the parent install from the start page whenever they like.
 */
interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export default defineNuxtPlugin(() => {
  const install = useInstallPrompt()

  window.addEventListener('beforeinstallprompt', (event) => {
    // keep the browser's own banner quiet: the start page has its own, calmer button
    event.preventDefault()
    install.event.value = event as InstallPromptEvent
  })
  window.addEventListener('appinstalled', () => {
    install.event.value = null
    install.installed.value = true
  })
  // already opened from the home screen: nothing to offer
  install.installed.value = window.matchMedia('(display-mode: standalone)').matches
    || (navigator as Navigator & { standalone?: boolean }).standalone === true
})

export type { InstallPromptEvent }
