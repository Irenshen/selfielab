document.addEventListener("DOMContentLoaded", function () {
  const modalInst = document.getElementById('inst-modal');
  const segmentPicWraps = document.querySelectorAll('.segment__pic-wrap');


  function openModal() {
    modalInst.style.display = 'block';
  }

  function closeModal() {
    modalInst.style.display = 'none';
  }

  segmentPicWraps.forEach(picWrap => {
    picWrap.addEventListener('click', () => {
      const segment = picWrap.closest('.segment');
      if (!segment) return;

      const segmentIndex = Array.from(document.querySelectorAll('.segment')).indexOf(segment);
      if (segmentIndex === -1) return;

      openModal();
      instSwiper.slideTo(segmentIndex);
      setTimeout(() => {
        const activeSlide = instSwiper.slides[segmentIndex];
        const innerSwiperEl = activeSlide?.querySelector('.inner-swiper');
        const innerSwiper = innerSwipers.find(o => o.el === innerSwiperEl);
        innerSwiper?.swiper.autoplay.start();
      }, 50);
    });
  });

  modalInst.addEventListener('click', (event) => {
    const isClickInside = [...modalInst.querySelectorAll('.inst-swiper__inner')].some(inner => inner.contains(event.target));
    if (!isClickInside) {
      closeModal();
    }
  });

  document.querySelectorAll('.close').forEach(button => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      closeModal();
    });
  });

  const totalDuration = 5000;
  const transitionSpeed = 300;

  let instSwiper = new Swiper(".inst-swiper", {
    slidesPerView: 1.2,
    spaceBetween: 80,
    touchRatio: 1,
    watchOverflow: true,
    centeredSlides: true,
    watchSlidesVisibility: true,
    slideVisibleClass: "visibleSlide",
    slideToClickedSlide: true,
    autoplay: {
      delay: totalDuration,
      disableOnInteraction: false,
    },
    on: {
      autoplayTimeLeft(swiper, time, progress) {
        const fillRatio = 1 - progress;
        const activeSlide = swiper.slides[swiper.activeIndex];
        const progressBar = activeSlide?.querySelector('.progress-bar');
        if (progressBar) {
          progressBar.style.width = `${fillRatio * 100}%`;
        }
      },
      slideChange(swiper) {
        swiper.slides.forEach((slide, index) => {
          const pb = slide.querySelector('.progress-bar');
          if (pb) pb.style.width = '0%';
          const controlButton = slide.closest('.swiper-slide')?.querySelector('.control-button');
          if (controlButton) {
            controlButton.classList.remove('play');
            controlButton.innerHTML = `<svg><use xlink:href="#pause"></use></svg>`;
          }
        });

        swiper.autoplay.start();
        innerSwipers.forEach(({ swiper }) => {
          swiper.pagination.bullets.forEach(bullet => {
            const progressBarSm = bullet.querySelector('.progress-bar-sm');
            if (progressBarSm) {
              progressBarSm.style.width = '0%';
            }
          });
          swiper.autoplay.stop();
        });
      },
    },
    breakpoints: {
      500: { slidesPerView: 2 },
      800: { slidesPerView: 3 },
      1200: { slidesPerView: 4 },
    },
  });

  document.querySelectorAll('.inst-swiper .inst-slide').forEach((slide, index) => {
    slide.addEventListener('click', (event) => {
      event.stopPropagation();
      instSwiper.slideTo(index);
    });
  });

  const innerSwipers = [];
  const innerSwiperElements = document.querySelectorAll('.inner-swiper');

  innerSwiperElements.forEach(innerSwiperElement => {
    const slides = innerSwiperElement.querySelectorAll('.swiper-slide');
    const numberOfSlides = slides.length;
    const timeForVisibleSlide = (totalDuration - (transitionSpeed * (numberOfSlides - 1))) / numberOfSlides;

    const innerSwiper = new Swiper(innerSwiperElement, {
      slidesPerView: 1,
      spaceBetween: 10,
      speed: transitionSpeed,
      slideToClickedSlide: true,
      autoplay: {
        delay: timeForVisibleSlide,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.inner-swiper .swiper-pagination',
        clickable: true,
        renderBullet: (index, className) => `<span class="${className}"><div class="progress-bar-sm"></div></span>`,
      },
      on: {
        init(swiper) {
          swiper.pagination.bullets.forEach(bullet => {
            const progressBar = bullet.querySelector('.progress-bar-sm');
            if (progressBar) {
              progressBar.style.width = '0%';
            }
          });
        },
        autoplayTimeLeft(swiper, time, progress) {
          const currentIndex = swiper.activeIndex;
          const fillRatio = 1 - progress;

          swiper.pagination.bullets.forEach((bullet, idx) => {
            const progressBar = bullet.querySelector('.progress-bar-sm');
            if (progressBar) {
              if (idx < currentIndex) {
                progressBar.style.width = '100%';
              } else if (idx === currentIndex) {
                progressBar.style.width = `${fillRatio * 100}%`;
              } else {
                progressBar.style.width = '0%';
              }
            }
          });
        },
        slideChange(swiper) {
          if (swiper.activeIndex === swiper.slides.length - 1) {
            setTimeout(() => {
              swiper.autoplay.stop();
              instSwiper.autoplay.start();

              swiper.pagination.bullets.forEach(bullet => {
                const progressBar = bullet.querySelector('.progress-bar-sm');
                if (progressBar) {
                  progressBar.style.width = '0%';
                }
              });
            }, timeForVisibleSlide + transitionSpeed);
          }
        }
      },
    });

    innerSwipers.push({ el: innerSwiperElement, swiper: innerSwiper });
    innerSwiper.autoplay.stop();
  });

  instSwiper.on('slideChange', () => {
    const activeSlide = instSwiper.slides[instSwiper.activeIndex];
    const innerSwiperEl = activeSlide?.querySelector('.inner-swiper');
    const innerSwiperInstance = innerSwipers.find(({ el }) => el === innerSwiperEl);

    if (innerSwiperInstance) {
      const { swiper } = innerSwiperInstance;
      swiper.slideTo(0, 0);
      swiper.pagination.bullets.forEach(bullet => {
        const progressBarSm = bullet.querySelector('.progress-bar-sm');
        if (progressBarSm) {
          progressBarSm.style.width = '0%';
        }
      });
      swiper.autoplay.start();
    } else {
      innerSwipers.forEach(({ swiper }) => {
        swiper.autoplay.stop();
      });
    }
  });

  document.querySelectorAll('.control-button').forEach(button => {
    button.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();

      const slide = button.closest('.swiper-slide');
      const innerSwiperEl = slide.querySelector('.inner-swiper');
      const isPaused = button.classList.contains('paused');

      if (isPaused) {
        button.classList.remove('paused');
        instSwiper.autoplay.stop();
        if (innerSwiperEl) {
          const inner = innerSwipers.find(o => o.el === innerSwiperEl);
          if (inner) inner.swiper.autoplay.stop();
        }
        button.innerHTML = `<svg><use xlink:href="#play"></use></svg>`;
      } else {
        button.classList.add('paused');
        instSwiper.autoplay.start();      
        if (innerSwiperEl) {
          const inner = innerSwipers.find(o => o.el === innerSwiperEl);
          if (inner) inner.swiper.autoplay.start();
        }
        button.innerHTML = `<svg><use xlink:href="#pause"></use></svg>`;
      }
    });
  });
});







