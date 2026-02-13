// import type { Context } from '@vtex/api'

export async function getProductsByBrand(ctx: Context) {
  const { clients: { myClient } } = ctx

  const param = ctx.vtex.route.params.brand
  const raw = Array.isArray(param) ? param[0] : param

  if (!raw) {
    ctx.status = 400
    ctx.body = { error: 'Brand identifier is required' }
    return
  }

  try {
    let brandId: number

    // Case 1: Brand ID directly
    if (!isNaN(Number(raw))) {
      brandId = Number(raw)
    } 
    // Case 2: Brand Name
    else {
      const brandName = decodeURIComponent(raw).trim().toLowerCase()
      const brands = await myClient.getBrandList()

      console.log('Brands list from VTEX:', brands) // Debug: Check available keys & names

      const brand = brands.find((b: any) => {
        // VTEX brand objects can have different keys: Name, Text, BrandName
        const name = (b.Name || b.Text || b.BrandName || '').trim().toLowerCase()
        return name === brandName
      })

      if (!brand) {
        ctx.status = 404
        ctx.body = { error: `Brand '${raw}' not found` }
        return
      }

      // Use the brand ID from response (Id or id)
      brandId = Number(brand.Id ?? brand.id)
    }

    // Fetch products by brandId
    const products = await myClient.getProductsByBrandId(brandId)

    ctx.status = 200
    ctx.body = {
      brandId,
      total: products.length,
      products,
    }
  } catch (error: any) {
    console.error('Error fetching products by brand:', error)
    ctx.status = error.response?.status || 500
    ctx.body = {
      error: 'Failed to fetch products by brand',
      details: error.message,
    }
  }
}
