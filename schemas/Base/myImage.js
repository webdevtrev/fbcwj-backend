export default {
  name: 'myImage',
  title: 'Image',
  type: 'object',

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
      name: 'alt',
      title: 'Alternative Text',
      description:
        'Please provide a brief description for vision impaired users',
      type: 'string',
    },
  ],
};
