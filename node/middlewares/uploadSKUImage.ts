import { json } from 'co-body'

export async function uploadSKUImage(ctx: Context) {
  const {
    clients: { myClient },
    vtex: { route: { params } },
  } = ctx

  const { skuId } = params as { skuId: string }

  const contentType = ctx.headers['content-type'] || ''

  try {
    // PC upload
    if (contentType.includes('multipart/form-data')) {
      const response = await myClient.uploadSkuImageFromPC(
        skuId,
        ctx.req,
        ctx.headers
      )
      ctx.status = 200
      ctx.body = (response as any)?.data || response   // ✅ Safe
      return
    }

    // URL upload
    const body = await json(ctx.req)
    const response = await myClient.uploadSkuImageFromURL(
      skuId,
      body
    )
    ctx.status = 200
    ctx.body = (response as any)?.data || response   // ✅ Safe

  } catch (error: any) {
    console.error(error?.response?.data || error)
    ctx.status = error.response?.status || 500
    ctx.body = {
      error: 'Image failed',
      details: error.response?.data || error.message,
    }
  }
}
