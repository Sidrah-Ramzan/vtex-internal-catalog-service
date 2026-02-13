// import type { Context } from '@vtex/api'

export async function helloMiddleware(ctx: Context) {
  const { clients: { myClient } } = ctx

  ctx.status = 200
  ctx.body = {
    message: 'Hello from VTEX Middleware!',
    data: myClient.getSampleData(),
  }
}
