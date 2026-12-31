// Swaps the video picture for the YouTube player when it is pressed.
// Nothing loads from YouTube before that. Without JavaScript it is a normal link to the video.
document.querySelectorAll('a[data-video]').forEach(function (link) {
  link.addEventListener('click', function (event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    var player = document.createElement('iframe');
    player.className = 'video';
    player.title = link.dataset.title;
    player.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    player.allowFullscreen = true;
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.src = 'https://www.youtube-nocookie.com/embed/' + link.dataset.video +
      '?start=' + link.dataset.start + '&autoplay=1&playsinline=1&rel=0';
    link.replaceWith(player);
    player.focus();
  });
});
