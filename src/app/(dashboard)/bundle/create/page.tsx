import { BundleCreateForm } from '@/components/bundle-create-form'

export default function BundleCreatePage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="text-2xl font-bold mb-8">Create a Bundle</h1>
      <BundleCreateForm />
    </main>
  )
}
