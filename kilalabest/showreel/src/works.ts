import whalefall from './art/whalefall.webp?scene'
import pyre from './art/pyre.webp?scene'
import bloom from './art/bloom.webp?scene'
import drift from './art/drift.webp?scene'
import aeris from './art/aeris.webp?scene'
import nocturne from './art/nocturne.webp?scene'

export interface Work {
  slug: string
  title: string
  name: string
  medium: string
  year: string
  description: string
  cover: string
  accent: string
}

// Each project owns one plate. Its texture stays mounted through both directions of the flight.
export const works: Work[] = [
  {
    slug: 'whalefall',
    title: 'Whalefall',
    name: '鲸落',
    medium: 'Motion Film',
    year: '2026',
    description: '一头鲸穿过最后一束天光。镜头跟随它缓慢下沉，直到海水吞没了所有蓝色。',
    cover: whalefall,
    accent: '#85dbff',
  },
  {
    slug: 'pyre',
    title: 'Pyre',
    name: '日灼',
    medium: 'Art Direction',
    year: '2026',
    description: '沙丘每小时移动几厘米，石碑的影子却走得很快。日落前的荒漠成了一座巨大的日晷。',
    cover: pyre,
    accent: '#ff9169',
  },
  {
    slug: 'bloom',
    title: 'Bloom',
    name: '花相',
    medium: 'Digital Sculpture',
    year: '2025',
    description: '以玻璃重塑兰花。花瓣舒展时，细密的棱线将一束白光拆成上百道绯红的光斑。',
    cover: bloom,
    accent: '#ff99c9',
  },
  {
    slug: 'drift',
    title: 'Drift',
    name: '失速',
    medium: 'Visual Identity',
    year: '2025',
    description: '在黑白之间寻找速度的形状。车轮划出弧线，扬起的尘雾把短短一次漂移留在画面里。',
    cover: drift,
    accent: '#d4e4f3',
  },
  {
    slug: 'aeris',
    title: 'Aeris',
    name: '云阶',
    medium: 'Spatial Design',
    year: '2024',
    description: '一道悬在云层上的楼梯，一段没有扶手的路。最后一级台阶只够一个人站立。',
    cover: aeris,
    accent: '#ffd6ab',
  },
  {
    slug: 'nocturne',
    title: 'Nocturne',
    name: '夜曲',
    medium: 'Light Installation',
    year: '2024',
    description: '湖面将半圈冷光补成了一个圆。风一吹，倒影碎开，月亮依然悬在圆心。',
    cover: nocturne,
    accent: '#b7a4ff',
  },
]
