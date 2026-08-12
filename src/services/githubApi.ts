import type { IndexedKnowledge, Repository, RepositoryActivityPoint } from '@/types'
import { indexedKnowledge, repository, repositoryActivity } from '@/data/dummyData'

/**
 * githubApi — GitHub integration contract.
 *
 * FUTURE BACKEND: these functions will call
 *   GET  /api/github/repository
 *   GET  /api/github/activity
 *   POST /api/github/connect
 *   GET  /api/github/indexed
 */

export function getRepository(): Promise<Repository> {
  // TODO: replace with `GET /api/github/repository`.
  return Promise.resolve(repository)
}

export function getRepositoryActivity(): Promise<RepositoryActivityPoint[]> {
  // TODO: replace with `GET /api/github/activity`.
  return Promise.resolve(repositoryActivity)
}

export function getIndexedKnowledge(): Promise<IndexedKnowledge[]> {
  // TODO: replace with `GET /api/github/indexed`.
  return Promise.resolve(indexedKnowledge)
}

export function connectRepository(_repositoryUrl: string): Promise<Repository> {
  // TODO: replace with `POST /api/github/connect` (OAuth flow).
  return Promise.resolve(repository)
}
