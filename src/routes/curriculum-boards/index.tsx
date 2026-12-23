import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/curriculum-boards/')({
  beforeLoad: () => {
    throw redirect({ to: '/subjects/', replace: true })
  },
})
