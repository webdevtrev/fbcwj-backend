import socials from './socials';
import home from './home';
import members from './members';
import service from './service';
import homePage from './homePage';
import community from './community';
import serve from './serve';
import contact from './contact';
import giving from './giving';
import about from './about';
import worship from './worship';
import smallGroups from './smallGroups';
import series from './series';
import serving from './serving';

import myImage from './Base/myImage';
import heading from './Base/heading';
import subheading from './Base/subheading';
import paragraph from './Base/paragraph';

// Then we give our schema to the builder and provide the result to Sanity
export default [
  //Base Chunks
  myImage,
  heading,
  subheading,
  paragraph,
  //Pages
  socials,
  home,
  service,
  members,
  homePage,
  community,
  serve,
  contact,
  giving,
  about,
  worship,
  smallGroups,
  series,
  serving,
];
