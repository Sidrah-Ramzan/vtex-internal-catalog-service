import {
  Service,
  ServiceContext,
  RecorderState,
  ParamsContext,
  method,
} from '@vtex/api'
import { Clients } from './clients'
import { helloMiddleware } from './middlewares/helloMiddleware'
import { productHandler } from './middlewares/productHandler'
import { getProductsByBrand } from './middlewares/getProductsByBrand'
import { createProduct } from './middlewares/createProduct'
import { deleteProduct } from './middlewares/deleteProduct'
import { updateProduct } from './middlewares/updateProduct'
import { createBrand } from './middlewares/createBrand'
import { deleteBrand } from './middlewares/deleteBrand'
import { createSKU } from './middlewares/createSKU'
import { updateSKU } from './middlewares/updateSKU' // Pehla import yahan hai
import { uploadSKUImage } from './middlewares/uploadSKUImage'

// Global context for TypeScript
declare global {
  type Context = ServiceContext<Clients, State>

  interface State extends RecorderState {
    code: number
  }
}
// Service definition
export default new Service<Clients, State, ParamsContext>({
  clients: {
    implementation: Clients,
    options: {
      default: {
        retries: 2,
        timeout: 10000,
      },
    },
  },
  routes: {
    hello: method({
      GET: [helloMiddleware],
    }),
    product: method({
      GET: [productHandler],
    }),
    brands: method({
      GET: [getProductsByBrand],
    }),
    createBrand: method({
      POST: [createBrand],
    }),
    createProduct: method({
      POST: [createProduct],
    }),
    deleteProduct: method({
      PUT: [deleteProduct],
    }),
    deleteBrand: method({
      DELETE: [deleteBrand],
      PUT: [deleteBrand],
    }),
    updateProduct: method({
      PUT: [updateProduct],
    }),
    // SKU Routes
    createSKU: method({ 
      POST: [createSKU] 
    }),
    updateSKU: method({
      PUT: [updateSKU],
    }),
    // Image Upload Route - Isay yahan routes ke andar hona chahiye
    uploadSKUImage: method({ 
      POST: [uploadSKUImage] 
    }),
  },
})