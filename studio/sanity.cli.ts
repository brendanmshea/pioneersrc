import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'ik803wa8',
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
  studioHost: 'pioneersrc',
});
