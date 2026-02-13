import { JanusClient, IOContext, InstanceOptions } from '@vtex/api'

export class MyInternalClient extends JanusClient {
  constructor(ctx: IOContext, options?: InstanceOptions) {
    super(ctx, {
      ...options,
      headers: {
        ...options?.headers,
        VtexIdclientAutCookie: ctx.authToken,
      },
    })
  }

  // --- CORE SYSTEM METHODS ---
  public getSampleData = () => ({
    message: 'Hello from VTEX Client',
  })

  // --- GET / SEARCH METHODS ---
  public getProductBySlug = (slug: string) => {
    return this.http.get(`/api/catalog_system/pub/products/search/${slug}/p`)
  }

  public getProductById = (productId: string) => {
    return this.http.get(
      `/api/catalog_system/pub/products/search?fq=productId:${productId}`
    )
  }

  public getBrandList = () => {
    return this.http.get('/api/catalog_system/pvt/brand/list')
  }

  public getProductsByBrandId = (brandId: string | number) => {
    return this.http.get(
      `/api/catalog_system/pub/products/search?fq=B:${brandId}`
    )
  }

  // --- BRAND OPERATIONS ---
  public createBrand = (brandData: any) => {
    return this.http.post('/api/catalog/pvt/brand', brandData)
  }

  public deactivateBrand = async (brandId: string) => {
    const brandList: any[] = await this.http.get(
      '/api/catalog_system/pvt/brand/list'
    )

    const existingBrand = brandList.find(
      (b: any) => b.id.toString() === brandId
    )

    if (!existingBrand) {
      throw new Error('Brand not found in the list')
    }

    return this.http.put(
      `/api/catalog/pvt/brand/${brandId}`,
      {
        Name: existingBrand.name,
        Title: existingBrand.title || existingBrand.name,
        IsActive: false,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          VtexIdclientAutCookie: this.context.authToken,
        },
      }
    )
  }

  // --- PRODUCT OPERATIONS ---
  public createProduct = (product: any) => {
    return this.http.post('/api/catalog/pvt/product', product, {
      headers: {
        'Content-Type': 'application/json',
        VtexIdclientAutCookie: this.context.authToken,
      },
    })
  }

  public updateProduct = (productId: string, productData: any) => {
    return this.http.put(
      `/api/catalog/pvt/product/${productId}`,
      productData,
      {
        headers: {
          'Content-Type': 'application/json',
          VtexIdclientAutCookie: this.context.authToken,
        },
      }
    )
  }

  public deleteProduct = (productId: string, productData: any) => {
    return this.http.put(
      `/api/catalog/pvt/product/${productId}`,
      { ...productData, IsActive: false },
      {
        headers: {
          'Content-Type': 'application/json',
          VtexIdclientAutCookie: this.context.authToken,
        },
      }
    )
  }

  public hardDeleteProduct = (productId: string) => {
    return this.http.delete(`/api/catalog/pvt/product/${productId}`, {
      headers: {
        'Content-Type': 'application/json',
        VtexIdclientAutCookie: this.context.authToken,
      },
    })
  }

  // --- SKU OPERATIONS ---
  public createSKU = (skuData: any) => {
    return this.http.post('/api/catalog/pvt/stockkeepingunit', skuData, {
      headers: {
        'Content-Type': 'application/json',
        VtexIdclientAutCookie: this.context.authToken,
      },
    })
  }

  public updateSKU = (skuId: string, skuData: any) => {
    return this.http.put(
      `/api/catalog/pvt/stockkeepingunit/${skuId}`,
      skuData
    )
  }

  // ================================
  // SKU IMAGE UPLOAD
  // ================================

  // PC se image upload (multipart/form-data)
  public uploadSkuImageFromPC(
    skuId: string,
    req: NodeJS.ReadableStream,
    headers: any
  ) {
    return this.http.postRaw(
      `/api/catalog/pvt/stockkeepingunit/${skuId}/file`,
      req,
      {
        headers: {
          'Content-Type': headers['content-type'] || headers['Content-Type'],
          VtexIdclientAutCookie: this.context.authToken,
        },
      }
    )
  }

  // URL se image upload (JSON)
  public uploadSkuImageFromURL(
    skuId: string,
    body: {
      Url: string
      Name?: string
      Label?: string
      IsMain?: boolean
    }
  ) {
    return this.http.post(
      `/api/catalog/pvt/stockkeepingunit/${skuId}/file`,
      body,
      {
        headers: {
          'Content-Type': 'application/json',
          VtexIdclientAutCookie: this.context.authToken,
        },
      }
    )
  }
}
