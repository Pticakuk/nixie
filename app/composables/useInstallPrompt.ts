import type { InstallPromptEvent } from '~/plugins/install-prompt.client'

/** Shared state of «install Nixie as an app»: the kept browser event (Chromium only) and whether it is installed */
export function useInstallPrompt() {
  const event = useState<InstallPromptEvent | null>('install-prompt', () => null)
  const installed = useState('install-installed', () => false)

  /** The browser's own install dialog; false when this browser has none (Safari, Firefox): show the steps instead */
  async function promptInstall(): Promise<boolean> {
    const prompt = event.value
    if (!prompt) return false
    await prompt.prompt()
    const { outcome } = await prompt.userChoice
    // the event works once; the browser fires a new one later if the app is still not installed
    event.value = null
    if (outcome === 'accepted') installed.value = true
    return true
  }

  return { event, installed, promptInstall }
}
