const managedUrl = process.env.NETLIFY_DB_URL;
if (managedUrl && !process.env.DATABASE_URL && !process.env.NETLIFY_DATABASE_URL) {
  process.env.NETLIFY_DATABASE_URL = managedUrl;
}

export {};
