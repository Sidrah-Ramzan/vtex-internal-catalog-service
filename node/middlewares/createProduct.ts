import { json } from 'co-body'

export async function createProduct(ctx: Context) {
  const {
    clients: { myClient },
  } = ctx

  try {
    // Ye line co-body use karti hai incoming JSON read karne ke liye
    const body = await json(ctx.req)

    // Validation
    if (!body.Name || !body.BrandId || !body.CategoryId) {
      ctx.status = 400
      ctx.body = { 
        error: 'Required fields missing', 
        details: 'Name, BrandId, and CategoryId are mandatory.' 
      }
      return
    }

    // VTEX API call
    const response = await myClient.createProduct(body)

    ctx.status = 201
    ctx.body = response
  } catch (error: any) {
    ctx.status = error.response?.status || 500
    ctx.body = {
      error: 'Product creation failed',
      details: error.response?.data || error.message,
    }
  }
}