import { BsTextParagraph } from 'react-icons/bs';
export default {
  name: 'paragraph',
  title: 'Paragraph',
  type: 'object',

  fields: [
    {
      name: 'value',
      type: 'text',
    },
  ],
  preview: {
    select: {
      value: 'value',
    },
    prepare(selection) {
      const { value } = selection;
      return {
        title: 'Paragraph',
        subtitle: value,
        media: BsTextParagraph,
      };
    },
  },
};
