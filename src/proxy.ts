import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { validateCustomPageSlug } from '@/lib/custom-pages/slug';
import { createPublicSupabaseClient } from '@/lib/supabase/public';

const SINGLE_ROOT_SEGMENT = /^\/([^/]+)$/;

async function hasPublishedCustomPage(slug: string): Promise<boolean> {
  try {
    const supabase = createPublicSupabaseClient();
    const { data } = await supabase
      .from('custom_pages')
      .select('id')
      .eq('slug', slug)
      .eq('is_published', true)
      .maybeSingle();
    return Boolean(data);
  } catch {
    return false;
  }
}

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isAdminPath = pathname === '/admin' || pathname.startsWith('/admin/');

  // Serve published Custom Pages at `/<slug>` while letting unmatched slugs hit Next.js 404.
  if (!isAdminPath) {
    if (request.method === 'GET' || request.method === 'HEAD') {
      const match = pathname.match(SINGLE_ROOT_SEGMENT);
      const slug = match?.[1];
      if (slug && validateCustomPageSlug(slug).ok && (await hasPublishedCustomPage(slug))) {
        const rewriteUrl = request.nextUrl.clone();
        rewriteUrl.pathname = `/api/custom-pages/${slug}`;
        return NextResponse.rewrite(rewriteUrl);
      }
    }
    return NextResponse.next();
  }

  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    return response;
  }

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isLoginPage = pathname.startsWith('/admin/login');

  if (!user && !isLoginPage) {
    const loginUrl = new URL('/admin/login', request.url);
    return NextResponse.redirect(loginUrl);
  }

  if (user && isLoginPage) {
    const adminUrl = new URL('/admin', request.url);
    return NextResponse.redirect(adminUrl);
  }

  return response;
}

export const config = {
  matcher: ['/admin/:path*', '/((?!_next(?:/|$)|api(?:/|$)|admin(?:/|$)|.*\\..*).*)'],
};
