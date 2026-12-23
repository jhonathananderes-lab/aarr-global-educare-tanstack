import { createFileRoute } from '@tanstack/react-router'
import { MirroredPage } from '../../components/MirroredPage'
import type { PageData } from '../../lib/types'
import page from '../../page-data/terms-and-conditions.json'

export const Route = createFileRoute('/terms-and-conditions/')({
  component: Page,
})

function Page() {
  return <MirroredPage page={page as unknown as PageData} />
}
