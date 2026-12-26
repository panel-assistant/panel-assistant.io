// Answers /go/<topic> with a redirect, takes anonymous comments at /comments, signs editors in
// with GitHub at /oauth/, and hands everything else to the static site.
import { handleWebView } from './webviews.js';
import { handleTour } from './tour.js';
import topics from './topics.json' with { type: 'json' };
import { resolve } from './resolve.js';
import { recordMiss } from './misses.js';
import { handleComment, handleCommentCount } from './comments.js';
import commentConfig from './comments.json' with { type: 'json' };
import { handleEditorAuth } from './editor-auth.js';
import editorConfig from './editor.json' with { type: 'json' };
import { handlePanelImages } from './panel-images.js';
import { SOCIAL_CARD } from '../src/hero/social-card.mjs';
// The build facts come from the published directory, which is what the deploy
// job has in hand; the source copy is not part of a checkout.
import build from '../dist/build.json' with { type: 'json' };
import settings from '../dist/settings-versions.json' with { type: 'json' };

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname.startsWith('/downloads/webview/')) return handleWebView(request, env);
    if (pathname === '/tour.mp4') return handleTour(request, env);
    if (pathname === SOCIAL_CARD.src) {
      // One address, several wordings: each fetch of the link-preview picture gets one at random.
      const pick = SOCIAL_CARD.variants[Math.floor(Math.random() * SOCIAL_CARD.variants.length)];
      const asset = await env.ASSETS.fetch(new Request(new URL(pick, request.url), request));
      const headers = new Headers(asset.headers);
      headers.set('cache-control', 'no-store');
      return new Response(asset.body, { status: asset.status, headers });
    }
    if (pathname === '/comments/count') {
      return handleCommentCount(request, env, commentConfig);
    }
    if (pathname === '/comments') {
      return handleComment(request, env, commentConfig);
    }
    if (pathname.startsWith(`${editorConfig.authBase}/`)) {
      return handleEditorAuth(request, env, editorConfig);
    }

    const images = await handlePanelImages(request, env);
    if (images) return images;

    const hit = resolve(request.url, topics, settings);
    if (!hit) return env.ASSETS.fetch(request);

    if (!hit.known && hit.topic) recordMiss(env.GO_MISSES, hit.missKey ?? hit.topic);
    return new Response(null, {
      status: 302,
      headers: {
        location: hit.location,
        // A topic may be re-pointed at any time, so nothing may remember the answer.
        'cache-control': 'no-store',
        'x-panel-assistant-build': `${build.number ?? 'local'} ${build.sha ?? ''}`.trim(),
      },
    });
  },
};
