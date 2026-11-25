import { info, icons } from '@iconify-json/mingcute'
import fs from 'node:fs'

type IconifyCollection = {
  prefix: string
  name: string
  total: number
  samples: string[]
  icons: string[]
}

const filteredIcons: string[] = Object.keys(icons.icons).filter((i) => i.endsWith('-fill'))

const collections: IconifyCollection = {
  prefix: icons.prefix,
  name: info.name,
  total: filteredIcons.length,
  samples: info.samples || [],
  icons: filteredIcons,
}

fs.writeFileSync('public/icons.json', JSON.stringify(collections) + '\n', 'utf-8')
