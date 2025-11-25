import {Suspense} from 'react';
import {Await, NavLink} from 'react-router';
import type {FooterQuery, HeaderQuery} from 'storefrontapi.generated';
import { useTranslation } from '~/lib/translations/useTranslation';

export function TransText({ children }: { children: string }) {
  const { auto } = useTranslation();
  return <>{auto(children)}</>;
}

interface FooterProps {
  footer: Promise<FooterQuery | null>;
  header: HeaderQuery;
  publicStoreDomain: string;
}

export function Footer({
  footer: footerPromise,
  header,
  publicStoreDomain,
}: FooterProps) {
  return (
    <Suspense>
      <Await resolve={footerPromise}>
        {(footer) => (
          <footer className="footer">
            {footer?.menu && header.shop.primaryDomain?.url && (
              <FooterMenu
                menu={footer.menu}
                primaryDomainUrl={header.shop.primaryDomain.url}
                publicStoreDomain={publicStoreDomain}
              />
            )}
          </footer>
        )}
      </Await>
    </Suspense>
  );
}

function FooterMenu({
  menu,
  primaryDomainUrl,
  publicStoreDomain,
}: {
  menu: FooterQuery['menu'];
  primaryDomainUrl: FooterProps['header']['shop']['primaryDomain']['url'];
  publicStoreDomain: string;
}) {
  const items = (menu || FALLBACK_FOOTER_MENU).items;

  return (
    <nav className="footer-menu" role="navigation">
      {/* 遍历 L1 菜单项 (例如 "About Us", "Program") */}
      {items.map((item) => {
        if (!item.url) return null;

        // --- L1 菜单项的链接逻辑 (列标题) ---
        const l1Url =
          item.url.includes('myshopify.com') ||
          item.url.includes(publicStoreDomain) ||
          item.url.includes(primaryDomainUrl)
            ? new URL(item.url).pathname
            : item.url;
        const l1IsExternal = !l1Url.startsWith('/');
        const L1Link = l1IsExternal ? (
          <a
            href={l1Url}
            key={item.id}
            rel="noopener noreferrer"
            target="_blank"
          >
            <TransText>{item.title}</TransText>
          </a>
        ) : (
          <NavLink
            end
            key={item.id}
            prefetch="intent"
            style={activeLinkStyle}
            to={l1Url}
          >
            <TransText>{item.title}</TransText>
          </NavLink>
        );
        // --- L1 逻辑结束 ---

        return (
          // 每个 L1 项都是一个"列"
          <div key={item.id} className="footer-column">
            {/* L1 链接作为列的标题 */}
            <h3 className="footer-column-title">{L1Link}</h3>

            {/* 检查并遍历 L2 菜单项 (子菜单) */}
            {item.items && item.items.length > 0 && (
              <ul className="footer-submenu">
                {item.items.map((subItem) => {
                  if (!subItem.url) return null;

                  // --- L2 菜单项的链接逻辑 ---
                  const l2Url =
                    subItem.url.includes('myshopify.com') ||
                    subItem.url.includes(publicStoreDomain) ||
                    subItem.url.includes(primaryDomainUrl)
                      ? new URL(subItem.url).pathname
                      : subItem.url;
                  const l2IsExternal = !l2Url.startsWith('/');
                  // --- L2 逻辑结束 ---

                  return (
                    <li key={subItem.id}>
                      {l2IsExternal ? (
                        <a
                          href={l2Url}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          <TransText>{subItem.title}</TransText>
                        </a>
                      ) : (
                        <NavLink
                          end
                          prefetch="intent"
                          style={activeLinkStyle} // 你可以为子菜单定义不同的样式
                          to={l2Url}
                        >
                          <TransText>{subItem.title}</TransText>
                        </NavLink>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </nav>
  );
}

const FALLBACK_FOOTER_MENU = {
  id: 'gid://shopify/Menu/199655620664',
  items: [
    {
      id: 'gid://shopify/MenuItem/461633060920',
      resourceId: 'gid://shopify/ShopPolicy/23358046264',
      tags: [],
      title: 'Privacy Policy',
      type: 'SHOP_POLICY',
      url: '/policies/privacy-policy',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461633093688',
      resourceId: 'gid://shopify/ShopPolicy/23358013496',
      tags: [],
      title: 'Refund Policy',
      type: 'SHOP_POLICY',
      url: '/policies/refund-policy',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461633126456',
      resourceId: 'gid://shopify/ShopPolicy/23358111800',
      tags: [],
      title: 'Shipping Policy',
      type: 'SHOP_POLICY',
      url: '/policies/shipping-policy',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461633159224',
      resourceId: 'gid://shopify/ShopPolicy/23358079032',
      tags: [],
      title: 'Terms of Service',
      type: 'SHOP_POLICY',
      url: '/policies/terms-of-service',
      items: [],
    },
  ],
};

function activeLinkStyle({
  isActive,
  isPending,
}: {
  isActive: boolean;
  isPending: boolean;
}) {
  return {
    fontWeight: isActive ? 'bold' : undefined,
    color: isPending ? 'grey' : 'white',
  };
}
