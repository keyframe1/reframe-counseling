interface ImportMetaEnv {
  /** "true" only on launch day. Unset (preview) keeps every page noindex and robots.txt closed. */
  readonly PUBLIC_SITE_INDEXABLE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
