export const hasText = (field: string) => `
  count(
    string::split(coalesce(${field}, ""), "")[
      !(@ in [" ", "\\t", "\\n", "\\r", "\\u00a0"])
    ]
  ) > 0
`;

export const hasBlocks = (field: string) => hasText(`pt::text(${field})`);

export const hasEnglishText = (field: string) => hasText(`${field}En`);

export const hasEnglishBlocks = (field: string) => hasBlocks(`${field}En`);

export const missingEnglishText = (field: string) =>
  `(${hasText(field)} && !(${hasEnglishText(field)}))`;

export const missingEnglishBlocks = (field: string) =>
  `(${hasBlocks(field)} && !(${hasEnglishBlocks(field)}))`;

export const localizedText = (field: string) => `
  select(
    $locale == "en" && ${hasEnglishText(field)} => ${field}En,
    ${field}
  )
`;

export const localizedBlocks = (field: string) => `
  coalesce(
    select(
      $locale == "en" && ${hasEnglishBlocks(field)} => ${field}En,
      ${field}
    ),
    []
  )
`;

export const VALID_TECHNOLOGIES = `
  (technologies[]->)[defined(_id) && defined(name)]
`;

export const SKILL_GROUP_FIELDS = `
  "id": _key,
  "name": ${localizedText('name')},

  "technologies": coalesce(
    ${VALID_TECHNOLOGIES}{
      "id": _id,
      name
    },
    []
  ),

  "isEnglishComplete": ${hasEnglishText('name')}
`;

export const VALID_SKILL_GROUP = `
  defined(id) &&
  defined(name) &&
  count(technologies) > 0
`;
