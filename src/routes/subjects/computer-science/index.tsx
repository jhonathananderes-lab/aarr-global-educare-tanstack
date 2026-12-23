import { createFileRoute } from '@tanstack/react-router'
import { MirroredPage } from '../../../components/MirroredPage'
import type { PageData } from '../../../lib/types'
import page from '../../../page-data/subjects-computer-science.json'

export const Route = createFileRoute('/subjects/computer-science/')({
  component: Page,
})

function Page() {
  return <MirroredPage page={page as unknown as PageData} />
}
