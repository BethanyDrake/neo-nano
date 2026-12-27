require('dotenv').config({ path: `.env.${process.env.DOTENV_PATH}` })
const { neon, types } = require('@neondatabase/serverless')
require('../validate-environment')
types.setTypeParser(1082, (value) => value)

const sql = neon(process.env.DATABASE_URL)


const doMigration = async () => {
  await sql`DELETE FROM topics WHERE category='restricted';`
  await sql`DELETE FROM categories WHERE id='restricted';`
  await sql`UPDATE topics SET description='Please keep discussions suitable for all ages.' WHERE id='romance';`
  await sql`UPDATE topics SET description='If it gives you chills, put it here. Keep discussions suitable for all ages — spooky and scary is good, but not graphic descriptions of violence.' WHERE id='horror';`

}

doMigration().then(() => process.exit(0))
