import { createFileRoute } from '@tanstack/react-router'
import { MirroredPage } from '../../../components/MirroredPage'
import type { PageData } from '../../../lib/types'
import page from '../../../page-data/subjects-business-studies.json'

export const Route = createFileRoute('/subjects/business-studies/')({
  component: Page,
})

function Page() {
  return <MirroredPage page={page as unknown as PageData} />
}
