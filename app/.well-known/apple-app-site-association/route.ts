import { NextResponse } from 'next/server'

export function GET() {
  const teamId = (process.env.APPLE_TEAM_ID || '').trim()
  const bundleId = (process.env.IOS_BUNDLE_ID || 'com.ufitgo.app').trim()

  if (!/^[A-Z0-9]{10}$/.test(teamId)) {
    return new NextResponse('Not Found', { status: 404 })
  }

  const appId = `${teamId}.${bundleId}`

  return NextResponse.json(
    {
      applinks: {
        apps: [],
        details: [
          {
            appID: appId,
            appIDs: [appId],
            paths: ['/wefitsave/join', '/wefitsave/join/*', '/pkg/*', '/packages/*', '/account/setup'],
            components: [
              {
                '/': '/wefitsave/join',
                '?': { code: '?*' },
              },
              {
                '/': '/pkg/*',
              },
              {
                '/': '/packages/*',
              },
              {
                '/': '/account/setup',
              },
            ],
          },
        ],
      },
    },
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=300',
      },
    }
  )
}
