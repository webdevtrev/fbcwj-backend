import { FaHeading } from 'react-icons/fa';
export default {
  name: 'heading',
  title: 'Heading',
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
        title: 'Heading',
        subtitle: value,
        media: FaHeading,
      };
    },
  },
};
