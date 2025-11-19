export default {
  name: 'homePage',
  title: 'Home',
  type: 'document',
  __experimental_actions: [/*'create'*/ 'update', /*'delete',*/ 'publish'],

  fields: [
    {
      name: 'title',
      title: 'Video Text',
      type: 'string',
    },
    {
      name: 'video',
      title: 'Video',
      type: 'file',
    },
    {
      name: 'inperson',
      title: 'In-Person Worship Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'livestream',
      title: 'Live Stream Worship Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'worship',
      title: 'Worship Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'community',
      title: 'Community Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'serve',
      title: 'Serve Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'connect',
      title: 'Connect Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
  ],
};
