export default ({ env }) => ({
  github: {
    enabled: true,
    resolve: './src/plugins/github',
  },
  'content-releases': {
    enabled: false,
  },
  'content-type-builder': {
    enabled: true,
  },
  'ckeditor': {
    enabled: false,
  },
});