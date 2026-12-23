import { createFileRoute } from '@tanstack/react-router'
import { MirroredPage } from '../../../components/MirroredPage'
import type { PageData } from '../../../lib/types'
import page from '../../../page-data/curriculum-extended-essay-tok.json'

export const Route = createFileRoute('/curriculum/extended-essay-tok/')({
  component: Page,
})

function Page() {
  return <MirroredPage page={page as unknown as PageData} />
}
