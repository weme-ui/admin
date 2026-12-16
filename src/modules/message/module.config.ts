export default defineModule({
  id: 'message',
  activity: 'bottom',
  name: 'message.name',
  description: 'message.description',
  icon: 'mingcute:chat-4-line',
  activeIcon: 'mingcute:chat-4-fill',
  menus: [
    {
      id: 'inbox',
      label: 'message.inbox.label',
      children: [
        { id: 'list', label: 'message.inbox.list', icon: 'mingcute:inbox-line' },
        { id: 'logs', label: 'message.inbox.logs', icon: 'mingcute:history-line' },
        { id: 'stats', label: 'message.inbox.stats', icon: 'mingcute:chart-bar-line' },
      ],
    },
  ],
  settings: [
    {
      id: 'templates',
      label: 'message.settings.templates.label',
      icon: 'mingcute:newdot-line',
      view: () => import('./settings/template.vue'),
    },
    {
      id: 'channels',
      label: 'message.settings.channels.label',
      icon: 'mingcute:mail-send-line',
      view: () => import('./settings/template.vue'),
    },
  ],
})
