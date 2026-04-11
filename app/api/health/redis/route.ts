// app/api/health/redis/route.ts

import { NextResponse } from 'next/server'
import { getRedisClient } from '@/lib/redis'

export async function GET() {
  const start = Date.now()

  try {
    const redis = getRedisClient()

    if (!redis) {
      return NextResponse.json(
        {
          status: 'error',
          service: 'redis',
          message: 'Redis non configuré (variables UPSTASH manquantes)',
          latency_ms: Date.now() - start,
        },
        { status: 503 }
      )
    }

    await redis.ping()

    return NextResponse.json(
      {
        status: 'ok',
        service: 'redis',
        message: 'Redis opérationnel',
        latency_ms: Date.now() - start,
      },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      {
        status: 'error',
        service: 'redis',
        message: error instanceof Error ? error.message : 'Erreur Redis',
        latency_ms: Date.now() - start,
      },
      { status: 503 }
    )
  }
}
