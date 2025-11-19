import {
  orderRankField,
  orderRankOrdering,
} from '@sanity/orderable-document-list';
import { FaUser } from 'react-icons/fa';

export default {
  name: 'members',
  title: 'Members',
  icon: FaUser,
  type: 'document',
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: 'members' }),
    {
      name: 'name',
      title: 'Name',
      type: 'string',
    },
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'bio',
      title: 'Bio',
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
  preview: {
    select: {
      title: 'name',
      subtitle: 'title',
      media: 'image',
    },
  },
};
