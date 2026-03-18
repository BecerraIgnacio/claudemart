import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { createServerSupabaseClient } from "@/lib/supabase/server"
import { getBundleBySlug } from "@/lib/supabase/queries/bundles"
import { BundleDetail } from "@/components/bundle-detail"

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const client = await createServerSupabaseClient()
  const bundle = await getBundleBySlug(client, slug)

  if (!bundle) {
    return { title: "Bundle not found — Claudemart" }
  }

  return {
    title: `${bundle.name} — Claudemart`,
    description: bundle.description,
  }
}

export default async function BundleDetailPage({ params }: Props) {
  const { slug } = await params
  const client = await createServerSupabaseClient()
  const bundle = await getBundleBySlug(client, slug)

  if (!bundle) notFound()

  return <BundleDetail bundle={bundle} />
}
