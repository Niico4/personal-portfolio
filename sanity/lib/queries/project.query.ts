import { defineQuery } from 'next-sanity';

import {
  hasEnglishBlocks,
  hasEnglishText,
  localizedBlocks,
  localizedText,
  missingEnglishBlocks,
  missingEnglishText,
  SKILL_GROUP_FIELDS,
  VALID_SKILL_GROUP,
  VALID_TECHNOLOGIES,
} from './query-fragments';

const countMatching = (field: string, filter: string) =>
  `count(coalesce(${field}, [])[${filter}])`;

const validImageAsset = (field: string) => `
  defined(${field}->url) &&
  coalesce(${field}->metadata.dimensions.width, 0) > 0 &&
  coalesce(${field}->metadata.dimensions.height, 0) > 0
`;

const VALID_IMAGE = `
  defined(_key) &&
  ${validImageAsset('asset')}
`;

const MISSING_IMAGE_TRANSLATION = `
  ${VALID_IMAGE} && (
    ${missingEnglishText('alt')} ||
    ${missingEnglishText('caption')}
  )
`;

const VALID_TECHNOLOGY_GROUP = `
  defined(_key) &&
  count(coalesce(${VALID_TECHNOLOGIES}, [])) > 0
`;

const PROJECT_LIST_EN_COMPLETE = hasEnglishText('shortDescription');

const VISIBLE_DETAIL_SECTION = `
  _type == "detailOverview" ||

  (
    _type == "detailCover" && (
      (${validImageAsset('^.media.detailCover.asset')}) ||
      (${validImageAsset('^.media.cover.asset')})
    )
  ) ||

  (
    _type == "detailText" && (
      count(coalesce(body, [])) > 0 ||
      ${hasEnglishBlocks('body')}
    )
  ) ||

  _type == "detailDiagram" ||

  (
    _type == "detailImageGroup" &&
    ${countMatching('images', VALID_IMAGE)} > 0
  ) ||

  (
    _type == "detailVideo" &&
    defined(^.media.demoVideo.asset->url)
  ) ||

  (
    _type == "detailGallery" &&
    ${countMatching('^.media.gallery', VALID_IMAGE)} > 0
  ) ||

  (
    _type == "detailTechnologies" &&
    ${countMatching('^.technologyGroups', VALID_TECHNOLOGY_GROUP)} > 0
  )
`;

const PROJECT_DETAIL_EN_COMPLETE = `
  ${PROJECT_LIST_EN_COMPLETE} &&
  ${hasEnglishBlocks('description')} &&

  ${countMatching(
    'detailSections',
    `(${VISIBLE_DETAIL_SECTION}) && ${missingEnglishText('title')}`,
  )} == 0 &&

  ${countMatching(
    'detailSections',
    `_type == "detailText" && ${missingEnglishBlocks('body')}`,
  )} == 0 &&

  ${countMatching(
    'detailSections',
    `_type == "detailDiagram" && (
      ${missingEnglishText('source')} ||
      ${missingEnglishText('caption')}
    )`,
  )} == 0 &&

  ${countMatching(
    'detailSections',
    `_type == "detailImageGroup" &&
      ${countMatching('images', MISSING_IMAGE_TRANSLATION)} > 0`,
  )} == 0 &&

  (
    (
      defined(media.demoVideo.asset->url) &&
      ${countMatching('detailSections', '_type == "detailGallery"')} == 0
    ) ||
    ${countMatching('media.gallery', MISSING_IMAGE_TRANSLATION)} == 0
  ) &&

  (
    ${countMatching('detailSections', '_type == "detailCover"')} == 0 ||
    !(${validImageAsset('media.detailCover.asset')}) ||
    (
      !${missingEnglishText('media.detailCover.alt')} &&
      !${missingEnglishText('media.detailCover.caption')}
    )
  ) &&

  ${countMatching(
    'technologyGroups',
    `${VALID_TECHNOLOGY_GROUP} && ${missingEnglishText('name')}`,
  )} == 0
`;

const PROJECT_SUMMARY_FIELDS = `
  "id": _id,
  title,
  "slug": slug.current,
  "categoryLabel": ${localizedText('categoryLabel')},
  "shortDescription": ${localizedText('shortDescription')}
`;

const PROJECT_COVER_FIELDS = `
  "coverURL": media.cover.asset->url,
  "coverWidth": media.cover.asset->metadata.dimensions.width,
  "coverHeight": media.cover.asset->metadata.dimensions.height,
  "iconURL": media.icon.asset->url
`;

const PROJECT_IMAGE_FIELDS = `
  "id": _key,
  "alt": coalesce(${localizedText('alt')}, ""),
  "caption": ${localizedText('caption')},
  "url": asset->url,
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height
`;

export const PROJECT_LIST_QUERY = defineQuery(`
  *[
    _type == "project" &&
    defined(slug.current) &&
    defined(title) &&
    isVisible == true
  ] | order(displayOrder asc, title asc, _id asc) {
    ${PROJECT_SUMMARY_FIELDS},

    "media": {
      ${PROJECT_COVER_FIELDS}
    },

    "isEnglishComplete": ${PROJECT_LIST_EN_COMPLETE},
    "isDetailEnglishComplete": ${PROJECT_DETAIL_EN_COMPLETE}
  }
`);

export const PROJECT_DETAIL_QUERY = defineQuery(`
  *[
    _type == "project" &&
    slug.current == $slug &&
    defined(title) &&
    isVisible == true
  ][0] {
    ${PROJECT_SUMMARY_FIELDS},

    "description": ${localizedBlocks('description')},

    "technologyGroups": coalesce(
      (technologyGroups[]{
        ${SKILL_GROUP_FIELDS}
      })[${VALID_SKILL_GROUP}],
      []
    ),

    "media": {
      ${PROJECT_COVER_FIELDS},

      "demoVideoURL": media.demoVideo.asset->url,

      "gallery": coalesce(
        media.gallery[${VALID_IMAGE}]{
          ${PROJECT_IMAGE_FIELDS}
        },
        []
      ),

      "liveUrl": media.liveDemoUrl,
      "repositoryUrl": media.repositoryUrl,
      "figmaUrl": media.figmaUrl
    },

    "detailCover": select(
      ${validImageAsset('media.detailCover.asset')} =>
        media.detailCover {
          "url": asset->url,
          "width": asset->metadata.dimensions.width,
          "height": asset->metadata.dimensions.height,
          crop,
          "alt": ${localizedText('alt')},
          "caption": ${localizedText('caption')}
        },
      null
    ),

    "detailSections": coalesce(
      detailSections[]{
        _key,
        _type,

        "title": ${localizedText('title')},

        _type == "detailText" => {
          "body": ${localizedBlocks('body')}
        },

        _type == "detailDiagram" => {
          "source": ${localizedText('source')},
          "caption": ${localizedText('caption')}
        },

        _type == "detailImageGroup" => {
          "images": coalesce(
            images[${VALID_IMAGE}]{
              ${PROJECT_IMAGE_FIELDS}
            },
            []
          )
        }
      },
      []
    ),

    "isDetailEnglishComplete": ${PROJECT_DETAIL_EN_COMPLETE}
  }
`);
