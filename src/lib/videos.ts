/**
 * The explainer videos, read at build time from src/data/videos.json. That file is the
 * manifest of the upload package in coltivio/video-projects/upload/, copied as is; the
 * videos and posters themselves live in the public Supabase Storage bucket `videos`,
 * never in this repository.
 *
 * Titles, descriptions and files are keyed by language. Only German exists so far, so
 * every other locale falls back to it, the same way getTranslations falls back to `de`.
 */
import manifest from '@/data/videos.json'

type Localized = Partial<Record<string, string>>

interface VideoFile {
  video: string
  poster: string
  bytes: number
  subtitles: string
}

interface ManifestTopic {
  id: string
  order: number
  title: Localized
  description: Localized
}

interface ManifestVideo {
  id: string
  code: string
  kind: string
  topic: string | null
  order: number
  status: string
  duration: number
  width: number
  height: number
  title: Localized
  description: Localized
  files: Partial<Record<string, VideoFile>>
}

export interface Video {
  id: string
  title: string
  description: string
  duration: number
  width: number
  height: number
  videoUrl: string
  posterUrl: string
  /** The language the video itself speaks, which differs from the page when it fell back. */
  lang: string
}

export interface VideoTopic {
  id: string
  title: string
  description: string
  videos: Video[]
}

const FALLBACK = 'de'

function pick(value: Localized, lang: string): string {
  return value[lang] ?? value[FALLBACK] ?? ''
}

export function videoTopics(lang: string): VideoTopic[] {
  const topics = manifest.topics as ManifestTopic[]
  const videos = (manifest.videos as ManifestVideo[]).filter((v) => v.kind === 'explainer' && v.status === 'approved')

  // A video in an unknown topic would silently drop off the page.
  const topicIds = new Set(topics.map((t) => t.id))
  for (const v of videos) {
    if (!v.topic || !topicIds.has(v.topic)) throw new Error(`videos.json: video ${v.id} has unknown topic ${v.topic}`)
  }

  return [...topics]
    .sort((a, b) => a.order - b.order)
    .map((topic) => ({
      id: topic.id,
      title: pick(topic.title, lang),
      description: pick(topic.description, lang),
      videos: videos
        .filter((v) => v.topic === topic.id)
        .sort((a, b) => a.order - b.order)
        .map((v) => {
          const fileLang = v.files[lang] ? lang : FALLBACK
          const file = v.files[fileLang]
          if (!file) throw new Error(`videos.json: video ${v.id} has no ${FALLBACK} file`)
          return {
            id: v.id,
            title: pick(v.title, lang),
            description: pick(v.description, lang),
            duration: v.duration,
            width: v.width,
            height: v.height,
            videoUrl: manifest.baseUrl + file.video,
            posterUrl: manifest.baseUrl + file.poster,
            lang: fileLang,
          }
        }),
    }))
    .filter((topic) => topic.videos.length > 0)
}

/** 37.7 becomes "0:38". */
export function formatDuration(seconds: number): string {
  const total = Math.round(seconds)
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`
}
