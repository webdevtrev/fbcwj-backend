import {
  orderRankField,
  orderRankOrdering,
} from '@sanity/orderable-document-list';
import { GrGroup } from 'react-icons/gr';

export default {
  name: 'smallGroups',
  title: 'Small Groups',
  icon: GrGroup,
  type: 'document',
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: 'smallGroups' }),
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
