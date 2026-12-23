import { createFileRoute } from '@tanstack/react-router'
import { MirroredPage } from '../../../components/MirroredPage'
import type { PageData } from '../../../lib/types'
import page from '../../../page-data/curriculum-cambridge-as-a-levels.json'

export const Route = createFileRoute('/curriculum/cambridge-as-a-levels/')({
  component: Page,
})

function Page() {
  return <MirroredPage page={page as unknown as PageData} />
}
