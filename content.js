// Bing Video to YouTube Redirect
// Watches for YouTube link element and redirects automatically

(function() {
  let observer = null;
  let checkCount = 0;
  const MAX_CHECKS = 50;

  function findYouTubeLink() {
    // Method 1: Look for YouTube links in anchors
    const allLinks = document.querySelectorAll("a");
    for (const link of allLinks) {
      if (link.href && (link.href.includes("youtube.com/watch") || link.href.includes("youtu.be/"))) {
        return link.href;
      }
    }
    
    // Method 2: Look for YouTube in iframes
    const iframes = document.querySelectorAll("iframe");
    for (const iframe of iframes) {
      if (iframe.src && iframe.src.includes("youtube.com")) {
        const match = iframe.src.match(/youtube\.com\/embed\/([^?]+)/);
        if (match) {
          return "https://www.youtube.com/watch?v=" + match[1];
        }
      }
    }
    
    // Method 3: Search page HTML for YouTube URLs
    const html = document.body.innerHTML;
    const ytMatch = html.match(/https?:\/\/(www\.)?youtube\.com\/watch\?[^"'\s<>]+/);
    if (ytMatch) {
      return ytMatch[0].replace(/&amp;/g, "&");
    }
    
    return null;
  }

  function findAndRedirect() {
    checkCount++;
    const ytUrl = findYouTubeLink();
    if (ytUrl) {
      if (observer) observer.disconnect();
      window.location.href = ytUrl;
      return true;
    }
    
    if (checkCount >= MAX_CHECKS) {
      if (observer) observer.disconnect();
    }
    return false;
  }

  // Try immediately in case element already exists
  if (findAndRedirect()) return;

  // Watch for DOM changes
  observer = new MutationObserver(() => {
    findAndRedirect();
  });

  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();
