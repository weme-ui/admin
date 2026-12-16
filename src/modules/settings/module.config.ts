export default defineModule({
  id: 'settings',
  activity: 'bottom',
  name: 'settings.name',
  description: 'settings.description',
  icon: 'mingcute:settings-1-line',
  activeIcon: 'mingcute:settings-1-fill',
  sort: 99,
  menus: [
    {
      id: 'system',
      label: 'settings.system.label',
      children: [
        { id: 'info', label: 'settings.system.info', icon: 'mingcute:information-line' },
        { id: 'update', label: 'settings.system.update', icon: 'mingcute:arrow-up-circle-line' },
      ],
    },
    {
      id: 'integration',
      label: 'settings.integration.label',
      children: [
        { id: 'services', label: 'settings.integration.services', icon: 'mingcute:cable-line' },
        { id: 'logs', label: 'settings.integration.logs', icon: 'mingcute:list-search-line' },
      ],
    },
  ],
})
