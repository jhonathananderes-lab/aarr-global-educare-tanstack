import { createFileRoute } from '@tanstack/react-router'
import { MirroredPage } from '../../../components/MirroredPage'
import type { PageData } from '../../../lib/types'
import page from '../../../page-data/curriculum-cambridge-igcse.json'

export const Route = createFileRoute('/curriculum/cambridge-igcse/')({
  component: Page,
})

function Page() {
  return <MirroredPage page={page as unknown as PageData} />
}
