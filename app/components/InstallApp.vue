<script setup lang="ts">
/**
 * «Install Nixie as an app» at the bottom of the start page, for parents: small and quiet, not for the child.
 * Chrome / Edge / Samsung: the browser's own install dialog. Safari (iPhone, iPad, Mac) and others have no such dialog,
 * so a short card says where the button is. Hidden when Nixie is already opened as an installed app.
 */
type Platform = 'ios' | 'mac' | 'android' | 'other'

const { installed, promptInstall } = useInstallPrompt()
const { play } = useSounds()

// known only in the browser: the server renders nothing here, the link appears after hydration
const platform = ref<Platform | null>(null)
onMounted(() => {
  const ua = navigator.userAgent
  // iPadOS presents itself as a Mac; touch tells them apart
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) platform.value = 'ios'
  else if (/Macintosh/.test(ua) && /Safari/.test(ua) && !/Chrome|Chromium|Edg/.test(ua)) platform.value = 'mac'
  else if (/Android/.test(ua)) platform.value = 'android'
  else platform.value = 'other'
})

const STEPS: Record<Platform, string[]> = {
  ios: ['Натисніть «Поділитися» ⬆️ унизу або вгорі Safari', 'Оберіть «На початковий екран» ➕', 'Натисніть «Додати» — Знайка з\'явиться серед програм'],
  mac: ['У Safari відкрийте меню «Файл»', 'Оберіть «Додати в Dock»'],
  android: ['Відкрийте меню браузера ⋮', 'Оберіть «Встановити додаток» або «Додати на головний екран»'],
  other: ['Відкрийте меню браузера', 'Знайдіть «Встановити Nixie» або «Додати на головний екран»'],
}

const dialog = useTemplateRef<HTMLDialogElement>('dialog')

async function install() {
  play('tap')
  if (await promptInstall()) return
  dialog.value?.showModal()
}
</script>

<template>
  <div
    v-if="platform && !installed"
    class="animate-pop-in"
    style="animation-delay: 600ms"
  >
    <button
      type="button"
      class="flex items-center gap-2 rounded-full bg-white/60 px-4 py-2 text-base text-nixie-ink/80 shadow-sm transition-colors hover:bg-white/90 sm:text-lg"
      @click="install"
    >
      <span aria-hidden="true">📲</span>
      Встановити Nixie як додаток
    </button>

    <!-- a native dialog: Esc, the backdrop and «Зрозуміло» close it -->
    <dialog
      ref="dialog"
      class="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-[2rem] bg-white p-6 text-left text-nixie-ink shadow-2xl backdrop:bg-nixie-ink/40 sm:p-8"
      closedby="any"
      aria-labelledby="install-title"
    >
      <h2
        id="install-title"
        class="mb-1 text-2xl sm:text-3xl"
      >
        Nixie на головному екрані
      </h2>
      <p class="mb-4 text-base text-nixie-ink/70">
        Відкриватиметься на весь екран, як додаток, і прогрес не зітреться.
      </p>
      <ol class="mb-6 flex list-decimal flex-col gap-2 pl-6 text-lg">
        <li
          v-for="step in STEPS[platform]"
          :key="step"
        >
          {{ step }}
        </li>
      </ol>
      <form
        method="dialog"
        class="flex justify-end"
      >
        <button
          class="btn-3d h-12 rounded-full bg-candy-green px-6 text-lg text-white text-shadow-md"
          style="--tile: var(--color-candy-green)"
        >
          Зрозуміло
        </button>
      </form>
    </dialog>
  </div>
</template>
