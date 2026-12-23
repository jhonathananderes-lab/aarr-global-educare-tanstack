import { createFileRoute } from '@tanstack/react-router'
import { MirroredPage } from '../../components/MirroredPage'
import type { PageData } from '../../lib/types'
import page from '../../page-data/cancellation-refund-policy.json'

export const Route = createFileRoute('/cancellation-refund-policy/')({
  component: Page,
})

function Page() {
  return <MirroredPage page={page as unknown as PageData} />
}
