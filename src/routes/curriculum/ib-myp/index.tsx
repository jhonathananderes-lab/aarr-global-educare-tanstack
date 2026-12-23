import { createFileRoute } from '@tanstack/react-router'
import { MirroredPage } from '../../../components/MirroredPage'
import type { PageData } from '../../../lib/types'
import page from '../../../page-data/curriculum-ib-myp.json'

export const Route = createFileRoute('/curriculum/ib-myp/')({
  component: Page,
})

function Page() {
  return <MirroredPage page={page as unknown as PageData} />
}
