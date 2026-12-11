import { reductoPublicContent } from '@/data/reducto-public-content'

const allowedOrigins = new Set([
  'https://reducto.pages.dev',
  'http://localhost:3000',
  'http://localhost:3001',
])

function corsHeaders(request: Request): Headers {
  const headers = new Headers({
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Cache-Control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=600',
    Vary: 'Origin',
  })
  const origin = request.headers.get('origin')
  if (origin && allowedOrigins.has(origin)) {
    headers.set('Access-Control-Allow-Origin', origin)
  }
  return headers
}

export const GET = async (request: Request) => {
  return Response.json(reductoPublicContent, { headers: corsHeaders(request) })
}

export const OPTIONS = async (request: Request) => {
  return new Response(null, { status: 204, headers: corsHeaders(request) })
}
