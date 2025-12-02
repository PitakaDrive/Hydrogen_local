import {redirect, useLoaderData} from 'react-router';
import type {Route} from './+types/collections.$handle';
import {getPaginationVariables, Analytics} from '@shopify/hydrogen';
import {PaginatedResourceSection} from '~/components/PaginatedResourceSection';
import {redirectIfHandleIsLocalized} from '~/lib/redirect';
import {ProductItem} from '~/components/ProductItem';
import type {ProductItemFragment} from 'storefrontapi.generated';

import { CollectionWithFilters, COLLECTION_WITH_FILTERS_FRAGMENT } from '~/components/CollectionWithFilters';
import { CollectionWithoutFilters, COLLECTION_WITHOUT_FILTERS_FRAGMENT } from '~/components/CollectionWithoutFilters';

export const meta: Route.MetaFunction = ({data}) => {
  return [{title: `Hydrogen | ${data?.collection.title ?? ''} Collection`}];
};

export async function loader(args: Route.LoaderArgs) {
  const deferredData = loadDeferredData(args);
  const criticalData = await loadCriticalData(args);
  return {...deferredData, ...criticalData};
}

async function loadCriticalData({context, params, request}: Route.LoaderArgs) {
  const {handle} = params;
  const {storefront} = context;
  const paginationVariables = getPaginationVariables(request, {
    pageBy: 8,
  });

  if (!handle) {
    throw redirect('/collections');
  }

  try {
    const [{collection}] = await Promise.all([
      storefront.query(COLLECTION_QUERY, {
        variables: {handle, ...paginationVariables},
      }),
    ]);

    if (!collection) {
      throw new Response(`Collection ${handle} not found`, {
        status: 404,
      });
    }

    redirectIfHandleIsLocalized(request, {handle, data: collection});

    return {
      collection,
    };
  } catch (error) {
    console.error('GraphQL Error:', error);
    throw error;
  }
}

function loadDeferredData({context}: Route.LoaderArgs) {
  return {};
}

export default function Collection() {
  const {collection} = useLoaderData<typeof loader>();

  // EXTENSIVE DEBUG: Log everything about the collection
  console.log('=== FULL COLLECTION DATA ===');
  console.log('Collection Handle:', collection.handle);
  console.log('Template metafield:', collection.template);
  console.log('Template value:', collection.template?.value);
  
  // Try to get template from reference if it exists
  let templateKey = null;
  
  if (collection.template?.reference?.fields) {
    // If it's a metaobject reference
    const templateField = collection.template.reference.fields.find(
      (f: any) => f.key === 'value'
    );
    templateKey = templateField?.value;
    console.log('Template from metaobject reference:', templateKey);
  } else if (collection.template?.value) {
    // If it's a direct value
    templateKey = collection.template.value;
    
    // Try parsing if it looks like JSON (rare for single line text, but possible)
    if (typeof templateKey === 'string' && templateKey.startsWith('{')) {
      try {
        const parsed = JSON.parse(templateKey);
        templateKey = parsed.value || parsed;
      } catch (e) {
        console.error('Failed to parse template JSON:', e);
      }
    }
    console.log('Template from direct value:', templateKey);
  }

  console.log('=== FINAL TEMPLATE KEY ===:', templateKey);
  console.log('=== COMPARISON ===');
  console.log('templateKey === "with-filters":', templateKey === 'with-filters');

  // Check if this collection should use the custom filter layout
  if (templateKey === 'with-filters') {
    console.log('✅ RENDERING CUSTOM FILTER LAYOUT');
    return <CollectionWithFilters collection={collection as any} />; 
  }
  if (templateKey === 'without-filters') {
    console.log('✅ RENDERING CUSTOM OUT FILTER LAYOUT');
    return <CollectionWithoutFilters collection={collection as any} />; 
  }
  
  console.log('❌ RENDERING DEFAULT LAYOUT');

  // Default layout
  return (
    <div className="collection">
      <h1>{collection.title}</h1>
      <p className="collection-description">{collection.description}</p>
      <PaginatedResourceSection<ProductItemFragment>
        connection={collection.products}
        resourcesClassName="products-grid"
      >
        {({node: product, index}) => (
          <ProductItem
            key={product.id}
            product={product}
            loading={index < 8 ? 'eager' : undefined}
          />
        )}
      </PaginatedResourceSection>
      <Analytics.CollectionView
        data={{
          collection: {
            id: collection.id,
            handle: collection.handle,
          },
        }}
      />
    </div>
  );
}

const PRODUCT_ITEM_FRAGMENT = `#graphql
  fragment MoneyProductItem on MoneyV2 {
    amount
    currencyCode
  }
  fragment ProductItem on Product {
    id
    handle
    title
    featuredImage {
      id
      altText
      url
      width
      height
    }
    priceRange {
      minVariantPrice {
        ...MoneyProductItem
      }
      maxVariantPrice {
        ...MoneyProductItem
      }
    }
  }
` as const;

const COLLECTION_QUERY = `#graphql
  ${PRODUCT_ITEM_FRAGMENT}
  ${COLLECTION_WITH_FILTERS_FRAGMENT}
  ${COLLECTION_WITHOUT_FILTERS_FRAGMENT}
  
  query Collection(
    $handle: String!
    $country: CountryCode
    $language: LanguageCode
    $first: Int
    $last: Int
    $startCursor: String
    $endCursor: String
  ) @inContext(country: $country, language: $language) {
    collection(handle: $handle) {
      ...CollectionWithFilters
      ...CollectionWithoutFilters
      
      # 1. We keep this specific fetch because we know the key
      template: metafield(namespace: "custom", key: "hydrogen_template") {
        value
        type
        reference {
          ... on Metaobject {
            id
            type
            fields {
              key
              value
            }
          }
        }
      }
      
      # 2. REMOVED: 'metafields(first: 20)' 
      # Storefront API does not support fetching "all" metafields this way.
      
      products(
        first: $first,
        last: $last,
        before: $startCursor,
        after: $endCursor
      ) {
        nodes {
          ...ProductItem
        }
        pageInfo {
          hasPreviousPage
          hasNextPage
          endCursor
          startCursor
        }
      }
    }
  }
` as const;