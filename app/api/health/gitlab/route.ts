// app/api/health/gitlab/route.ts

import { NextResponse } from 'next/server'

const GITLAB_TOKEN = process.env.GITLAB_TOKEN
const GITLAB_PROJECT_ID = process.env.GITLAB_PROJECT_ID
const GITLAB_API_URL = process.env.GITLAB_API_URL

export async function GET() {
  const start = Date.now()

  try {
    if (!GITLAB_TOKEN || !GITLAB_PROJECT_ID || !GITLAB_API_URL) {
      return NextResponse.json(
        {
          status: 'error',
          service: 'gitlab',
          message: 'Variables GitLab manquantes (GITLAB_TOKEN / GITLAB_PROJECT_ID / GITLAB_API_URL)',
          latency_ms: Date.now() - start,
        },
        { status: 503 }
      )
    }

    const res = await fetch(
      `${GITLAB_API_URL}/projects/${GITLAB_PROJECT_ID}/pipelines?per_page=1&order_by=updated_at`,
      {
        headers: {
          'PRIVATE-TOKEN': GITLAB_TOKEN,
        },
        cache: 'no-store',
      }
    )

    if (!res.ok) {
      return NextResponse.json(
        {
          status: 'error',
          service: 'gitlab',
          message: `GitLab API a répondu avec le code ${res.status}`,
          latency_ms: Date.now() - start,
        },
        { status: 503 }
      )
    }

    const pipelines = await res.json()

    if (!pipelines.length) {
      return NextResponse.json(
        {
          status: 'ok',
          service: 'gitlab',
          message: 'Aucun pipeline trouvé',
          latency_ms: Date.now() - start,
        },
        { status: 200 }
      )
    }

    const latest = pipelines[0]

    return NextResponse.json(
      {
        status: latest.status === 'failed' ? 'error' : 'ok',
        service: 'gitlab',
        message: `Dernier pipeline : ${latest.status}`,
        pipeline: {
          id: latest.id,
          status: latest.status,
          ref: latest.ref,
          sha: latest.sha?.slice(0, 8),
          created_at: latest.created_at,
          updated_at: latest.updated_at,
          web_url: latest.web_url,
        },
        latency_ms: Date.now() - start,
      },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      {
        status: 'error',
        service: 'gitlab',
        message: error instanceof Error ? error.message : 'Erreur réseau GitLab',
        latency_ms: Date.now() - start,
      },
      { status: 503 }
    )
  }
}
