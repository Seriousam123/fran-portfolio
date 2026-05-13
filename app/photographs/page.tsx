export const revalidate = 0

import { supabase } from '@/lib/supabase'
import LightboxGallery from '@/components/LightboxGallery'

export default async function Photographs() {
  const { data: photos } = await supabase
    .from('photographs')
    .select('*')
    .order('id', { ascending: false })

  return (
    <main className="section-main">
      <div className="section-header">
        <a href="/" className="back-link">← Back</a>
        <h1 className="section-title">Photographs</h1>
        <span className="item-count">{photos?.length ?? 0} works</span>
      </div>
      <LightboxGallery items={photos ?? []} urlField="url" />
    </main>
  )
}