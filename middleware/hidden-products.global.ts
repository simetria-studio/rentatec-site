export default defineNuxtRouteMiddleware((to) => {
  const hiddenRoutes = ['/beequest', '/pipefy']

  if (hiddenRoutes.includes(to.path)) {
    return navigateTo('/', { redirectCode: 302 })
  }

  if (to.path === '/servicos') {
    return navigateTo('/software-sob-medida', { redirectCode: 301 })
  }

  if (to.path === '/contato') {
    return navigateTo('/contact', { redirectCode: 301 })
  }
})
