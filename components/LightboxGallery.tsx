'use client'

import { useState } from 'react'

type Item = {
  id: number
  title: string
  url?: string
  thumbnail_url?: string
  video_url?: string
  description?: string
  [key: string]: any
}

function getYouTubeId(url: string) {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/)
  return match?.[1] ?? null
}

export default function LightboxGallery({
  items,
  urlField = 'url',
}: {
  items: Item[]
  urlField?: string
}) {
  const [selected, setSelected] = useState<Item | null>(null)

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <p>No works added yet.</p>
        <small>Add rows in Supabase to display content here</small>
      </div>
    )
  }

  const isVideo = (item: Item) => !!item.video_url
  const youtubeId = selected?.video_url ? getYouTubeId(selected.video_url) : null

  return (
    <>
      <div className="gallery">
        {items.map((item) => (
          <div
            key={item.id}
            className="gallery-item"
            onClick={() => setSelected(item)}
          >
            <img src={item[urlField]} alt={item.title} />
            {isVideo(item) && (
              <div className="play-button">▶</div>
            )}
            <div className="gallery-caption">{item.title}</div>
          </div>
        ))}
      </div>

      {/* LIGHTBOX */}
      {selected && (
        <div className="lightbox-overlay" onClick={() => setSelected(null)}>
          <div className="lightbox-box" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setSelected(null)}>✕</button>

            {/* VIDEO */}
            {youtubeId ? (
              <div className="lightbox-video">
                <iframe
                  src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1`}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                />
              </div>
            ) : (
              /* IMAGE */
              <img src={selected[urlField]} alt={selected.title} />
            )}

            <div className="lightbox-info">
              <h2>{selected.title}</h2>
              {selected.description && <p>{selected.description}</p>}
            </div>
          </div>
        </div>
      )}
    </>
  )
}