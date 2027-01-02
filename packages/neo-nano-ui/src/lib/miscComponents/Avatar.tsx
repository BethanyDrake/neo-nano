import classNames from './Avatar.module.css'

/** Decorative: always shown next to the person's name. */
export const Avatar = ({ displayName }: { displayName?: string | null }) => (
  <span aria-hidden="true" className={classNames.avatar} data-initial={[...(displayName?.trim() || '?')][0].toUpperCase()} />
)
