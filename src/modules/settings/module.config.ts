export default defineModule({
  id: 'settings',
  name: '设置',
  description: '系统设置',
  icon: 'mingcute:settings-1-line',
  activeIcon: 'mingcute:settings-1-fill',
  slot: 'bottom',
  sort: 99,
  menus: [
    {
      id: 'settings',
      label: 'Settings',
    },
  ],
})
