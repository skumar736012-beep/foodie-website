
import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        checkout: resolve(__dirname, 'checkout.html'),
        success: resolve(__dirname, 'order-success.html'),
        orders: resolve(__dirname, 'my-orders.html')
      }
    }
  }
})
