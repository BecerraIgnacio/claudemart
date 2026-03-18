'use client'

import { useState } from 'react'
import Link from 'next/link'
import { InputField } from '@/components/ui/input'
import { TextareaField } from '@/components/ui/textarea'
import { SimpleSelect } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ITEM_TYPES } from '@/lib/constants/item-types'
import { ALL_TAGS } from '@/lib/constants/tags'
import type { MarketplaceJson } from '@/lib/validators/manifest'

type Step = 'url' | 'review' | 'success'

type FormData = MarketplaceJson & { repo_url: string }

export function PublishForm() {
  const [step, setStep] = useState<Step>('url')
  const [repoUrl, setRepoUrl] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [slug, setSlug] = useState('')
  const [form, setForm] = useState<FormData>({
    name: '',
    type: 'agent',
    description: '',
    short_description: '',
    tags: [],
    install_command: '',
    repo_url: '',
  })

  async function handleAnalyze() {
    if (!repoUrl.trim()) {
      setError('Please enter a GitHub repository URL.')
      return
    }
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/publish/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ repo_url: repoUrl.trim() }),
      })
      const data = await res.json()

      if (!res.ok) {
        setError(data.error ?? 'Analysis failed.')
        return
      }

      const { analysis, owner, repo } = data as {
        analysis: MarketplaceJson
        owner: string
        repo: string
      }

      setForm({
        ...analysis,
        repo_url: `https://github.com/${owner}/${repo}`,
      })
      setStep('review')
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  async function handlePublish() {
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/publish/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()

      if (!res.ok) {
        setError(data.error ?? 'Publish failed.')
        return
      }

      setSlug(data.slug)
      setStep('success')
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function updateField<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function toggleTag(tag: string) {
    setForm((prev) => {
      const tags = prev.tags.includes(tag)
        ? prev.tags.filter((t) => t !== tag)
        : prev.tags.length < 10
          ? [...prev.tags, tag]
          : prev.tags
      return { ...prev, tags }
    })
  }

  if (step === 'success') {
    return (
      <div className="rounded-lg border border-border bg-card p-8 text-center">
        <h2 className="text-xl font-semibold mb-2">Published!</h2>
        <p className="text-muted-foreground mb-6">
          Your item is now live on the marketplace.
        </p>
        <Link
          href={`/items/${slug}`}
          className="inline-flex items-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/80 transition-colors"
        >
          View listing
        </Link>
      </div>
    )
  }

  if (step === 'review') {
    return (
      <div className="space-y-6">
        {error && (
          <p className="text-sm text-destructive">{error}</p>
        )}

        <InputField
          id="name"
          label="Name"
          value={form.name}
          onChange={(e) => updateField('name', e.target.value)}
        />

        <SimpleSelect
          id="type"
          label="Type"
          options={ITEM_TYPES.map((t) => ({ value: t.value, label: t.label }))}
          value={form.type}
          onValueChange={(v) => updateField('type', v as FormData['type'])}
        />

        <InputField
          id="short_description"
          label="Short Description"
          value={form.short_description}
          onChange={(e) => updateField('short_description', e.target.value)}
          maxLength={200}
        />

        <TextareaField
          id="description"
          label="Description"
          value={form.description}
          onChange={(e) => updateField('description', e.target.value)}
          rows={6}
        />

        <div>
          <label className="mb-1.5 block text-sm font-medium">Tags</label>
          <div className="flex flex-wrap gap-1.5">
            {ALL_TAGS.map((tag) => (
              <button key={tag} type="button" onClick={() => toggleTag(tag)}>
                <Badge
                  variant={form.tags.includes(tag) ? 'default' : 'outline'}
                  className="cursor-pointer"
                >
                  {tag}
                </Badge>
              </button>
            ))}
          </div>
          {form.tags.length === 0 && (
            <p className="mt-1.5 text-sm text-muted-foreground">Select at least 1 tag</p>
          )}
        </div>

        <InputField
          id="install_command"
          label="Install Command"
          value={form.install_command}
          onChange={(e) => updateField('install_command', e.target.value)}
        />

        <InputField
          id="repo_url"
          label="Repository URL"
          value={form.repo_url}
          disabled
        />

        <div className="flex items-center gap-3 pt-2">
          <Button onClick={handlePublish} disabled={loading}>
            {loading ? 'Publishing…' : 'Publish'}
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setStep('url')
              setError('')
            }}
          >
            Back
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              setError('')
              handleAnalyze()
            }}
            disabled={loading}
          >
            Re-analyze
          </Button>
        </div>
      </div>
    )
  }

  // Step: url
  return (
    <div className="space-y-4">
      <InputField
        id="repo_url"
        label="GitHub Repository URL"
        placeholder="https://github.com/owner/repo"
        value={repoUrl}
        onChange={(e) => {
          setRepoUrl(e.target.value)
          setError('')
        }}
        error={error || undefined}
      />
      <Button onClick={handleAnalyze} disabled={loading}>
        {loading ? 'Analyzing…' : 'Analyze'}
      </Button>
    </div>
  )
}
