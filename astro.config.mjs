import {defineConfig} from 'astro/config';
export default defineConfig({
  output:'static',
  build:{format:'file', inlineStylesheets:'never'},
  trailingSlash:'never',
  compressHTML:false
});
