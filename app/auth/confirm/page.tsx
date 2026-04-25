import ConfirmClient from './ConfirmClient'
import { Suspense } from 'react'

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ConfirmClient />
    </Suspense>
  )
}