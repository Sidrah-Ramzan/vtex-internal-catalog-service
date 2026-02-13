import { json } from 'co-body'

export async function createSKU(ctx: Context) {
  const { clients: { myClient } } = ctx

  try {
    // Reading the JSON body from the Postman request
    const body = await json(ctx.req)
    
    /**
     * Calling the internal client to create the SKU.
     * We cast the response as 'any' to avoid the "Property Id does not exist" error.
     */
    const response: any = await myClient.createSKU(body)

    // Sending success response back to Postman
    ctx.status = 201
    ctx.body = {
      message: "SKU created successfully!",
      skuId: response.Id, // TypeScript will no longer show an error here
      details: response
    }
  } catch (error: any) {
    // Standard error handling for failed API calls
    ctx.status = error.response?.status || 500
    ctx.body = {
      error: "SKU creation failed",
      details: error.response?.data || error.message
    }
  }
}