import { defineQuery } from 'next-sanity';

export const PROFILE_QUERY = defineQuery(`
  *[_type == "profile" && _id == "profile"][0] {
    ...,
    "resume": {
      "fileUrl": resume.file.asset->url,
      "externalUrl": resume.externalUrl
    }
  }
`);
