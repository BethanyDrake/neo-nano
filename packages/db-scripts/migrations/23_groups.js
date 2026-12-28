require('dotenv').config({ path: `.env.${process.env.DOTENV_PATH}` })
const { neon, types } = require('@neondatabase/serverless')
require('../validate-environment')
types.setTypeParser(1082, (value) => value)

const sql = neon(process.env.DATABASE_URL)

const addSpecialCategory = async () => {

   await sql`insert into categories (id, title) values 
        ('groups', 'Groups')
    ON CONFLICT DO NOTHING`

    const categories = (await sql`select * from categories`)
    console.log({categories})
}

const setupGroups = async () => {


  await sql`drop table if exists group_memberships`
  await sql`drop table if exists groups`

   await sql`create table groups (
 id bigint primary key GENERATED ALWAYS AS IDENTITY,
 title text,
 description text,
 created_at TIMESTAMPTZ DEFAULT Now(),
 topic varchar(128) REFERENCES topics(id)
 )`

 await sql`create table group_memberships (
  user_id bigint REFERENCES users(id),
  group_id bigint REFERENCES groups(id),
  is_owner boolean default false,
  joined_at TIMESTAMPTZ DEFAULT Now(),
  PRIMARY KEY(user_id, group_id)
 )`
}

const doMigration = async () => {
  await addSpecialCategory()
  await setupGroups()
}

doMigration().then(() => process.exit(0))
