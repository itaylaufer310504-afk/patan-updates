// GitHub Pages ignores a _headers file, and a meta Content-Security-Policy
// cannot set frame-ancestors. This script is the fallback: if another site
// frames the phone app, leave that frame.
if (window.top !== window.self) {
  try {
    window.top.location.replace(window.location.href)
  } catch {
    document.documentElement.replaceChildren()
  }
}
