export default defineMiddleware((to) => {
  const appDisplayName = `${import.meta.env.VITE_APP_NAME} (${import.meta.env.VITE_APP_STATE})`
  const moduleName = to.matched[0]?.meta.name
  const title = moduleName ? `${moduleName} / ${appDisplayName}` : appDisplayName

  useHeadSafe({ title })
})
