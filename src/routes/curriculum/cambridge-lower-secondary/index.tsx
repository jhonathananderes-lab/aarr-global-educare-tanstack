import { createFileRoute } from '@tanstack/react-router'
import { MirroredPage } from '../../../components/MirroredPage'
import type { PageData } from '../../../lib/types'
import page from '../../../page-data/curriculum-cambridge-lower-secondary.json'

export const Route = createFileRoute('/curriculum/cambridge-lower-secondary/')({
  component: Page,
})

function Page() {
  return <MirroredPage page={page as unknown as PageData} />
}
