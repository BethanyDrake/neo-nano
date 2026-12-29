'use server'
import camelcaseKeys from 'camelcase-keys'
import { getQueryFunction } from '../_utils/getQueryFunction'
import { getUserId, isLoggedIn } from '../_utils/getUserIdFromSession'
import { getSingle } from '../_utils/getSingle'
import { Profile } from '@/lib/types/forum.types'

export type Group = {
  id: string
  title: string
  description: string
}

export type GroupMember = Pick<Profile, 'displayName' | 'id'>& {
    isOwner: boolean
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

export const getGroupMembers = async (id: string) => {
const members = await getQueryFunction()`SELECT users.display_name, users.id, group_memberships.is_owner
 FROM group_memberships 
   JOIN users on group_memberships.user_id=users.id
   WHERE group_memberships.group_id=${id}
  `
  return members.map((member) => camelcaseKeys(member)) as GroupMember[]
}

export const joinGroup = async (id: string) => {
    const user_id = await getUserId()
    await getQueryFunction()`INSERT INTO group_memberships (group_id, user_id, is_owner) values
    (${id}, ${user_id}, false)
    ON CONFLICT DO NOTHING`

}

export const getMyGroups = async () => {
  if (!await isLoggedIn()) return []
  const user_id = await getUserId()

  const rows = await getQueryFunction()`SELECT group_id FROM group_memberships WHERE user_id=${user_id}`

 return rows.map(({group_id}) => group_id) as string[]
}