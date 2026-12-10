<template>
  <div class="relative isolate min-h-dvh">
    <AppBackdrop />
    <SoundToggle />
    <main class="mx-auto flex min-h-dvh w-full flex-col items-center justify-center px-3 pt-16 pb-6 text-center sm:px-4 sm:pt-16 sm:pb-12 lg:pt-12 lg:pb-8 short:pt-14 short:pb-3">
      <slot />
    </main>
  </div>
</template>
