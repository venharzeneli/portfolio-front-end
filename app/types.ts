export type Project = {
  id: number
  documentId: string
  title: string
  description: string
  image: string
  url: string
  github?: string
  date: string
  category: string
  featured: boolean
  stack?: string[]
}

export type PostMeta = {
  id: string | number
  slug: string
  title: string
  excerpt: string
  date: string
  body: string
  image: string
}

export type StrapiResponse<T> = {
  data: T[]
}
export type StrapiProject = {
  id: number
  documentId: string
  Title: string
  Description: string
  Image?: {
    url: string
    formats?: {
      thumbnail?: { url: string }
      small?: { url: string }
      medium?: { url: string }
      large?: { url: string }
    }
  }
  Url: string
  GithubRepository?: string
  Date: string
  Category: string
  Feature: boolean
  stack?: string[]
}
export type StrapiPost = {
  id: number
  documentId: string
  title: string
  slug: string
  excerpt: string
  Image?: {
    url: string
    formats?: {
      thumbnail?: { url: string }
      small?: { url: string }
      medium?: { url: string }
      large?: { url: string }
    }
  }
  github?: string
  date: string
  body: string
  stack?: string[]
}
export type Timeline = {
  id: number
  title: string
  type: 'work' | 'education'
  place: string
  period: string
  location: string
  description: string
  date?: string
}
export type StrapiTimeline = {
  id: number
  title: string
  type: 'work' | 'education'
  place: string
  period: string
  location: string
  description: string
  date?: string
}
