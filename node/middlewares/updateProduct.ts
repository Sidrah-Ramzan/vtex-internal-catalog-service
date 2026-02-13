import { json } from 'co-body'

export async function updateProduct(ctx: Context) {
  const { clients: { myClient } } = ctx
  
  // productId hamesha function ke andar hona chahiye taake wo 'ctx' use kar sakay
  // 'as string' lagane se productId ka error bhi khatam ho jayega
  const productId = ctx.vtex.route.params.id as string

  try {
    const body = await json(ctx.req)
    
    // API call to get current product
    const productResponse = await myClient.getProductById(productId)
    
    // SAFETY CHECK: Agar product nahi mila toh error handle karein
    if (!productResponse || productResponse.length === 0) {
      ctx.status = 404
      ctx.body = { error: `Product ID ${productId} database mein nahi mila!` }
      return
    }

    const currentProduct = productResponse[0]

    const updateData = {
      ...currentProduct,
      // Ab aap Postman se jo bhejengi wo apply hoga
      Name: body.Name || currentProduct.productName, 
      IsActive: body.IsActive !== undefined ? body.IsActive : true
    }

    await myClient.updateProduct(productId, updateData)

    ctx.status = 200
    ctx.body = { 
      message: `Product ${productId} updated!`,
      updatedFields: body 
    }
  } catch (error: any) {
    ctx.status = 500
    ctx.body = { error: error.message || "Internal Server Error" }
  }
}