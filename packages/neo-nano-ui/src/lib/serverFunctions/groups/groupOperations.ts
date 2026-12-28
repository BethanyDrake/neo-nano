'use server'
import camelcaseKeys from 'camelcase-keys'
import { getQueryFunction } from '../_utils/getQueryFunction'
import { getUserId } from '../_utils/getUserIdFromSession'
import { getSingle } from '../_utils/getSingle'

type Group = {
  id: string
  title: string
  description: string
}

export const createGroup = async ({ title, description }: Omit<Group, 'id'>) => {
  console.log('create group')
  const user_id = await getUserId()

  const createdGroupRows = await getQueryFunction()`INSERT INTO groups (title, description) 
        VALUES (${title}, ${description})
        RETURNING id`
  const group_id = createdGroupRows[0].id

  const topicId = `group-${group_id}`
  const topicTitle = `Group ${group_id}`
  const topicDescription = `Chat for group ${group_id}`

  const createdTopicRows = await getQueryFunction()`INSERT INTO topics (id, title, description, icon, category) values (
      ${topicId}, ${topicTitle}, ${topicDescription}, 'faPeopleGroup', 'groups')
      RETURNING id
   `

  await getQueryFunction()`update groups set topic=${createdTopicRows[0].id}
    WHERE id=${group_id}`

  await getQueryFunction()`INSERT INTO group_memberships (user_id, group_id, is_owner) 
        VALUES (${user_id}, ${group_id}, true)`

  return group_id
}

export type GroupSummary = Group & {
      memberCount: number,
}

export const getGroupSummaries = async () => {
  const rows = await getQueryFunction()`SELECT groups.*, count(group_memberships.user_id)::int AS member_count 
  FROM groups join group_memberships on groups.id = group_memberships.group_id
  GROUP BY groups.id`
  return rows.map((row) => camelcaseKeys(row)) as GroupSummary[]
}

export const getGroupData = async (id: string) => {
const group = await getSingle('group', getQueryFunction()`SELECT groups.*, count(group_memberships.user_id)::int AS member_count 
  FROM groups join group_memberships on groups.id = group_memberships.group_id
  WHERE groups.id=${id}
  GROUP BY groups.id
  `)
  return camelcaseKeys(group) as GroupSummary
}
