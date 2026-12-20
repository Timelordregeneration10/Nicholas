const cdn = 'https://s4.anilist.co/file/anilistcdn/'
export const coverBase = cdn + 'media/anime/cover/medium/'
export const avatarBase = cdn + 'user/avatar/large/'

export const statuses = {
  CURRENT: '在看',
  COMPLETED: '已看完',
  REPEATING: '重看中',
  PAUSED: '暂停',
  DROPPED: '弃番',
  PLANNING: '计划看',
}

export type Status = keyof typeof statuses

export function isStatus(value: string): value is Status {
  return Object.hasOwn(statuses, value)
}

export interface Anime {
  id: number
  title: string
  native: string
  english: string | null
  romaji: string
  aliases: string[]
  cover: string
  score: number | null
  community: number | null
  genres: string[]
  year: number | null
  format: string | null
  episodes: number | null
  duration: number | null
  studio: string | null
  status: Status
  progress: number
  repeat: number
  adult: boolean
}

export const relationTypes: Record<string, string> = {
  PREQUEL: '前传', SEQUEL: '续作', PARENT: '本篇', SIDE_STORY: '番外', SPIN_OFF: '衍生',
}
