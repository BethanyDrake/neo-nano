'use client'
import { differenceInDays, differenceInSeconds, format, formatDistanceStrict } from 'date-fns'
import { ClientSideOnly } from '../ClientSideOnly'

export const formatRelativeTime = (date: Date, now: Date = new Date()): string => {
  // also covers small clock differences between the server and the browser
  if (differenceInSeconds(now, date) < 60) return 'just now'
  if (differenceInDays(now, date) < 7) return formatDistanceStrict(date, now, { addSuffix: true, roundingMethod: 'floor' })
  return format(date, 'd MMM yyyy')
}

/** "5 minutes ago", with the exact date and time shown on hover. */
export const RelativeTime = ({ date, className }: { date: Date; className?: string }) => (
  <ClientSideOnly>
    <time className={className} dateTime={date.toISOString()} title={date.toLocaleString()}>
      {formatRelativeTime(date)}
    </time>
  </ClientSideOnly>
)
