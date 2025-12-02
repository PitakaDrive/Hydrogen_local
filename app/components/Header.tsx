// app/components/Header.tsx

import {Suspense, useState, Fragment} from 'react'; // 确保导入 Fragment
import {Await, NavLink, useAsyncValue, Link} from 'react-router';
import {
  type CartViewPayload,
  useAnalytics,
  useOptimisticCart,
} from '@shopify/hydrogen';
import type {
  HeaderQuery,
  CartApiQueryFragment,
  MenuQuery,
} from 'storefrontapi.generated';
import {useAside} from '~/components/Aside';
import { useTranslation } from '~/lib/translations/useTranslation';

export function TransText({ children }: { children: string }) {
  const { auto } = useTranslation();
  return <>{auto(children)}</>;
}

interface HeaderProps {
  header: HeaderQuery & {
    submenus?: Record<string, MenuQuery['menu']>;
  };
  cart: Promise<CartApiQueryFragment | null>;
  isLoggedIn: Promise<boolean>;
  publicStoreDomain: string;
}

type Viewport = 'desktop' | 'mobile';

export function Header({
  header,
  isLoggedIn,
  cart,
  publicStoreDomain,
}: HeaderProps) {
  const {shop, menu, submenus} = header;
  return (
    <header className="header relative">
      <NavLink prefetch="intent" to="/" style={activeLinkStyle} end>
        <strong>{shop.name}</strong>
      </NavLink>
      <HeaderMenu
        menu={menu}
        submenus={submenus}
        viewport="desktop"
        primaryDomainUrl={header.shop.primaryDomain.url}
        publicStoreDomain={publicStoreDomain}
      />
      <HeaderCtas isLoggedIn={isLoggedIn} cart={cart} />
    </header>
  );
}

export function HeaderMenu({
  menu,
  submenus,
  primaryDomainUrl,
  viewport,
  publicStoreDomain,
}: {
  menu: HeaderProps['header']['menu'];
  submenus: HeaderProps['header']['submenus'];
  primaryDomainUrl: HeaderProps['header']['shop']['primaryDomain']['url'];
  viewport: Viewport;
  publicStoreDomain: HeaderProps['publicStoreDomain'];
}) {
  const className = `header-menu-${viewport}`;
  const {close} = useAside();

  // --- 移动端菜单逻辑 (保持不变) ---
  if (viewport === 'mobile') {
    // (你现有的 mobile nav 逻辑应该在这里)
    // 确保它也被正确传递了 submenus
    return (
      <nav className={className} role="navigation">
        {viewport === 'mobile' && (
          <NavLink
            end
            onClick={close}
            prefetch="intent"
            style={activeLinkStyle}
            to="/"
          >
            Home
          </NavLink>
        )}
        {(menu || FALLBACK_HEADER_MENU).items.map((item) => {
          if (!item.url) return null;
          // Handle absolute URLs from Shopify properly for all domains.
          const url =
            item.url.includes('myshopify.com') ||
            item.url.includes(publicStoreDomain) ||
            item.url.includes(primaryDomainUrl)
              ? new URL(item.url).pathname
              : item.url;
          return (
            <NavLink
              className="header-menu-item"
              end
              key={item.id}
              onClick={close}
              prefetch="intent"
              style={activeLinkStyle}
              to={url}
            >
              {item.title}
            </NavLink>
          );
        })}
      </nav>
    );
  }

  // --- 桌面端 Mega Menu 逻辑 ---
  return (
    <nav className={className} role="navigation">
      {(menu || FALLBACK_HEADER_MENU).items.map((l1Item) => {
        if (!l1Item.url) return null;

        let handle = null;
        const parts = l1Item.url.split('#');
        if (parts.length > 1) {
          handle = parts[parts.length - 1];
        }

        const megaMenuData = handle ? submenus?.[handle] : null;

        // --- 情况 1：没有子菜单 ---
        if (!megaMenuData) {
          const url =
            l1Item.url.includes('myshopify.com') ||
            l1Item.url.includes(publicStoreDomain) ||
            l1Item.url.includes(primaryDomainUrl)
              ? new URL(l1Item.url).pathname
              : l1Item.url;
          return (
            <NavLink
              className="header-menu-item py-6"
              end
              key={l1Item.id}
              onClick={close}
              prefetch="intent"
              style={activeLinkStyle}
              to={url}
            >
              <TransText>{l1Item.title}</TransText>
            </NavLink>
          );
        }

        // --- 情况 2：有子菜单 ---
        return (
          <div key={l1Item.id} className="header-menu-item group py-6">
            <span className="cursor-default"><TransText>{l1Item.title}</TransText></span>
            <MegaMenuDropdown
              menu={megaMenuData}
              l1ItemTitle={l1Item.title}
              primaryDomainUrl={primaryDomainUrl}
              publicStoreDomain={publicStoreDomain}
            />
          </div>
        );
      })}
    </nav>
  );
}

// 占位符函数 - 你需要实现这个逻辑
function getImageUrl(item: { title: string; url: string }, type: string) {
  // 你需要在这里复制 liquid 中的复杂逻辑
  // 暂时返回一个占位符
  return `https://via.placeholder.com/196x196?text=${encodeURIComponent(
    item.title,
  )}`;
}

// Helper to normalize Shopify URLs
const normalizeUrl = (
  url: string,
  primaryDomainUrl: string,
  publicStoreDomain: string,
) => {
  if (url.startsWith('http')) { // More robust check for absolute URLs
  if (
    url.includes('myshopify.com') ||
    url.includes(publicStoreDomain) ||
    url.includes(primaryDomainUrl)
  ) {
    return new URL(url).pathname;
  }
  return url;
  }
};

// --- MegaMenuDropdown (已更新 TransText) ---
function MegaMenuDropdown({
  menu,
  l1ItemTitle,
  primaryDomainUrl,
  publicStoreDomain,
}: {
  menu: MenuQuery['menu'];
  l1ItemTitle: string;
  primaryDomainUrl: string;
  publicStoreDomain: string;
}) {
  if (!menu?.items) return null;
  const l2Items = menu.items; // L2 菜单项

  const [activeL2Handle, setActiveL2Handle] = useState(
    l2Items[0]?.title.toLowerCase().replace(/ /g, '-') || '',
  );

  return (
    <div
      className="mega-menu-dropdown hidden group-hover:block 
                 absolute top-full left-0 right-0
                 w-screen max-w-6xl p-8 bg-white shadow-lg border-t border-gray-200"
      style={{
        maxWidth: 'calc(100vw - 20px)',
      }}
    >
      {/* 模仿 liquid 的 grid 结构 */}
      <ul className="mega-menu__list grid grid-cols-7 gap-8">
        {/* L2 导航列 (模仿 col-span-1) */}
        <li className="col-span-2 space-y-4">
          {l2Items.map((l2Item) => {
            const l2Handle = l2Item.title.toLowerCase().replace(/ /g, '-');
            const hasArrow =
              l2Item.title === 'By Style' && l1ItemTitle === 'Phone Cases';

            return (
              <div
                key={l2Item.id}
                className="childlink-nav"
                onMouseEnter={() => setActiveL2Handle(l2Handle)}
              >
                <a
                  href="javascript:;"
                  className={`mega-menu__link font-normal flex items-center justify-between ${
                    activeL2Handle === l2Handle ? 'font-bold' : ''
                  }`}
                >
                  {/* ✅ L2 Title Translated */}
                  <TransText>{l2Item.title}</TransText>
                  {/* liquid SVG 箭头 */}
                  {hasArrow && (
                    <svg
                      fill="none"
                      width="12"
                      height="6"
                      viewBox="0 0 12 6"
                      className="block w-3"
                    >
                      <path
                        d="M1.311826,0.609375L6.0042,4.359645L10.68715,0.609669477L11.3122,1.390244L6.00481,5.640265L0.6875,1.390539L1.311826,0.609375Z"
                        fill="black"
                      />
                    </svg>
                  )}
                </a>
              </div>
            );
          })}
        </li>

        {/* L3-L4 内容列 (模仿 col-span-6) */}
        <li className="mega-submenu__list col-span-5">
          {/* 渲染所有 L2 的内容面板 */}
          {l2Items.map((l2Item) => {
            const l2Handle = l2Item.title.toLowerCase().replace(/ /g, '-');
            const l3Items = l2Item.items || [];

            return (
              // 根据 active handle 显示或隐藏
              <div
                key={l2Item.id}
                className={`childlink-list-panel ${
                  activeL2Handle === l2Handle ? 'block' : 'hidden'
                }`}
              >
                {/* --- 逻辑复刻 --- */}

                {/* 逻辑 1: "By Style" (L4 图片) */}
                {l2Item.title === 'By Style' && l1ItemTitle === 'Phone Cases' ? (
                  <div className="grid grid-cols-4 gap-x-2.5 gap-y-4">
                    {l3Items.map((l3Item) => (
                      <Fragment key={l3Item.id}>
                        {l3Item.items?.map((l4Item) => (
                          <div
                            key={l4Item.id}
                            className="w-full h-full flex flex-col space-y-2.5"
                          >
                            <div className="aspect-w-1 aspect-h-1">
                              <Link
                                to={normalizeUrl(
                                  l4Item.url,
                                  primaryDomainUrl,
                                  publicStoreDomain,
                                )}
                                className="block w-full h-full bg-gray-100"
                              >
                                <img
                                  src={getImageUrl(l4Item, 'greatgrandchild')}
                                  alt={l4Item.title}
                                  className="block w-full h-full object-contain"
                                />
                              </Link>
                            </div>
                            <Link
                              to={normalizeUrl(
                                l4Item.url,
                                primaryDomainUrl,
                                publicStoreDomain,
                              )}
                              className="block flex-shrink-0"
                            >
                              {/* ✅ L4 Title Translated */}
                              <span className="block"><TransText>{l4Item.title}</TransText></span>
                            </Link>
                          </div>
                        ))}
                      </Fragment>
                    ))}
                  </div>
                ) : /* 逻辑 2: "By Devices" (L4 文本列表) */
                l2Item.title === 'By Devices' ? (
                  <div className="grid grid-cols-3 gap-x-2.5">
                    {l3Items.map((l3Item) => (
                      <div key={l3Item.id} className="w-full space-y-6">
                        {/* ✅ L3 Title Translated */}
                        <span className="block text-gray-500">
                          <TransText>{l3Item.title}</TransText>
                        </span>
                        <ul className="list-unstyled space-y-2.5" role="list">
                          {l3Item.items?.map((l4Item) => (
                            <li key={l4Item.id}>
                              <Link
                                to={normalizeUrl(
                                  l4Item.url,
                                  primaryDomainUrl,
                                  publicStoreDomain,
                                )}
                                className="mega-menu__link"
                              >
                                {/* ✅ L4 Title Translated */}
                                <TransText>{l4Item.title}</TransText>
                                {/* NEW/NFC 标签逻辑 */}
                                {[
                                  'AirPods',
                                  'iPhone 17',
                                  'M5',
                                  'iPhone Air',
                                  'iPhone 16 Pro',
                                ].some((t) => l4Item.title.includes(t)) && (
                                  <sup className="font-medium text-orange-500">
                                    {' '}
                                    NEW
                                  </sup>
                                )}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  /* 逻辑 3: 默认布局 (L3 图片) */
                  <div
                    className={`grid ${
                      l2Item.title === 'By Series' &&
                      l1ItemTitle === 'Phone Cases'
                        ? 'grid-cols-3'
                        : 'grid-cols-4'
                    } gap-x-2.5 gap-y-4`}
                  >
                    {l3Items.map((l3Item) => (
                      <div
                        key={l3Item.id}
                        className="w-full h-full flex flex-col space-y-2.5"
                      >
                        <div
                          className={
                            l2Item.title === 'By Series' &&
                            l1ItemTitle === 'Phone Cases'
                              ? 'aspect-w-10 aspect-h-7'
                              : 'aspect-w-1 aspect-h-1'
                          }
                        >
                          <Link
                            to={normalizeUrl(
                              l3Item.url,
                              primaryDomainUrl,
                              publicStoreDomain,
                            )}
                            className="block w-full h-full bg-gray-100"
                          >
                            <img
                              src={getImageUrl(l3Item, 'grandchild')}
                              alt={l3Item.title}
                              className={`block w-full h-full ${
                                l2Item.title === 'By Series' &&
                                l1ItemTitle === 'Phone Cases'
                                  ? 'object-cover'
                                  : 'object-contain'
                              }`}
                            />
                          </Link>
                        </div>
                        <Link
                          to={normalizeUrl(
                            l3Item.url,
                            primaryDomainUrl,
                            publicStoreDomain,
                          )}
                          className="block flex-shrink-0"
                        >
                          {/* ✅ L3 Title Translated */}
                          <span className="block"><TransText>{l3Item.title}</TransText></span>
                          {/* ✅ Subtitles Translated */}
                          {l3Item.title === 'Edge Series' && (
                            <span className="block text-gray-500">
                              <TransText>Ultra-Slim Case</TransText>
                            </span>
                          )}
                          {l3Item.title === 'GuardZ Series' && (
                            <span className="block text-gray-500">
                              <TransText>Style meets protection</TransText>
                            </span>
                          )}
                          {l3Item.title === 'Fun+ Series' && (
                            <span className="block text-gray-500">
                              <TransText>Functionality could be fun!</TransText>
                            </span>
                          )}
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </li>
      </ul>
    </div>
  );
}

//

function HeaderCtas({
  isLoggedIn,
  cart,
}: Pick<HeaderProps, 'isLoggedIn' | 'cart'>) {
  return (
    <nav className="header-ctas" role="navigation">
      <HeaderMenuMobileToggle />
      <NavLink prefetch="intent" to="/account" style={activeLinkStyle}>
        <Suspense fallback="Sign in">
          <Await resolve={isLoggedIn} errorElement="Sign in">
            {(isLoggedIn) => (isLoggedIn ? 'Account' : 'Sign in')}
          </Await>
        </Suspense>
      </NavLink>
      <SearchToggle />
      <CartToggle cart={cart} />
    </nav>
  );
}

function HeaderMenuMobileToggle() {
  const {open} = useAside();
  return (
    <button
      className="header-menu-mobile-toggle reset"
      onClick={() => open('mobile')}
    >
      <h3>☰</h3>
    </button>
  );
}

function SearchToggle() {
  const {open} = useAside();
  return (
    <button className="reset" onClick={() => open('search')}>
      Search
    </button>
  );
}

function CartBadge({count}: {count: number | null}) {
  const {open} = useAside();
  const {publish, shop, cart, prevCart} = useAnalytics();

  return (
    <a
      href="/cart"
      onClick={(e) => {
        e.preventDefault();
        open('cart');
        publish('cart_viewed', {
          cart,
          prevCart,
          shop,
          url: window.location.href || '',
        } as CartViewPayload);
      }}
    >
      Cart {count === null ? <span>&nbsp;</span> : count}
    </a>
  );
}

function CartToggle({cart}: Pick<HeaderProps, 'cart'>) {
  return (
    <Suspense fallback={<CartBadge count={null} />}>
      <Await resolve={cart}>
        <CartBanner />
      </Await>
    </Suspense>
  );
}

function CartBanner() {
  const originalCart = useAsyncValue() as CartApiQueryFragment | null;
  const cart = useOptimisticCart(originalCart);
  return <CartBadge count={cart?.totalQuantity ?? 0} />;
}

const FALLBACK_HEADER_MENU = {
  id: 'gid://shopify/Menu/199655587896',
  items: [
    {
      id: 'gid://shopify/MenuItem/461609500728',
      resourceId: null,
      tags: [],
      title: 'Collections',
      type: 'HTTP',
      url: '/collections',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461609533496',
      resourceId: null,
      tags: [],
      title: 'Blog',
      type: 'HTTP',
      url: '/blogs/journal',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461609566264',
      resourceId: null,
      tags: [],
      title: 'Policies',
      type: 'HTTP',
      url: '/policies',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461609599032',
      resourceId: 'gid://shopify/Page/92591030328',
      tags: [],
      title: 'About',
      type: 'PAGE',
      url: '/pages/about',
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
    color: isPending ? 'grey' : 'black',
  };
}