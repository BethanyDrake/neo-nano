/// <reference types="vitest/browser" />
import {config} from 'dotenv'
import { vi } from 'vitest'
config({ path: `.env.test`})
vi.mock('@auth0/nextjs-auth0', () => ({useUser: () => ({})}))
vi.mock('@auth0/nextjs-auth0/server', () => ({
    Auth0Client: class { public getSession = vi.fn()}
}))

vi.mock("next/navigation", () => ({
  useRouter: vi.fn(),
  usePathname: vi.fn(),
  useSearchParams: vi.fn(),
  redirect: vi.fn()
}));

vi.mock('ai')

vi.mock('./lib/serverFunctions/moderation/isSpam', () => ({classifyComment: vi.fn().mockResolvedValue({ isInappropriate: false, confidence: 0, category: 'spam' })}))
