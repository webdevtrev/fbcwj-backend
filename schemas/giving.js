export default {
  name: 'giving',
  title: 'Giving',
  type: 'document',
  __experimental_actions: [/*'create'*/ 'update', /*'delete',*/ 'publish'],

  fields: [
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'body',
      title: 'Body',
      type: 'array',
      of: [
        {
          title: 'Block',
          type: 'block',
          styles: [{ title: 'Normal', value: 'normal' }],
          lists: [],
        },
      ],
    },
    {
      name: 'givingLink',
      title: 'Giving Link',
      type: 'string',
    },
  ],
};
