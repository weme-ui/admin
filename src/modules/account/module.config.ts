export default defineModule({
  id: 'account',
  activity: 'bottom',
  name: 'account.name',
  description: 'account.description',
  icon: 'mingcute:circle-user-line',
  activeIcon: 'mingcute:circle-user-fill',
  sort: 99,
  menus: [
    {
      id: 'general',
      label: 'account.general.group',
      children: [
        { id: 'profile', label: 'account.general.profile', icon: 'mingcute:user-1-line' },
        {
          id: 'notification',
          label: 'account.general.notification',
          icon: 'mingcute:notification-line',
        },
        { id: 'appearance', label: 'account.general.appearance', icon: 'mingcute:palette-2-line' },
      ],
    },
    {
      id: 'access',
      label: 'account.access.group',
      children: [
        { id: 'security', label: 'account.access.security', icon: 'mingcute:safe-lock-line' },
        { id: 'sessions', label: 'account.access.sessions', icon: 'mingcute:base-station-line' },
      ],
    },
  ],
})
