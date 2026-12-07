export default defineModule({
  id: 'dashboard',
  name: '控制台',
  icon: 'mingcute:home-1-line',
  activeIcon: 'mingcute:home-1-fill',
  menus: [
    {
      id: 'management',
      label: 'Management',
      children: [
        {
          id: 'users',
          label: 'Users',
        },
        {
          id: 'roles',
          label: 'Roles',
        },
        {
          id: 'permissions',
          label: 'Permissions',
        },
      ],
    },
  ],
})
