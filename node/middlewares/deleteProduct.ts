export async function deleteProduct(ctx: Context) {
  const { clients: { myClient } } = ctx
  const productId = ctx.vtex.route.params.id as string

  try {
    // 1. Pehle us Product ki asli details mangwayein
    const productResponse = await myClient.getProductById(productId)
    
    // VTEX search hamesha array return karta hai
    const product = productResponse[0] 

    if (!product) {
      ctx.status = 404
      ctx.body = { error: `Product ${productId} not found` }
      return
    }

    // 2. Usi product ka apna Name aur IDs bhej kar deactivate karein
    await myClient.deleteProduct(productId, {
      Name: product.productName,   // Ab ye ID 12 ka apna naam bhejega
      CategoryId: product.categoryId,
      BrandId: product.brandId,
    })
    
    ctx.status = 200
    ctx.body = { 
      message: `Product ${productId} (${product.productName}) deactivated successfully.` 
    }
  } catch (error: any) {
    ctx.status = error.response?.status || 500
    ctx.body = { 
      error: 'Operation failed', 
      details: error.response?.data || error.message 
    }
  }
}