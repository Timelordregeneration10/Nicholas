export type Inscription = {
  title: string
  caption: string
  ink?: boolean
}

export const games: (Inscription & { art: string })[] = [
  { title: '空洞骑士', caption: 'HOLLOW KNIGHT', art: 'hollowknight.webp' },
  { title: '终焉的莉莉丝', caption: 'ENDER LILIES', art: 'endinglilies.webp' },
  { title: '泰拉瑞亚', caption: 'TERRARIA', art: 'terreria.webp' },
  { title: '神之天平', caption: 'ASTLIBRA REVISION', art: 'astlibra.webp' },
  { title: '小骨', caption: 'SKUL', art: 'skull.webp', ink: true },
  { title: '苍翼混沌效应', caption: 'BLAZBLUE ENTROPY EFFECT', art: 'no11.webp' },
]

export const finale: Inscription = {
  title: '鸣潮',
  caption: 'WUTHERING WAVES',
  ink: true,
}
