export function injectGtm(gtmId) {
  if (typeof window === 'undefined' || !gtmId) return
  if (window.__gtmInitialized) return
  window.__gtmInitialized = true

  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' })

  if (!document.getElementById('gtm-js')) {
    const script = document.createElement('script')
    script.id = 'gtm-js'
    script.async = true
    script.src = `https://www.googletagmanager.com/gtm.js?id=${gtmId}`
    document.head.appendChild(script)
  }

  if (!document.getElementById('gtm-noscript')) {
    const noscript = document.createElement('noscript')
    noscript.id = 'gtm-noscript'
    noscript.innerHTML = `<iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`
    document.body.prepend(noscript)
  }
}
