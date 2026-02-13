import { json } from 'co-body'

export async function updateSKU(ctx: Context) {
  const {
    clients: { myClient },
    vtex: {
      route: { params },
    },
  } = ctx

  const { skuId } = params as { skuId: string }

  try {
    const body = await json(ctx.req)
    
    // Yahan 'any' ka use karein taake function arguments ka error chala jaye
    const response: any = await (myClient as any).updateSKU(skuId, body)

    ctx.status = 200
    ctx.body = {
      message: `SKU ${skuId} updated successfully!`,
      details: response,
    }
  } catch (error: any) {
    ctx.status = error.response?.status || 500
    ctx.body = {
      error: "Update failed",
      details: error.response?.data || error.message,
    }
  }
}