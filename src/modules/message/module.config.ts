export default defineModule({
  id: 'message',
  name: '消息',
  description: '消息中心',
  icon: 'mingcute:chat-4-line',
  activeIcon: 'mingcute:chat-4-fill',
  slot: 'bottom',
  menus: [
    {
      id: 'message',
      label: 'Message',
    },
  ],
})
