import { defineQuery } from 'next-sanity';

import { hasEnglishText, hasText, localizedText } from './query-fragments';

const HAS_ENGLISH_FEATURES = `
  count(coalesce(featuresEn, [])) > 0 &&
  count(coalesce(featuresEn, [])) == count(coalesce(features, [])) &&
  count(coalesce(featuresEn, [])[!(${hasText('@')})]) == 0
`;

export const WORK_EXPERIENCE_LIST_QUERY = defineQuery(`
  *[
    _type == "workExperience"
  ] | order(startDate desc, endDate desc) {
    "id": _id,
    organizationName,
    "organizationLogoURL": organizationLogo.asset->url,

    "role": ${localizedText('role')},

    "isFreelance": coalesce(isFreelance, false),
    startDate,
    endDate,
    isCurrentPosition,

    "features": coalesce(
      select(
        $locale == "en" && ${HAS_ENGLISH_FEATURES} => featuresEn,
        features
      ),
      []
    ),

    "isEnglishComplete": ${hasEnglishText('role')} &&
      ${HAS_ENGLISH_FEATURES}
  }
`);
