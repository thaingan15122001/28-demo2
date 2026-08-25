import { forwardRef, useEffect, useState } from 'react';

/**
 * Fullscreen looping video background, replacing the 8-image slideshow of
 * Demo 1. Swapped in as an alternate treatment for the owner to compare
 * against Demo 1's photo slideshow.
 *
 * NOTE (placeholder asset): 2Eight doesn't have a dedicated cinematic Hero
 * clip yet, so this temporarily reuses one of the salon's own real reel
 * clips (`videoshowcase_1`, from `src/data/videoData.ts`) as the
 * background - it's genuine 2Eight footage, not a stock/placeholder video,
 * but it wasn't shot for a wide fullscreen crop. Swap `HERO_VIDEO_SRC` /
 * `HERO_VIDEO_POSTER` for a proper landscape Hero clip once one exists.
 *
 * The content stack below (title, badge, description, CTA, scroll
 * indicator) is untouched from Demo 1 - same ids/classes
 * (#hero-title, #hero-review-badge, #hero-content .hero-content-item,
 * #hero-scroll) - so App.tsx's GSAP intro timeline keeps working with no
 * changes needed there.
 */
const HERO_VIDEO_SRC =
  'https://res.cloudinary.com/gdcc1lu9/video/upload/q_auto/v1787586909/videoshowcase_1.mp4';
const HERO_VIDEO_POSTER =
  'https://res.cloudinary.com/gdcc1lu9/video/upload/so_0,f_jpg,q_auto,w_1600/v1787586909/videoshowcase_1.jpg';

const MOBILE_MEDIA_QUERY = '(max-width: 767px)';

const Hero = forwardRef<HTMLElement>((_props, ref) => {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.matchMedia(MOBILE_MEDIA_QUERY).matches : false,
  );

  useEffect(() => {
    const mql = window.matchMedia(MOBILE_MEDIA_QUERY);
    const update = () => setIsMobile(mql.matches);
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, []);

  return (
    <section
      ref={ref}
      className="relative h-screen min-h-[700px] w-full overflow-hidden bg-[#1c1612]"
    >
      {/* -- Hero background: fullscreen looping video -- */}
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload={isMobile ? 'none' : 'metadata'}
          poster={HERO_VIDEO_POSTER}
          src={HERO_VIDEO_SRC}
          aria-label="Không gian 2Eight Hair Studio"
          className="hero-video absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1c1612]/30 via-transparent to-[#1c1612]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1c1612]/60 via-[#1c1612]/10 to-transparent" />
      </div>

      {/* -- Unified content stack (title + badge + description + CTA) --
          A single flex column anchored to the bottom-left of the Hero.
          Children flow in document order so they never overlap. The stack
          keeps z-[90] so the title stays above the IntroOverlay (z-[80])
          during the intro mask reveal. All responsive geometry is in CSS. */}
      <div
        id="hero-stack"
        className="hero-stack pointer-events-none absolute inset-0 z-[90] flex flex-col justify-end"
      >
        <div className="hero-stack-inner flex flex-col">
          {/* -- Title -- */}
          <h1
            id="hero-title"
            className="hero-title text-white tracking-tight"
            style={{
              fontFamily: "'Newsreader', serif",
              lineHeight: 1,
              fontWeight: 300,
              letterSpacing: '-0.01em',
            }}
          >
            2Eight
            <br />
            Hair Studio
          </h1>

          {/* -- Google review badge -- */}
          <div
            id="hero-review-badge"
            className="hero-review-badge mt-6 inline-flex flex-nowrap items-center gap-2 w-max max-w-none whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[10px] text-white backdrop-blur-sm"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
            aria-label="Google đánh giá 2Eight Hair Studio"
          >
            <span className="font-medium tracking-[0.08em]">GOOGLE</span>
            <span className="inline-flex flex-nowrap gap-0.5 text-[12px] text-[#c9a96e]" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i}>★</span>
              ))}
            </span>
            <span className="font-medium">2Eight Hair Studio</span>
          </div>

          {/* -- Description + CTA -- */}
          <div id="hero-content" className="hero-content mt-10 flex flex-col">
            <p
              className="hero-content-item hero-description text-white/65"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              2Eight Hair Studio tại Lái Thiêu, Thuận An - chuyên cắt, uốn, nhuộm, duỗi và phục hồi tóc. Mỗi kiểu tóc được tư vấn dựa trên chất tóc, khuôn mặt và phong cách riêng để bạn có một mái tóc đẹp, dễ chăm sóc và phù hợp với bạn.
            </p>

            <div className="hero-content-item hero-cta-row pointer-events-auto mt-10 flex items-center gap-2 md:gap-4">
              <a
                href="https://zalo.me/0961074024"
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap text-[#1c1612] bg-white px-5 md:px-8 py-4 hover:bg-white/90 transition-colors duration-300 uppercase tracking-[0.12em] md:tracking-[0.15em] text-[11px] md:text-[12px] font-medium active:scale-95"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Đặt Lịch Hẹn
              </a>
              <a
                href="#services-pricing"
                className="whitespace-nowrap border border-white/60 px-5 md:px-8 py-4 text-[11px] md:text-[12px] font-medium uppercase tracking-[0.12em] md:tracking-[0.15em] text-white transition-colors duration-300 hover:border-white hover:bg-white/10 active:scale-95"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Dịch Vụ &amp; Giá
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* -- Scroll indicator -- */}
      <div
        id="hero-scroll"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2"
      >
        <span
          className="text-white/40 text-[10px] uppercase tracking-[0.3em]"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          Cuộn Xuống
        </span>
        <div className="w-px h-12 bg-white/20 overflow-hidden">
          <div className="w-full h-1/2 bg-white scroll-line" />
        </div>
      </div>
    </section>
  );
});

Hero.displayName = 'Hero';

export default Hero;
