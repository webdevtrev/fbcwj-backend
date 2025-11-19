import { FaBookOpen } from 'react-icons/fa';

export default {
  name: 'series',
  title: 'Series',
  icon: FaBookOpen,
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'slug',
      description: 'This will be used to create the URL for this series.',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
    },
    {
      title: 'Seasonal',
      name: 'seasonal',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'banner',
      title: 'Banner',
      type: 'myImage',
    },
    {
      name: 'summary',
      title: 'Summary',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [],
        },
      ],
    },
    {
      title: 'Content',
      name: 'content',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Heading', value: 'h2' },
            { title: 'Subheading', value: 'h3' },
          ],
        },
      ],
    },
  ],
  preview: {
    select: {
      title: 'title',
      media: 'banner.image',
    },
  },
};
