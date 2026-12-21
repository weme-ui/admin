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
      label: 'account.general.name',
      children: [
        {
          id: 'profile',
          label: 'account.general.profile.name',
          icon: 'mingcute:user-1-line',
        },
        {
          id: 'notification',
          label: 'account.general.notification.name',
          icon: 'mingcute:notification-line',
        },
        {
          id: 'appearance',
          label: 'account.general.appearance.name',
          icon: 'mingcute:palette-2-line',
        },
      ],
    },
    {
      id: 'access',
      label: 'account.access.name',
      children: [
        {
          id: 'security',
          label: 'account.access.security.name',
          icon: 'mingcute:safe-lock-line',
        },
        {
          id: 'sessions',
          label: 'account.access.sessions.name',
          icon: 'mingcute:base-station-line',
        },
      ],
    },
  ],
})
