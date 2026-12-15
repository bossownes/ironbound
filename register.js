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
  const sw = navigator.serviceWorker
  const title = document.getElementById('title')
  const update = document.createElement('button')
  update.id = 'updateGame'
  update.hidden = true
  title.append(update)
  let changed = false
  let applying = false
  let current = sw.controller
  function refreshAtTitle() {
    if (changed && !title.hidden && !document.hidden && !document.querySelector('dialog[open]')) {
      changed = false
      location.reload()
    }
  }
  new MutationObserver(refreshAtTitle).observe(document.body, {
    subtree: true,
    attributes: true,
    attributeFilter: ['hidden', 'open'],
  })
  sw.addEventListener('controllerchange', () => {
    if (current && sw.controller !== current) changed = true
    current = sw.controller
    refreshAtTitle()
  })
  function monitor(reg) {
    function offer() {
      const worker = reg.waiting
      if (!worker || !sw.controller || applying) return
      update.hidden = false
      update.textContent = 'Update now'
      const channel = new MessageChannel()
      channel.port1.onmessage = ({ data }) => {
        if (!applying) update.textContent = 'v' + data + ' available · Update now'
        channel.port1.close()
      }
      worker.postMessage('version', [channel.port2])
    }
    function watch() {
      reg.installing?.addEventListener('statechange', offer)
      offer()
    }
    reg.addEventListener('updatefound', watch)
    watch()
    update.onclick = () => {
      if (title.hidden || !reg.waiting || applying) return
      applying = true
      update.textContent = 'Updating…'
      reg.waiting.postMessage('apply')
    }
    const check = () => {
      if (document.hidden) return
      refreshAtTitle()
      if (reg.waiting) offer()
      else if (navigator.onLine && !reg.installing) reg.update().catch(() => {})
    }
    document.addEventListener('visibilitychange', check)
    window.addEventListener('online', check)
    setInterval(check, 15 * 60 * 1000)
    check()
  }
  navigator.serviceWorker
    .register('./sw.js', { updateViaCache: 'none' })
    .then((reg) => {
      monitor(reg)
      return navigator.serviceWorker.ready
    })
    .then(show)
    .catch(() => {
      status.hidden = true
    })
}
