import { defineQuery } from 'next-sanity';

import { hasEnglishBlocks, hasEnglishText } from './query-fragments';

export const PROFILE_QUERY = defineQuery(`
  *[_type == "profile" && _id == "profile"][0] {
    professionalTitle,
    professionalTitleEn,
    aboutMeDescription,
    aboutMeDescriptionEn,
    contact,
    resume,

    "hasEnglishTitle": ${hasEnglishText('professionalTitle')},
    "hasEnglishDescription": ${hasEnglishBlocks('aboutMeDescription')}
  } {
    "professionalTitle": select(
      $locale == "en" && hasEnglishTitle => professionalTitleEn,
      professionalTitle
    ),

    "aboutMeDescription": select(
      $locale == "en" && hasEnglishDescription => aboutMeDescriptionEn,
      aboutMeDescription
    ),

    contact {
      email,
      githubUrl,
      linkedinUrl,
      bookingUrl
    },

    "resume": select(
      !defined(resume) => null,

      $locale == "en" && (
        defined(resume.fileEn.asset->url) ||
        ${hasEnglishText('resume.externalUrl')}
      ) => {
        "fileUrl": resume.fileEn.asset->url,
        "externalUrl": resume.externalUrlEn
      },

      {
        "fileUrl": resume.file.asset->url,
        "externalUrl": resume.externalUrl
      }
    ),

    "isEnglishComplete": hasEnglishTitle && hasEnglishDescription
  }
`);
