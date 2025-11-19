import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list';

import {
  FaGlobeAmericas,
  FaBookmark,
  FaUser,
  FaChurch,
  FaHandsHelping,
} from 'react-icons/fa';
import { FiFileText } from 'react-icons/fi';
import { GrGroup } from 'react-icons/gr';

export default (S, context) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Content')
        .icon(FiFileText)
        .child(
          S.list()
            .title('Content')
            .items([
              S.listItem()
                .title('Home')
                .icon(FiFileText)
                .child(
                  S.document()
                    .title('Home')
                    .schemaType('homePage')
                    .documentId('homePage')
                ),
              S.listItem()
                .title('Worship')
                .icon(FiFileText)
                .child(
                  S.document()
                    .title('Worship')
                    .schemaType('worship')
                    .documentId('worship')
                ),
              S.listItem()
                .title('Serve')
                .icon(FiFileText)
                .child(
                  S.document()
                    .title('Serve')
                    .schemaType('serve')
                    .documentId('serve')
                ),
              S.listItem()
                .title('Community')
                .icon(FiFileText)
                .child(
                  S.document()
                    .title('Community')
                    .schemaType('community')
                    .documentId('community')
                ),
              S.listItem()
                .title('Giving')
                .icon(FiFileText)
                .child(
                  S.document()
                    .title('Giving')
                    .schemaType('giving')
                    .documentId('giving')
                ),
              S.listItem()
                .title('About')
                .icon(FiFileText)
                .child(
                  S.document()
                    .title('About')
                    .schemaType('about')
                    .documentId('about')
                ),
              S.listItem()
                .title('Contact')
                .icon(FiFileText)
                .child(
                  S.document()
                    .title('Contact')
                    .schemaType('contact')
                    .documentId('contact')
                ),
            ])
        ),
      S.listItem()
        .title('Current Message')
        .icon(FaBookmark)
        .child(
          S.document()
            .title('Current Message')
            .schemaType('home')
            .documentId('home')
        ),
      ...S.documentTypeListItems().filter(
        (listItem) =>
          !['socials'].includes(listItem.getId()) &&
          !['home'].includes(listItem.getId()) &&
          !['members'].includes(listItem.getId()) &&
          !['service'].includes(listItem.getId()) &&
          !['about'].includes(listItem.getId()) &&
          !['homePage'].includes(listItem.getId()) &&
          !['giving'].includes(listItem.getId()) &&
          !['contact'].includes(listItem.getId()) &&
          !['community'].includes(listItem.getId()) &&
          !['serve'].includes(listItem.getId()) &&
          !['worship'].includes(listItem.getId()) &&
          !['serving'].includes(listItem.getId()) &&
          !['smallGroups'].includes(listItem.getId())
      ),
      orderableDocumentListDeskItem({
        title: 'Members',
        icon: FaUser,
        type: 'members',
        S,
        context,
      }),
      orderableDocumentListDeskItem({
        title: 'Service',
        icon: FaChurch,
        type: 'service',
        S,
        context,
      }),
      orderableDocumentListDeskItem({
        title: 'Small Groups',
        icon: GrGroup,
        type: 'smallGroups',
        S,
        context,
      }),
      orderableDocumentListDeskItem({
        title: 'Serving Opportunities',
        icon: FaHandsHelping,
        type: 'serving',
        S,
        context,
      }),
      S.listItem()
        .title('Socials')
        .icon(FaGlobeAmericas)
        .child(
          S.document()
            .title('Socials')
            .schemaType('socials')
            .documentId('socials')
        ),
    ]);
