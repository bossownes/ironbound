if ('serviceWorker' in navigator) {
  const status = document.getElementById('installGame')
  const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone
  let prompt
  const show = () => {
    status.hidden = false
    status.textContent = installed ? 'Offline ready' : 'Install game'
    status.disabled = !!installed
  }
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    prompt = e
    show()
  })
  window.addEventListener('appinstalled', () => {
    status.hidden = true
  })
  status.onclick = async () => {
    if (prompt) {
      await prompt.prompt()
      prompt = null
    } else {
      const ios =
        /iPhone|iPad|iPod/.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
      alert(
        ios
          ? 'Open this page in Safari. Tap Share, then Add to Home Screen. Enable Open as Web App if shown and tap Add.'
          : 'Open your browser menu and choose Install app or Add to Home screen. If unavailable, try Chrome or Edge.',
      )
    }
  }
  navigator.serviceWorker
    .register('./sw.js', { updateViaCache: 'none' })
    .then(() => navigator.serviceWorker.ready)
    .then(show)
    .catch(() => {
      status.hidden = true
    })
}
