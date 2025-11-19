import { BiHeading } from 'react-icons/bi';
export default {
  name: 'subheading',
  title: 'Subheading',
  type: 'object',

  fields: [
    {
      name: 'value',
      type: 'string',
    },
  ],
  preview: {
    select: {
      value: 'value',
    },
    prepare(selection) {
      const { value } = selection;
      return {
        title: 'Subheading',
        subtitle: value,
        media: BiHeading,
      };
    },
  },
};
