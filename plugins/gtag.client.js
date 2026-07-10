const GA_ADS_ID = 'AW-10810635907'

export default defineNuxtPlugin(() => {
  if (document.querySelector(`script[src*="gtag/js?id=${GA_ADS_ID}"]`)) return

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_ADS_ID)

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ADS_ID}`
  document.head.appendChild(script)
})
