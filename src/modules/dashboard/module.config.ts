export default defineModule({
  id: 'dashboard',
  name: 'Dashboard',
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
