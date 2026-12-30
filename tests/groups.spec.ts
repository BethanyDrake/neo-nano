import { test, expect, Page } from '@playwright/test'
import { doSignup } from './landingPageActions/doSignup'
import { faker } from '@faker-js/faker'

test('create a group then post a comment', async ({ page }) => {
  await doSignup(page)

  await page.getByRole('button', { name: 'open navigation menu' }).click()
  await page.getByRole('menuitem', { name: 'Groups' }).click()
  await expect(page.getByRole('heading', { name: 'Groups', exact:true })).toBeVisible()

  // create group
  await page.getByRole('button', { name: 'create group' }).click()
  const groupName = `${faker.word.adjective()} ${faker.word.noun()}` 
  await page.getByRole('textbox', { name: 'Title:' }).fill(groupName)
  await page.getByRole('textbox', { name: 'Description:' }).fill('Some details')
  await page.getByRole('button', { name: 'Save' }).click()

  // add a comment
  await page.getByRole('link', { name: groupName }).click();
  await page.getByRole('textbox', { name: 'Hi, my name is...' }).fill("Some message.")
  await page.getByRole('button', { name: 'Post' }).click()
  await expect(page.getByText("Some message.")).toBeVisible()

})
