import { Link } from 'react-router';
import { Image, Money } from '@shopify/hydrogen';
import type { Collection as CollectionType } from '@shopify/hydrogen/storefront-api-types';

// UPDATED FRAGMENT: Removed 'products' to avoid conflict with main query
//不要忘记修改collection中的object类型
export const COLLECTION_WITH_FILTERS_FRAGMENT = `#graphql
  fragment CollectionWithFilters on Collection {
    id
    handle
    title
    description
    # We REMOVED 'products' here. 
    # The main query in the route file will fetch 'products' for us 
    # using the correct pagination variables.
  }
` as const;

export function CollectionWithFilters({ collection }: { collection: any }) {
  return (
    <div className="collection-filters-layout">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-4">{collection.title}456</h1>
        
        <div className="flex gap-8">
          <aside className="w-1/4 hidden lg:block border-r border-gray-200 pr-4">
            <h3 className="font-bold mb-4">Filters</h3>
            <p className="text-gray-500">Filter UI goes here...</p>
          </aside>

          <div className="flex-1">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {/* This will now use the products fetched by the main route query */}
              {collection.products?.nodes?.map((product: any) => (
                <Link 
                  key={product.id} 
                  to={`/products/${product.handle}`}
                  className="group block"
                >
                  <div className="aspect-square bg-gray-100 mb-2 relative overflow-hidden">
                    {product.featuredImage && (
                      <Image
                        data={product.featuredImage}
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform"
                      />
                    )}
                  </div>
                  <h3 className="font-medium">{product.title}</h3>
                  <Money data={product.priceRange.minVariantPrice} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}