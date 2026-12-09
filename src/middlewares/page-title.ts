export default defineMiddleware((to) => {
  const appDisplayName = `${import.meta.env.VITE_APP_NAME} (${import.meta.env.VITE_APP_STATE})`
  const seeds = new Set()
  const moduleNames = to.matched
    .map((match) => match.meta.name)
    .toReversed()
    .filter((name) => !seeds.has(name) && seeds.add(name))
    .filter(Boolean)
    .join(' - ')
  const title = moduleNames ? `${moduleNames} / ${appDisplayName}` : appDisplayName

  useHeadSafe({ title })
})
