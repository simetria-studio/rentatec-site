export function injectGoogleAdsTag(gtagAdsId) {
  if (typeof window === 'undefined' || !gtagAdsId) return
  if (window.__gtagAdsInitialized) return
  window.__gtagAdsInitialized = true

  if (!document.getElementById('gtag-ads-js') && !document.querySelector(`script[src*="gtag/js?id=${gtagAdsId}"]`)) {
    const loader = document.createElement('script')
    loader.id = 'gtag-ads-js'
    loader.async = true
    loader.src = `https://www.googletagmanager.com/gtag/js?id=${gtagAdsId}`
    document.head.appendChild(loader)
  }

  if (!document.getElementById('gtag-ads-init')) {
    const init = document.createElement('script')
    init.id = 'gtag-ads-init'
    init.text = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      window.gtag = gtag;
      gtag('js', new Date());
      gtag('config', '${gtagAdsId}');
    `
    document.head.appendChild(init)
  }
}
