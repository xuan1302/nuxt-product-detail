import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export default defineEventHandler(async (event) => {
  const file = join(process.cwd(), 'fakeDataProduct.json')
  const raw = await readFile(file, 'utf8')
  const data = JSON.parse(raw)
  return data
})

