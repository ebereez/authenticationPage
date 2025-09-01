import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/emailVerfifcation')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/emailVerfifcation"!</div>
}
