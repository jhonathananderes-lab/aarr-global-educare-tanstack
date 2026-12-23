import { createFileRoute } from '@tanstack/react-router'
import { MirroredPage } from '../../components/MirroredPage'
import type { PageData } from '../../lib/types'
import page from '../../page-data/faqs.json'

export const Route = createFileRoute('/faqs/')({
  component: Page,
})

function Page() {
  return <MirroredPage page={page as unknown as PageData} />
}
