import { json } from 'co-body'

export async function createBrand(ctx: Context) {
  const { clients: { myClient } } = ctx

  try {
    // Postman se data pakreinn
    const body = await json(ctx.req)

    if (!body.Name) {
      ctx.status = 400
      ctx.body = { error: "Brand Name required !" }
      return
    }

    const brandData = {
      Name: body.Name,
      TextRole: body.Name,
      IsActive: true,
      Title: body.Title || body.Name
    }

    // 'any' use karne se response.Id wala error khatam ho jata hai
    const response: any = await myClient.createBrand(brandData)

    ctx.status = 201 
    ctx.body = {
      message: "Brand create successfully !",
      brandId: response.Id,
      brandName: response.Name
    }
  } catch (error: any) {
    ctx.status = error.response?.status || 500
    ctx.body = { 
      error: "Brand creation faild", 
      details: error.response?.data || error.message 
    }
  }
}