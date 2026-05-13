export const revalidate = 0

import { supabase } from '@/lib/supabase'

async function getLatest(table: string) {
  const { data } = await supabase
    .from(table)
    .select('*')
    .order('id', { ascending: false })
    .limit(1)
  return data?.[0] ?? null
}

export default async function Home() {
  const [photo, video, painting, art3d, aiArt] = await Promise.all([
    getLatest('photographs'),
    getLatest('videos'),
    getLatest('paintings'),
    getLatest('art3d'),
    getLatest('ai_art'),
  ])

  const sections = [
    { label: 'Photographs', href: '/photographs', item: photo,    urlField: 'url' },
    { label: 'Videos',      href: '/videos',      item: video,    urlField: 'thumbnail_url' },
    { label: 'Paintings',   href: '/paintings',   item: painting, urlField: 'url' },
    { label: '3D Art',      href: '/3d-art',      item: art3d,    urlField: 'url' },
    { label: 'AI Art',      href: '/ai-art',      item: aiArt,    urlField: 'url' },
  ]

  return (
    <main className="home-main">

      <div className="row row-3">
        {sections.slice(0, 3).map((s) => (
          <a key={s.href} href={s.href} className="card">
            {s.item?.[s.urlField] ? (
              <img className="thumb" src={s.item[s.urlField]} alt={s.label} />
            ) : (
              <div className="thumb-placeholder">
                <svg viewBox="0 0 24 24"><path d="M12 15.2A3.2 3.2 0 1 1 12 8.8a3.2 3.2 0 0 1 0 6.4zm0-8.4a5.2 5.2 0 1 0 0 10.4A5.2 5.2 0 0 0 12 6.8zM9 2L7.17 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3.17L15 2H9z"/></svg>
              </div>
            )}
            <div className="card-bar"><span className="bar-title">{s.label}</span></div>
          </a>
        ))}
      </div>

      <div className="row row-2">
        {sections.slice(3).map((s) => (
          <a key={s.href} href={s.href} className="card">
            {s.item?.[s.urlField] ? (
              <img className="thumb" src={s.item[s.urlField]} alt={s.label} />
            ) : (
              <div className="thumb-placeholder">
                <svg viewBox="0 0 24 24"><path d="M12 2L9.5 9.5 2 12l7.5 2.5L12 22l2.5-7.5L22 12l-7.5-2.5z"/></svg>
              </div>
            )}
            <div className="card-bar"><span className="bar-title">{s.label}</span></div>
          </a>
        ))}
      </div>

    </main>
  )
}