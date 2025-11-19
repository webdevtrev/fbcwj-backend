export default {
  name: 'about',
  title: 'About',
  type: 'document',
  __experimental_actions: [/*'create'*/ 'update', /*'delete',*/ 'publish'],

  fields: [
    {
      name: 'beliefs',
      title: 'Beliefs Text',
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
      name: 'beliefsLink',
      title: 'Beliefs Link',
      type: 'string',
    },
    {
      name: 'history',
      title: 'History Text',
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
      name: 'historyLink',
      title: 'History Link',
      type: 'string',
    },
  ],
};
