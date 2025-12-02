import {redirect, useLoaderData} from 'react-router';
import type {Route} from './+types/products.$handle';
import {
  getSelectedProductOptions,
  Analytics,
  useOptimisticVariant,
  getProductOptions,
  getAdjacentAndFirstAvailableVariants,
  useSelectedOptionInUrlParam,
} from '@shopify/hydrogen';
import {ProductPrice} from '~/components/ProductPrice';
import {ProductImage} from '~/components/ProductImage';
import {ProductForm} from '~/components/ProductForm';
import {redirectIfHandleIsLocalized} from '~/lib/redirect';

// 1. IMPORT YOUR CUSTOM COMPONENT (Uncomment when you have it)
import { CustomizeProductLayout } from '~/components/CustomizeProductLayout';
import { WithfilterProductLayout } from '~/components/WithfilterProductLayout';
import { WithoutfilterProductLayout } from '~/components/WithoutfilterProductLayout';

export const meta: Route.MetaFunction = ({data}) => {
  return [{title: `Hydrogen | ${data?.product.title ?? ''}`}];
};

export async function loader(args: Route.LoaderArgs) {
  const {context, params, request} = args;
  const {handle} = params;
  const {storefront} = context;

  if (!handle) {
    throw new Error('Expected product handle to be defined');
  }

  // Fetch Product Data
  const [{product}] = await Promise.all([
    storefront.query(PRODUCT_QUERY, {
      variables: {
        handle,
        selectedOptions: getSelectedProductOptions(request),
      },
    }),
  ]);

  if (!product?.id) {
    throw new Response(null, {status: 404});
  }

  return {product};
}

export default function Product() {
  const {product} = useLoaderData<typeof loader>();

  // --- LOGIC START ---
  
  // 1. Get the value from the metafield
  const templateKey = product.template?.value;
  
  // Debugging: Check the console to see what Shopify sends
  console.log('Product Template Key:', templateKey);

  // 2. Check for your custom value
  //如果自定义模板多了可以使用映射方法
  /**
   * const TEMPLATES = {
        'customize': CustomizeProductLayout,
        'preorder': PreorderLayout,
        'flash-sale': FlashSaleLayout,
      };

      const TemplateComponent = TEMPLATES[templateKey];

      if (TemplateComponent) {
        return <TemplateComponent product={product} />;
      }
      if (templateKey?.trim().toLowerCase() === 'customize') {
        return (
          <CustomizeProductLayout product={product} />
        );
      }
   */
  
  const TEMPLATES = {
      'customize': CustomizeProductLayout,
      'with-filter': WithfilterProductLayout,
      'without-filter': WithoutfilterProductLayout,
      //'flash-sale': FlashSaleLayout,
    };

    const TemplateComponent = TEMPLATES[templateKey?.trim().toLowerCase()];

    if (TemplateComponent) {
      return <TemplateComponent product={product} />;
    }
  // --- LOGIC END ---  

  // 3. Default Standard Layout
  const selectedVariant = useOptimisticVariant(
    product.selectedOrFirstAvailableVariant,
    getAdjacentAndFirstAvailableVariants(product),
  );
  useSelectedOptionInUrlParam(selectedVariant.selectedOptions);
  const productOptions = getProductOptions({
    ...product,
    selectedOrFirstAvailableVariant: selectedVariant,
  });

  return (
    <div className="product-default-layout p-4">
      <div className="product-grid grid grid-cols-1 md:grid-cols-2 gap-8">
        <ProductImage image={selectedVariant?.image} />
        <div className="product-main">
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <ProductPrice
            price={selectedVariant?.price}
            compareAtPrice={selectedVariant?.compareAtPrice}
          />
          <div className="mt-4">
            <ProductForm
              productOptions={productOptions}
              selectedVariant={selectedVariant}
            />
          </div>
          <div 
            className="mt-8 prose" 
            dangerouslySetInnerHTML={{__html: product.descriptionHtml}} 
          />
        </div>
      </div>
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

// --- GRAPHQL FRAGMENTS & QUERY ---

const PRODUCT_VARIANT_FRAGMENT = `#graphql
  fragment ProductVariant on ProductVariant {
    availableForSale
    compareAtPrice {
      amount
      currencyCode
    }
    id
    image {
      __typename
      id
      url
      altText
      width
      height
    }
    price {
      amount
      currencyCode
    }
    product {
      title
      handle
    }
    selectedOptions {
      name
      value
    }
    sku
    title
    unitPrice {
      amount
      currencyCode
    }
  }
` as const;

const PRODUCT_FRAGMENT = `#graphql
  fragment Product on Product {
    id
    title
    vendor
    handle
    descriptionHtml
    description
    
    # --- FETCH METAFIELD HERE ---
    # Ensure Namespace/Key matches your Shopify Admin > Settings > Custom Data
    template: metafield(namespace: "custom", key: "hydrogen_template") {
      value
    }
    # ----------------------------

    encodedVariantExistence
    encodedVariantAvailability
    options {
      name
      optionValues {
        name
        firstSelectableVariant {
          ...ProductVariant
        }
        swatch {
          color
          image {
            previewImage {
              url
            }
          }
        }
      }
    }
    selectedOrFirstAvailableVariant(selectedOptions: $selectedOptions, ignoreUnknownOptions: true, caseInsensitiveMatch: true) {
      ...ProductVariant
    }
    adjacentVariants (selectedOptions: $selectedOptions) {
      ...ProductVariant
    }
    seo {
      description
      title
    }
  }
  ${PRODUCT_VARIANT_FRAGMENT}
` as const;

const PRODUCT_QUERY = `#graphql
  query Product(
    $country: CountryCode
    $handle: String!
    $language: LanguageCode
    $selectedOptions: [SelectedOptionInput!]!
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      ...Product
    }
  }
  ${PRODUCT_FRAGMENT}
` as const;