# A video inserted like an image becomes a GIF-like looping clip:
#
#   ![περιγραφή](/assets/videos/clip.mp4)
#
# Runs after figure_captions.rb and lazy_images.rb (hooks run in file order),
# so a caption line below the video works exactly as it does for images.
# Without JavaScript the reader gets native controls; script.js swaps them for
# autoplay-when-visible plus sound and pause buttons.
module EnThraxei
  VIDEO_IMG = %r{<img\b[^>]*\bsrc="([^"]+\.(?:mp4|webm))"[^>]*>}i

  Jekyll::Hooks.register :posts, :post_convert do |post|
    post.content = post.content.gsub(VIDEO_IMG) do |img|
      src = Regexp.last_match(1)
      alt = img[/\balt="([^"]*)"/, 1].to_s
      label = alt.empty? ? "" : %( aria-label="#{alt}")
      # #t=0.1 makes browsers show a frame instead of a blank box before playback.
      %(<span class="gifv"><video src="#{src}#t=0.1" muted loop playsinline controls preload="metadata"#{label}></video></span>)
    end
  end
end
