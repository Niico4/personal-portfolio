import { defineQuery } from 'next-sanity';

import { SKILL_GROUP_FIELDS, VALID_SKILL_GROUP } from './query-fragments';

export const SKILLS_QUERY = defineQuery(`
  coalesce(
    (*[_type == "skills" && _id == "skills"][0].groups[]{
      ${SKILL_GROUP_FIELDS}
    })[${VALID_SKILL_GROUP}],
    []
  )
`);
