export default defineMiddleware(({ to, api }) => {
  const seeds = new Set()
  const appDisplayName = `${import.meta.env.VITE_APP_NAME} (${import.meta.env.VITE_APP_STATE})`

  const names = to.matched
    .map((match) => match.meta.label)
    .toReversed()
    .filter((label) => !seeds.has(label) && seeds.add(label))
    .filter(Boolean)
    .map((label) => api.i18n.t(label as string))

  seeds.clear()

  useHeadSafe({ title: names ? `${names.join(' - ')} / ${appDisplayName}` : appDisplayName })
})
