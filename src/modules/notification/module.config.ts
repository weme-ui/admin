export default defineModule({
  id: 'notification',
  activity: 'bottom',
  name: 'notification.name',
  description: 'notification.description',
  icon: 'mingcute:chat-4-line',
  activeIcon: 'mingcute:chat-4-fill',
  menus: [
    {
      id: 'inbox',
      label: 'notification.inbox.name',
      children: [
        {
          id: 'index',
          label: 'notification.inbox.index.name',
          icon: 'mingcute:inbox-line',
        },
        {
          id: 'reply',
          label: 'notification.inbox.reply.name',
          icon: 'mingcute:comment-line',
        },
        {
          id: 'mention',
          label: 'notification.inbox.mention.name',
          icon: 'mingcute:at-line',
        },
      ],
    },
    {
      id: 'system',
      label: 'notification.system.name',
      children: [
        {
          id: 'index',
          label: 'notification.system.notification.name',
          icon: 'mingcute:notification-line',
        },
      ],
    },
  ],
})
