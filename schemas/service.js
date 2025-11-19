import {
  orderRankField,
  orderRankOrdering,
} from '@sanity/orderable-document-list';
import { FaChurch } from 'react-icons/fa';
export default {
  name: 'service',
  title: 'Service',
  icon: FaChurch,
  orderings: [orderRankOrdering],
  type: 'document',
  fields: [
    orderRankField({ type: 'members' }),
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
      name: 'start',
      title: 'Start Time',
      type: 'string',
    },
    {
      name: 'end',
      title: 'End Time',
      type: 'string',
    },
    {
      name: 'worship',
      title: 'Worship',
      type: 'boolean',
      default: true,
    },
    {
      name: 'study',
      title: 'Study',
      type: 'boolean',
      default: false,
    },
  ],
  initialValue: {
    worship: true,
    study: false,
  },
};
