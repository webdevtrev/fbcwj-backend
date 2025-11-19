// sanity.config.js
import { defineConfig } from 'sanity';
import { deskTool } from 'sanity/desk';
import schema from './schemas/schema';
import deskStructure from './deskStructure';

export default defineConfig({
  title: 'FBCWJ',
  projectId: '6s8ipswh',
  dataset: 'production',
  plugins: [
    deskTool({
      structure: deskStructure,
    }),
  ],
  schema: {
    types: schema,
  },
});
