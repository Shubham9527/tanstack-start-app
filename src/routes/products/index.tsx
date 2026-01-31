import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { ProductCard } from '@/components/ProductCard'

const fetchProductsFn = createServerFn({ method: 'GET' }).handler(async () => {
  const { getAllProducts } = await import('@/data/products')
  const products = await getAllProducts()
  return products
})

export const Route = createFileRoute('/products/')({
  component: App,
  loader: async () => {
    // This runs on server during SSR AND on client during navigation
    return fetchProductsFn()
  },
})

function App() {
  const products = Route.useLoaderData()

  console.log('--client products--', products)
  return (
    <div className="space-y-12 bg-linear-to-b from-slate-50 via-white to-slate-50 p-6">
      <section className="space-y-4 max-w-6xl mx-auto">
        <Card className="p-6 shadow-md bg-white/80">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <CardHeader className="px-0">
                <p className="text-sm uppercase tracking-wide text-slate-500">
                  StartShop Catalog
                </p>
                <CardTitle className="text-2xl font-semibold">
                  Products built for makers
                </CardTitle>
              </CardHeader>
              <CardDescription className="text-sm text-slate-600">
                Browse a minimal, production-flavoured catalog with TanStack
                Start server functions and typed routes.
              </CardDescription>
            </div>
          </div>
        </Card>
      </section>
      <section className="space-y-4 max-w-6xl mx-auto">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-6">
          {products.map((product, index) => (
            <ProductCard product={product} key={`product-${index}`} />
          ))}
        </div>
      </section>
    </div>
  )
}
