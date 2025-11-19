export default {
  name: 'socials',
  title: 'Socials',
  type: 'document',
  __experimental_actions: [/*'create',*/ 'update', /*'delete',*/ 'publish'],
  fields: [
    {
      name: 'email',
      title: 'E-Mail Address',
      type: 'string',
    },
    {
      name: 'showEmail',
      title: 'Show Email Address',
      type: 'boolean',
      initialValue: true,
    },
    {
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
    },
    {
      name: 'showPhone',
      title: 'Show Phone Address',
      type: 'boolean',
      initialValue: true,
    },
    {
      name: 'facebook',
      title: 'Facebook Link',
      type: 'string',
    },
    {
      name: 'showFacebook',
      title: 'Show Facebook Address',
      type: 'boolean',
      initialValue: true,
    },
    {
      name: 'youtube',
      title: 'YouTube Link',
      type: 'string',
    },
    {
      name: 'showYoutube',
      title: 'Show YouTube Address',
      type: 'boolean',
      initialValue: true,
    },
  ],
};
