export default defineMiddleware(({ to, ctx }) => {
  const seeds = new Set()
  const appDisplayName = `${import.meta.env.VITE_APP_NAME} (${import.meta.env.VITE_APP_STATE})`

  const names = to.matched
    .map((match) => match.meta.name)
    .toReversed()
    .filter((name) => !seeds.has(name) && seeds.add(name))
    .filter(Boolean)
    .map((name) => ctx.i18n.t(name as string))

  seeds.clear()

  useHeadSafe({ title: names ? `${names.join(' - ')} / ${appDisplayName}` : appDisplayName })
})
