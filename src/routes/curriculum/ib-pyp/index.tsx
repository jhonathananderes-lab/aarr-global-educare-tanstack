import { createFileRoute } from '@tanstack/react-router'
import { MirroredPage } from '../../../components/MirroredPage'
import type { PageData } from '../../../lib/types'
import page from '../../../page-data/curriculum-ib-pyp.json'

export const Route = createFileRoute('/curriculum/ib-pyp/')({
  component: Page,
})

function Page() {
  return <MirroredPage page={page as unknown as PageData} />
}
