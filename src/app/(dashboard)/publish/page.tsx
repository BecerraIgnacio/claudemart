import { PublishForm } from '@/components/publish-form'

export const metadata = {
  title: 'Publish — Claudemart',
  description: 'Publish your Claude Code agent, skill, plugin, or pack to the marketplace.',
}

export default function PublishPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="text-2xl font-bold mb-2">Publish to Marketplace</h1>
      <p className="text-muted-foreground mb-8">
        Paste a GitHub repository URL and we&apos;ll analyze it to pre-fill your listing.
      </p>
      <PublishForm />
    </main>
  )
}
