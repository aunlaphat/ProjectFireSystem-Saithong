import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { documents } from "@/lib/standards-data"
import { DownloadGatedForm } from "@/components/documents/download-gated-form"

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const document = documents.find((d) => d.id === params.id)

  if (!document) {
    return {
      title: "ไม่พบเอกสาร",
    }
  }

  return {
    title: `ดาวน์โหลด ${document.title}`,
    description: document.description,
  }
}

export default function DownloadDocumentPage({ params }: { params: { id: string } }) {
  const document = documents.find((d) => d.id === params.id)

  if (!document) {
    notFound()
  }

  if (!document.isGated) {
    // Redirect to direct download if not gated
    return null
  }

  return (
    <div className="min-h-screen py-16 bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div className="container max-w-2xl">
        <DownloadGatedForm document={document} />
      </div>
    </div>
  )
}
