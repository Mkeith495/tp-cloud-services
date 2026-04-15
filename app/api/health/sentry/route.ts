import { NextResponse } from 'next/server'

const SENTRY_DSN = process.env.SENTRY_DSN
const SENTRY_ENVIRONMENT = process.env.SENTRY_ENVIRONMENT ?? 'development'

export async function GET() {
  const start = Date.now()

  if (!SENTRY_DSN || !SENTRY_DSN.startsWith('https://')) {
    return NextResponse.json(
      {
        status: 'error',
        service: 'sentry',
        message: 'SENTRY_DSN manquant ou invalide',
        latency_ms: Date.now() - start,
      },
      { status: 503 }
    )
  }

  try {
    const dsnUrl = new URL(SENTRY_DSN)

    const res = await fetch(`https://${dsnUrl.host}/api/0/`, {
      cache: 'no-store',
    })

    const reachable = res.status < 500

    return NextResponse.json(
      {
        status: reachable ? 'ok' : 'error',
        service: 'sentry',
        message: reachable
          ? `Sentry accessible — environnement : ${SENTRY_ENVIRONMENT}`
          : `Sentry injoignable (${res.status})`,
        environment: SENTRY_ENVIRONMENT,
        latency_ms: Date.now() - start,
      },
      { status: reachable ? 200 : 503 }
    )
  } catch (error) {
    return NextResponse.json(
      {
        status: 'error',
        service: 'sentry',
        message: error instanceof Error ? error.message : 'Erreur réseau Sentry',
        latency_ms: Date.now() - start,
      },
      { status: 503 }
    )
  }
}
