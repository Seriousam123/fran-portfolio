export const revalidate = 0

import { supabase } from '@/lib/supabase'
import LightboxGallery from '@/components/LightboxGallery'

export default async function Videos() {
  const { data: items } = await supabase
    .from('videos')
    .select('*')
    .order('id', { ascending: false })

  return (
    <main className="section-main">
      <div className="section-header">
        <a href="/" className="back-link">← Back</a>
        <h1 className="section-title">Videos</h1>
        <span className="item-count">{items?.length ?? 0} works</span>
      </div>
      <LightboxGallery items={items ?? []} urlField="thumbnail_url" />
    </main>
  )
}