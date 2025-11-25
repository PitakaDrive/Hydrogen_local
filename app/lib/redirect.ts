import {redirect} from 'react-router';

/**
 * Fix for Hydrogen + React Router:
 * React Router passes request.url as a RELATIVE URL.
 * "new URL('/path')" throws "Invalid URL string".
 * So we MUST provide a BASE URL.
 */
export function redirectIfHandleIsLocalized(
  request: Request,
  ...localizedResources: Array<{
    handle: string;
    data: {handle: string} & unknown;
  }>
) {
  // Always provide a base for relative URLs
  const url = new URL(request.url, 'https://dummy.base');

  let shouldRedirect = false;

  for (const {handle, data} of localizedResources) {
    if (handle !== data.handle) {
      url.pathname = url.pathname.replace(handle, data.handle);
      shouldRedirect = true;
    }
  }

  if (shouldRedirect) {
    // Remove the dummy base before redirecting
    throw redirect(url.pathname + url.search);
  }
}
