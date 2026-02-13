export async function deleteBrand(ctx: Context) {
  const {
    clients: { myClient },
    vtex: {
      route: { params },
    },
  } = ctx

  // Extract the brandId from the URL parameters
  const brandId = params.brandId as string

  try {
    /** * Logic to deactivate a brand:
     * Instead of a permanent hard delete, we update the brand status to 'Inactive'.
     * We call the deactivateBrand method from our internal client.
     */
    const response: any = await myClient.deactivateBrand(brandId)

    // Return success status and the deactivation message
    ctx.status = 200
    ctx.body = {
      message: `Brand ID ${brandId} successfully deactivated!`,
      details: response
    }
  } catch (error: any) {
    // Handle errors from the VTEX API or the internal client
    ctx.status = error.response?.status || 500
    ctx.body = {
      error: "Brand deactivation failed",
      details: error.response?.data || error.message
    }
  }
}