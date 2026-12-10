export default defineModule({
  id: 'dashboard',
  name: 'dashboard.name',
  description: 'dashboard.description',
  icon: 'mingcute:home-1-line',
  activeIcon: 'mingcute:home-1-fill',
  menus: [
    { id: 'index', label: 'dashboard.overview', icon: 'mingcute:heartbeat-line' },
    { id: 'integration', label: 'dashboard.integration', icon: 'mingcute:classify-2-line' },
    { id: 'service', label: 'dashboard.service', icon: 'mingcute:server-line' },
  ],
})
