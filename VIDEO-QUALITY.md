# Journey video quality

The active journey uses `dist/assets/journey-hd.mp4` at its native 1920 × 1080 resolution. The matching original MP4 was found alongside the supplied frame ZIP and copied to `source-assets/original-journey.mp4` for local preparation. Its verified metadata is 94 frames, 24 fps and approximately 3.917 seconds.

The prepared MP4 retains all 94 native frames and dimensions. H.264 intra-only encoding (`-crf 17 -g 1 -keyint_min 1 -pix_fmt yuv420p -movflags +faststart`) makes each frame independently seekable. Audio is removed. The file is approximately 9.7 MB.

The previous 1280px, 32-frame crossfade renderer is no longer referenced by the page. The active implementation is `dist/journey-video.js` with `dist/clarity.css`. It uses a paused video element, quantizes targets to the source frame rate, permits one seek in flight and catches up to the latest scroll target after each seek. Scroll easing is time-based. Source changes are capped at 30 per second, while text and perspective use the browser animation clock.

The image plane is capped at 1800 CSS pixels and the camera's forward zoom is substantially reduced, preventing the earlier excessive enlargement. The dark overlay is lighter. Double-frame ghosting is removed. The 3D perspective, portal outlines and chapter copy remain.

The original generated film has motion blur in its fast camera movement. This update preserves its real detail and frame rate; it does not invent 4K detail or promise a native 60 fps source. A sharper or higher-frame-rate master can replace it later.

The local preview server supports byte ranges and the MP4 content type. Browser checks verified 1920 × 1080 media, forward/reverse scrubbing, a settled idle state, correct 206 range responses and direct file playback. No old optimized-frame requests were made. Mobile and reduced-motion paths use the static poster rather than fetching the video.

All 94 encoded video frames were checked to be I-frames. A local headless Chromium scroll sample presented 78 video updates over a 4.5-second test movement, with a 49 ms 95th-percentile seek latency. This is a local software-browser measurement, not a frame-rate guarantee for every device.
