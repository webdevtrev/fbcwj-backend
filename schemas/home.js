export default {
  name: 'home',
  title: 'Home',
  type: 'document',
  __experimental_actions: [/*'create',*/ 'update', /*'delete',*/ 'publish'],
  fields: [
    {
      name: 'latest',
      title: 'Most Recent Sermon ID',
      type: 'string',
    },
    {
      title: 'Current Series',
      name: 'currentSeries',
      type: 'reference',
      to: [{ type: 'series' }],
    },
  ],
};
