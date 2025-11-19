export default {
  name: 'worship',
  title: 'Worship',
  type: 'document',
  __experimental_actions: [/*'create'*/ 'update', /*'delete',*/ 'publish'],

  fields: [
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
  ],
};
