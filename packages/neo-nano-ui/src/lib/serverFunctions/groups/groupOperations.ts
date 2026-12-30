'use server'
import camelcaseKeys from 'camelcase-keys'
import { getQueryFunction } from '../_utils/getQueryFunction'
import { getUserId, isLoggedIn } from '../_utils/getUserIdFromSession'
import { getSingle } from '../_utils/getSingle'
import { Profile } from '@/lib/types/forum.types'
import { createThread } from '../forum/createThread'
import { GROUP_WELCOME_MESSAGE } from './groupConstants'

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

  await getQueryFunction()`INSERT INTO topics (id, title, description, icon, category) values (
      ${topicId}, ${topicTitle}, ${topicDescription}, 'faPeopleGroup', 'groups')
      RETURNING id
   `

  await createThread({title: 'Main Chat', topic: topicId, commentText: GROUP_WELCOME_MESSAGE, commentRichText: '',})
   

  await getQueryFunction()`update groups set topic=${topicId}
    WHERE id=${group_id}`

  await getQueryFunction()`INSERT INTO group_memberships (user_id, group_id, is_owner) 
        VALUES (${user_id}, ${group_id}, true)`

  return group_id
}

export type GroupSummary = Group & {
      memberCount: number,
      isMyGroup: boolean
}

export const getGroupSummaries = async () => {
   const user_id = await isLoggedIn() ? await getUserId(): '-1'

  const rows = await getQueryFunction()`
SELECT 
  groups.*, 
  count(group_memberships.user_id)::int AS member_count,
  bool_or(group_memberships.user_id=${user_id}) AS is_my_group

FROM groups join group_memberships on groups.id = group_memberships.group_id
GROUP BY groups.id`
  return rows.map((row) => camelcaseKeys(row)) as GroupSummary[]
}

export const getGroupData = async (id: string) => {
  const user_id = await isLoggedIn() ? await getUserId(): '-1'

const group = await getSingle('group', getQueryFunction()`
SELECT 
  groups.*, 
  count(group_memberships.user_id)::int AS member_count, 
  bool_or(group_memberships.user_id=${user_id}) AS is_my_group
FROM groups JOIN group_memberships ON groups.id = group_memberships.group_id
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