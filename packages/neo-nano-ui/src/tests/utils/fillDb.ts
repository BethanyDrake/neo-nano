import { getQueryFunction } from '@/lib/serverFunctions/_utils/getQueryFunction'
import { Group } from '@/lib/serverFunctions/groups/groupOperations'
import { Category, Comment, CommentSnapshot, Flag, Goal, Profile, Thread, Topic } from '@/lib/types/forum.types'
import { randomUUID } from 'node:crypto'

export const addUser = async (overrides: Partial<Profile> = {}, external_id?: string): Promise<string> => {
  const rows = await getQueryFunction()`
        INSERT INTO users (external_id, display_name, role)
        VALUES (${external_id ?? randomUUID()}, ${overrides.displayName}, ${overrides.role ?? 'user'})
        RETURNING users.id
    `
  return rows[0].id
}

export const addGroup = async (overrides: Partial<Group> = {}, owner?: string) => {
  const _owner = owner ?? await addUser()
  const rows = await getQueryFunction()`
        INSERT INTO groups (title, description) 
        VALUES (${overrides.title}, ${overrides.description})
        RETURNING id
    `
  const group_id = rows[0].id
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
        VALUES (${_owner}, ${group_id}, true)`
  return rows[0].id
}

export const GENERAL_CATEGORY = 'general-category'
export const addCategory = async (overrides: Partial<Category> = {}) => {
  await getQueryFunction()`insert into categories (id, title) values 
        (${overrides.id ?? GENERAL_CATEGORY}, ${overrides.title});`
}

export const GENERAL_TOPIC = 'general-topic'

export const addTopic = async (overrides: Partial<Topic> = {}) => {
  await getQueryFunction()`
       insert into topics (id, title, description, icon, category) values 
        (${overrides.id ?? GENERAL_TOPIC}, ${overrides.title}, ${overrides.description}, ${overrides.icon}, ${overrides.category ?? GENERAL_CATEGORY});
    `
}

export const addThread = async (overrides: Partial<Thread> = {}): Promise<string> => {
  const rows = await getQueryFunction()`INSERT INTO threads (title, author, topic) 
        VALUES (${overrides.title}, ${overrides.author}, ${overrides.topic ?? GENERAL_TOPIC})
        returning id`

  return rows[0].id
}

export const addComment = async (thread: string, overrides: Partial<Comment> = {}): Promise<string> => {
  const rows = await getQueryFunction()`INSERT INTO comments (comment_text, author, thread, rich_text) 
      VALUES (${overrides.text}, ${overrides.author}, ${thread}, ${overrides.richText})
        returning id`

  return rows[0].id
}

export const addCommentSnapshot = async (
  commentId: string,
  overrides: Partial<CommentSnapshot> = {},
): Promise<string> => {
  const rows =
    await getQueryFunction()`INSERT INTO comment_snapshots (snapshot_of, version, comment_text, rich_text, posted_at)
      VALUES (${commentId}, ${overrides.version}, ${overrides.text}, ${overrides.richText}, ${overrides.postedAt ?? new Date()})
        returning id`

  return rows[0].id
}

export const addLike = async (commentId: string, userId: string) => {
  await getQueryFunction()`INSERT INTO comment_reactions (comment_id, user_id, reaction) 
      VALUES (${commentId}, ${userId}, 'like')`
}

export const addFlag = async (commentId: string, overrides: Partial<Flag> = {}): Promise<string> => {
  const rows = await getQueryFunction()`insert into flags (comment, reported_by, reason, details) values 
(${commentId}, ${overrides.reportedBy}, ${overrides.reason}, ${overrides.details})
        returning id`

  return rows[0].id
}

export const addGoal = async (userId: string, overrides: Partial<Goal> = {}): Promise<string> => {
  const sql = getQueryFunction()
  const rows = await sql`INSERT INTO goals (title, target, start_date, length_days, records, user_id, metric) 
        VALUES (${overrides.title ?? ''}, ${overrides.target ?? 0}, ${overrides.startDate ?? '2000-01-01'}, ${overrides.lengthDays ?? 0}, ${overrides.records ?? new Array(overrides.lengthDays).fill(null)}, ${userId}, ${overrides.metric ?? 'words'})
        returning id`
  return rows[0].id
}
