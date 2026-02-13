// import type { Context } from '@vtex/api'

export async function productHandler(ctx: Context) {
  const { clients: { myClient } } = ctx

  const slug = 'hcl'

  try {
    const data = await myClient.getProductBySlug(slug)
    
    ctx.status = 200
    ctx.body = data
  } catch (error: any) {
    ctx.status = error.response?.status || 500
    ctx.body = { error: 'Failed to fetch product data' }
  }
}
