import Link from 'next/link'
import { Profile } from '../types/forum.types'
import classNames from './AuthorLink.module.css'

export const AuthorLink = ({ displayName, id, suffix }: Pick<Profile, 'id' | 'displayName'> & {suffix?: string}) => {
  return (
    <Link className={classNames.authorLink} href={`/profile/${id}`}>
      {displayName}{suffix}
    </Link>
  )
}
