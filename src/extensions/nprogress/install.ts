import NProgress from './nprogress'

export default defineExtension(({ router }) => {
  router.beforeEach((to, from) => {
    if (to.path !== from.path) NProgress.start()
  })

  router.afterEach(() => {
    NProgress.done()
  })
})
