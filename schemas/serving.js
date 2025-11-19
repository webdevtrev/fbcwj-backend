import {
  orderRankField,
  orderRankOrdering,
} from '@sanity/orderable-document-list';
import { FaHandsHelping } from 'react-icons/fa';

export default {
  name: 'serving',
  title: 'Serving opportunities',
  icon: FaHandsHelping,
  type: 'document',
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: 'serving' }),
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'when',
      title: 'When',
      type: 'string',
    },
  ],
};
