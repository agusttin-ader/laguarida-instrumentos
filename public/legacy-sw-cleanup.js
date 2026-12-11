/** Desregistra service workers de la PWA vieja antes de hidratar React (evita reload loops). */
;(function () {
  try {
    if (!('serviceWorker' in navigator)) return
    navigator.serviceWorker.getRegistrations().then(function (regs) {
      return Promise.all(
        regs.map(function (reg) {
          var script =
            (reg.active && reg.active.scriptURL) ||
            (reg.installing && reg.installing.scriptURL) ||
            (reg.waiting && reg.waiting.scriptURL) ||
            ''
          if (script.indexOf('sw-admin.js') !== -1) return undefined
          return reg.unregister()
        })
      )
    })
  } catch (e) {
    /* ignore */
  }
})()