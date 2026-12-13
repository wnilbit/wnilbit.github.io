import { defineConfig } from 'astro/config';

// GitHub Pages: репозиторий называется wnilbit.github.io → сайт живёт в корне.
// Если репозиторий переименовать, поменяйте site и раскомментируйте base.
export default defineConfig({
  site: 'https://wnilbit.github.io',
  trailingSlash: 'ignore',
});
