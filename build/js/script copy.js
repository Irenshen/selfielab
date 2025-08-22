

<div class="swiper-container inst-swiper">
  <div class="swiper-wrapper">
    <!-- Slide 1 -->
    <a class="swiper-slide" href="#">
      <img src="img/main-page/segment-big.png" alt="Slide 1" loading="lazy" />
      <button class="pause-button" aria-label="Pause autoplay">Pause</button>
    </a>
    <!-- Slide 2 -->
    <a class="swiper-slide" href="#">
      <img src="img/main-page/segment-big.png" alt="Slide 2" loading="lazy" />
      <button class="pause-button" aria-label="Pause autoplay">Pause</button>
    </a>
    <!-- Slide 3 with inner Swiper -->
    <a class="swiper-slide" href="#">
      <div class="inner-swiper swiper-container">
        <div class="swiper-wrapper">
          <div class="swiper-slide">
            <img src="img/main-page/segment-big-2.png" alt="" loading="lazy" />
          </div>
          <div class="swiper-slide">
            <img src="img/main-page/segment-big.png" alt="" loading="lazy" />
          </div>
          <div class="swiper-slide">
            <img src="img/main-page/segment-big-2.png" alt="" loading="lazy" />
          </div>
          <div class="swiper-slide">
            <img src="img/main-page/segment-big.png" alt="" loading="lazy" />
          </div>
          <div class="swiper-slide">
            <img src="img/main-page/segment-big-2.png" alt="" loading="lazy" />
          </div>
          <div class="swiper-slide">
            <img src="img/main-page/segment-big.png" alt="" loading="lazy" />
          </div>
        </div>
        <div class="swiper-pagination"></div>
      </div>
      <button class="pause-button" aria-label="Pause autoplay">Pause</button>
    </a>
    <!-- Slide 4 -->
    <a class="swiper-slide" href="#">
      <img src="img/main-page/segment-big.png" alt="Slide 4" loading="lazy" />
      <button class="pause-button" aria-label="Pause autoplay">Pause</button>
    </a>
    <!-- Slide 5 -->
    <a class="swiper-slide" href="#">
      <img src="img/main-page/segment-big.png" alt="Slide 5" loading="lazy" />
      <button class="pause-button" aria-label="Pause autoplay">Pause</button>
    </a>
  </div>
</div>

<!-- Swiper JS -->
<script src="https://cdn.jsdelivr.net/npm/swiper@9/swiper-bundle.min.js"></script>

<script>
  document.addEventListener('DOMContentLoaded', () => {
    const OUTER_AUTOPLAY_DELAY = 5000;
    const INNER_AUTOPLAY_DELAY = 2000;

    // Custom timer variables for outer Swiper
    let outerTimeoutId = null;
    let outerRemaining = OUTER_AUTOPLAY_DELAY;
    let outerStartTime = null;
    let outerPaused = false;

    // Custom timer variables for inner Swipers
    let innerSwipers = [];
    const innerTimers = new Map(); // Map swiper -> timer state

    // Initialize outer Swiper
    const instSwiper = new Swiper('.inst-swiper', {
      slidesPerView: 5,
      spaceBetween: 80,
      centeredSlides: true,
      initialSlide: 2,
      watchSlidesVisibility: true,
      slideVisibleClass: "visibleSlide",
      slideToClickedSlide: true,
      autoplay: false, // Disable built-in autoplay
      on: {
        slideChange() {
          resetOuterTimer();

          // Pause all inner swipers
          innerSwipers.forEach(({ swiper }) => {
            stopInnerTimer(swiper);
          });

          // If inside active slide there is inner swiper - start it
          const activeSlide = instSwiper.slides[instSwiper.activeIndex];
          const innerSwiperEl = activeSlide.querySelector('.inner-swiper');
          if (!innerSwiperEl) {
            startOuterTimer();
          } else {
            for (const { el, swiper } of innerSwipers) {
              if (el === innerSwiperEl) {
                startInnerTimer(swiper);
              }
            }
          }
        }
      }
    });

    // Outer timer functions
    function outerNextSlide() {
      if (outerPaused) return;
      instSwiper.slideNext();
      outerStartTime = Date.now();
      outerTimeoutId = setTimeout(outerNextSlide, OUTER_AUTOPLAY_DELAY);
      outerRemaining = OUTER_AUTOPLAY_DELAY;
    }
    function startOuterTimer() {
      clearTimeout(outerTimeoutId);
      outerPaused = false;
      outerStartTime = Date.now();
      outerTimeoutId = setTimeout(outerNextSlide, outerRemaining);
    }
    function stopOuterTimer() {
      outerPaused = true;
      if (outerTimeoutId) {
        clearTimeout(outerTimeoutId);
      }
      if (outerStartTime) {
        outerRemaining -= Date.now() - outerStartTime;
      }
    }
    function resetOuterTimer() {
      clearTimeout(outerTimeoutId);
      outerRemaining = OUTER_AUTOPLAY_DELAY;
    }

    // Initialize inner Swipers
    document.querySelectorAll('.inner-swiper').forEach(el => {
      const swiper = new Swiper(el, {
        slidesPerView: 1,
        spaceBetween: 10,
        loop: true,
        autoplay: false, // disable built-in autoplay
        pagination: {
          el: el.querySelector(".swiper-pagination"),
          clickable: true,
        }
      });
      innerSwipers.push({ el, swiper });
    });

    // Inner timer functions
    function innerNextSlide(swiper) {
      const timerData = innerTimers.get(swiper);
      if (!timerData || timerData.paused) return;
      swiper.slideNext();
      timerData.startTime = Date.now();
      timerData.timeoutId = setTimeout(() => innerNextSlide(swiper), INNER_AUTOPLAY_DELAY);
      timerData.remaining = INNER_AUTOPLAY_DELAY;
    }
    function startInnerTimer(swiper) {
      let timerData = innerTimers.get(swiper);
      if (!timerData) {
        timerData = {
          timeoutId: null,
          startTime: null,
          remaining: INNER_AUTOPLAY_DELAY,
          paused: false
        };
        innerTimers.set(swiper, timerData);
      }
      clearTimeout(timerData.timeoutId);
      timerData.paused = false;
      timerData.startTime = Date.now();
      timerData.timeoutId = setTimeout(() => innerNextSlide(swiper), timerData.remaining);
    }
    function stopInnerTimer(swiper) {
      const timerData = innerTimers.get(swiper);
      if (!timerData) return;
      timerData.paused = true;
      clearTimeout(timerData.timeoutId);
      if (timerData.startTime) {
        timerData.remaining -= Date.now() - timerData.startTime;
      }
    }
    function resetInnerTimer(swiper) {
      const timerData = innerTimers.get(swiper);
      if (!timerData) return;
      clearTimeout(timerData.timeoutId);
      timerData.startTime = null;
      timerData.remaining = INNER_AUTOPLAY_DELAY;
      timerData.paused = false;
    }

    // Pause button logic
    document.querySelectorAll('.pause-button').forEach(button => {
      button.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();

        const slide = button.closest('.swiper-slide');
        const innerSwiperEl = slide.querySelector('.inner-swiper');
        const isPaused = button.dataset.paused === 'true';

        if (isPaused) {
          // Resume timers
          outerPaused = false;
          startOuterTimer();
          if (innerSwiperEl) {
            const inner = innerSwipers.find(o => o.el === innerSwiperEl);
            if (inner) startInnerTimer(inner.swiper);
          }
          button.textContent = 'Pause';
          button.dataset.paused = 'false';
        } else {
          // Pause timers
          outerPaused = true;
          stopOuterTimer();
          if (innerSwiperEl) {
            const inner = innerSwipers.find(o => o.el === innerSwiperEl);
            if (inner) stopInnerTimer(inner.swiper);
          }
          button.textContent = 'Play';
          button.dataset.paused = 'true';
        }
      });
    });

    // Запускаем автопрокрутку для текущего слайда при загрузке
    instSwiper.emit('slideChange');

  });
