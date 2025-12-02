import {Suspense} from 'react';
import {
  useOptimisticVariant,
  getProductOptions,
  getAdjacentAndFirstAvailableVariants,
  useSelectedOptionInUrlParam,
  Analytics,
} from '@shopify/hydrogen';
import {ProductPrice} from '~/components/ProductPrice';
import {ProductImage} from '~/components/ProductImage';
import {ProductForm} from '~/components/ProductForm';
import type {ProductFragment} from 'storefrontapi.generated';

export function WithoutfilterProductLayout({product}: {product: ProductFragment}) {
  // 1. SETUP HYDROGEN PRODUCT LOGIC
  // This handles switching variants (e.g. Red -> Blue) and updating the URL
  const selectedVariant = useOptimisticVariant(
    product.selectedOrFirstAvailableVariant,
    getAdjacentAndFirstAvailableVariants(product),
  );

  // Update the URL ?variant=123 when the user changes options
  useSelectedOptionInUrlParam(selectedVariant.selectedOptions);

  // Generate the options (Color, Size) for the form
  const productOptions = getProductOptions({
    ...product,
    selectedOrFirstAvailableVariant: selectedVariant,
  });

  const {title, descriptionHtml} = product;

  return (
    <div className="customize-layout w-full">
      {/* 2. CUSTOM HEADER (Unique to this layout) */}
      <div className="w-full bg-gray-900 text-white py-12 px-6 mb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-widest">
          {title}456
        </h1>
        <p className="mt-4 text-gray-400">Exclusive Custom Edition</p>
      </div>

      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* 3. PRODUCT IMAGE (Left Side - Wider) */}
          <div className="lg:col-span-7 bg-white rounded-xl overflow-hidden shadow-sm">
            <ProductImage 
              image={selectedVariant?.image} 
              className="w-full h-auto object-contain max-h-[700px]"
            />
          </div>

          {/* 4. DETAILS & FORM (Right Side) */}
          <div className="lg:col-span-5 space-y-8 sticky top-24 h-max">
            <div className="border-b pb-6">
              <h2 className="text-2xl font-medium mb-2">Configure Your Model</h2>
              <ProductPrice
                price={selectedVariant?.price}
                compareAtPrice={selectedVariant?.compareAtPrice}
                className="text-xl text-gray-700"
              />
            </div>

            {/* Product Options (Color, Size, etc.) */}
            <Suspense fallback={<div>Loading options...</div>}>
              <ProductForm
                productOptions={productOptions}
                selectedVariant={selectedVariant}
              />
            </Suspense>

            {/* Custom "Engraving" UI Example (Static placeholder) */}
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <label className="block text-sm font-bold mb-2 uppercase text-gray-600">
                Custom Engraving (Optional)
              </label>
              <input 
                type="text" 
                placeholder="Enter your name..." 
                className="w-full p-2 border rounded focus:ring-2 focus:ring-black outline-none"
              />
              <p className="text-xs text-gray-500 mt-2">
                + Free customization included with this template.
              </p>
            </div>

            {/* Description Accordion or Block */}
            <div className="pt-6 border-t">
              <h3 className="font-bold mb-4">Product Details</h3>
              <div 
                className="prose prose-sm text-gray-600"
                dangerouslySetInnerHTML={{__html: descriptionHtml}} 
              />
            </div>
          </div>
        </div>
      </div>

      {/* 5. ANALYTICS (Required for Shopify tracking) */}
      <Analytics.ProductView
        data={{
          products: [
            {
              id: product.id,
              title: product.title,
              price: selectedVariant?.price.amount || '0',
              vendor: product.vendor,
              variantId: selectedVariant?.id || '',
              variantTitle: selectedVariant?.title || '',
              quantity: 1,
            },
          ],
        }}
      />
    </div>
  );
}