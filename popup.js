'use strict';
function videoId(raw) {
  try {
    const u = new URL(raw);
    if (!['https:', 'http:'].includes(u.protocol)) return null;
    const host = u.hostname.toLowerCase();
    const parts = u.pathname.split('/').filter(Boolean);
    let id;
    if (host === 'youtu.be') id = parts[0];
    else if (host === 'youtube.com' || host.endsWith('.youtube.com')) {
      if (u.pathname === '/watch') id = u.searchParams.get('v');
      else if (['shorts','live','embed','v'].includes(parts[0])) id = parts[1];
    }
    return /^[A-Za-z0-9_-]{11}$/.test(id || '') ? id : null;
  } catch { return null; }
}
const variants = [['maxresdefault',1280,720],['sddefault',640,480],['hqdefault',480,360],['mqdefault',320,180],['default',120,90]];
async function bestThumbnail(id) {
  for (const [name,minWidth,minHeight] of variants) {
    const url = `https://i.ytimg.com/vi/${id}/${name}.jpg`;
    try {
      const response = await fetch(url,{signal:AbortSignal.timeout(5000),credentials:'omit',referrerPolicy:'no-referrer'});
      if (!response.ok) continue;
      const blob = await response.blob();
      if (!blob.type.startsWith('image/')) continue;
      const bitmap = await createImageBitmap(blob);
      const {width,height} = bitmap;
      bitmap.close();
      if (width >= minWidth && height >= minHeight) return {blob,url,width,height};
    } catch { /* Try the next available resolution. */ }
  }
  return null;
}
async function init() {
  const status = document.getElementById('status');
  try {
    const [tab] = await chrome.tabs.query({active:true,currentWindow:true});
    const id = videoId(tab?.url);
    if (!id) { status.textContent = 'Open a YouTube video, Short or live stream, then try again.'; return; }
    const image = await bestThumbnail(id);
    if (!image) { status.textContent = 'No thumbnail could be retrieved. Check your connection and try again.'; return; }
    const objectUrl = URL.createObjectURL(image.blob);
    document.getElementById('preview').src = objectUrl;
    document.getElementById('resolution').textContent = `${image.width} × ${image.height} px · JPG`;
    const download = document.getElementById('download');
    download.href = objectUrl;
    download.download = `youtube-${id}-${image.width}x${image.height}.jpg`;
    document.getElementById('original').href = image.url;
    document.getElementById('result').hidden = false;
    status.hidden = true;
  } catch { status.textContent = 'Something went wrong. Reopen the extension to try again.'; }
}
if (typeof document !== 'undefined') document.addEventListener('DOMContentLoaded',init);
if (typeof module !== 'undefined') module.exports = {videoId,bestThumbnail};
