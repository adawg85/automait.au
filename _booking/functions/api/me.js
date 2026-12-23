// "This is my browser": Adam opens /api/me once in each browser he uses, and visit.js then drops every ping from it,
// on any preview and any network (an IP list can't follow a phone). /api/me?off=1 undoes it. Only this page sets a
// cookie; previews and businesses never get one. SameSite=None because the pings come from the ss-*.pages.dev sites.
export function onRequestGet({ request }) {
  const off = new URL(request.url).searchParams.has('off');
  const had = /(?:^|;\s*)automait_me=1(?:;|$)/.test(request.headers.get('Cookie') || '');
  const msg = off ? 'This browser counts as a visitor again.'
    : had ? 'This browser is already ignored. Nothing else to do.'
    : 'Done. This browser will not set off preview alerts any more.';
  return new Response('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Site scout</title><body style="font:20px/1.5 system-ui;margin:15vh auto;max-width:26em;padding:0 24px">' + msg + '</body></html>', {
    headers: {
      'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store',
      'Set-Cookie': 'automait_me=1; Path=/api; Max-Age=' + (off ? 0 : 34560000) + '; Secure; HttpOnly; SameSite=None',
    },
  });
}
