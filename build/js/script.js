document.addEventListener("DOMContentLoaded", function () {

  //langs
  if (document.querySelector(".langs")) {
    const langLinks = document.querySelectorAll('.langs .lang');
    langLinks.forEach(link => {
      link.addEventListener('click', event => {
        event.preventDefault();
        langLinks.forEach(l => l.classList.remove('lang_active'));
        link.classList.add('lang_active');
      });
    });
  }

  //main-menu
  const catalogBtn = document.querySelector('.catalog-btn');
  const mainMenu = document.querySelector('.main-menu');
  const level1Menu = document.querySelector('.main-menu-mobile--level-1');
  const level2Menu = document.querySelector('.main-menu-mobile--level-2');
  const level3Menus = document.querySelectorAll('.main-menu-mobile--level-3');
  const burger = document.querySelector('.burger');
  const body = document.body;
  if (catalogBtn && mainMenu && window.innerWidth > 1100) {
    catalogBtn.addEventListener('click', () => {
      mainMenu.classList.toggle('opened');
      body.classList.toggle('modal-opened');
      burger.classList.toggle('opened');
    });
  }
  if (catalogBtn && level1Menu && window.innerWidth < 1100) {
    catalogBtn.addEventListener('click', () => {
      if (burger.classList.contains('opened')) {
        level1Menu.style.display = 'none';
        level2Menu.style.display = 'none';
        level3Menus.forEach(menu => menu.style.display = 'none');

        body.classList.remove('modal-opened');
        burger.classList.remove('opened');
      } else {
        level1Menu.style.display = 'block';
        body.classList.add('modal-opened');
        burger.classList.add('opened');
      }
    });
  }




  //search-modal
  document.getElementById('search-btn-open').addEventListener('click', function () {
    document.querySelector('.search-modal').classList.toggle('opened');
  });
  document.getElementById('search-btn-close').addEventListener('click', function () {
    document.querySelector('.search-modal').classList.remove('opened');
  });

  document.querySelectorAll('input[type=search]').forEach(input => {
    const clearButton = input.nextElementSibling;
    input.addEventListener('input', function () {
      clearButton.style.display = input.value ? 'block' : 'none';
    });
    clearButton.addEventListener('click', function () {
      input.value = '';
      clearButton.style.display = 'none';
      input.focus();
    });
  });





  //main-menu-mobile
  function showMenu(menu) {
    level1Menu.style.display = 'none';
    level2Menu.style.display = 'none';
    level3Menus.forEach(m => m.style.display = 'none');
    menu.style.display = 'block';
  }

  // Обработчик клика по пунктам меню 1го уровня
  level1Menu.addEventListener('click', e => {
    const target = e.target.closest('.main-menu-mobile__item');
    if (!target) return;
    const menuId = target.dataset.menuId;
    if (menuId) {
      const submenu = document.getElementById(menuId);
      if (submenu) {
        showMenu(submenu);
      }
    }
  });

  // Обработчик клика внутри меню 2-го уровня
  level2Menu.addEventListener('click', e => {
    const target = e.target.closest('.main-menu-mobile__item');
    if (!target) return;
    // Кнопка назад возвращает на уровень1
    if (target.classList.contains('main-menu-mobile__back')) {
      showMenu(level1Menu);
      return;
    }
    const submenuId = target.dataset.submenuId;
    if (submenuId) {
      const submenu = document.getElementById(submenuId);
      if (submenu) {
        showMenu(submenu);
      }
    }
  });

  // Обработчик клика внутри 3-го уровня
  level3Menus.forEach(menu => {
    menu.addEventListener('click', e => {
      const target = e.target.closest('.main-menu-mobile__item');
      if (!target) return;
      // Кнопка назад возвращает на уровень2
      if (target.classList.contains('main-menu-mobile__back')) {
        showMenu(level2Menu);
      }
    });
  });




  //accordion
  if (document.querySelector(".accordion")) {
    const acc = document.getElementsByClassName("accordion__title");

    for (let index = 0; index < acc.length; index++) {
      acc[index].addEventListener("click", function () {
        this.classList.toggle("active");
        this.parentNode.classList.toggle("active");
        var panel = this.parentNode.querySelector(".accordion__content");
        if (panel.style.maxHeight) {
          panel.style.maxHeight = null;
        } else {
          panel.style.maxHeight = panel.scrollHeight + "px";
        }
      });
    }
  }


  //checkbox
  if (document.querySelector(".checkbox")) {
    document.querySelectorAll('.input-item.checkbox input[type="checkbox"]').forEach(checkbox => {
      toggleCheckedClass(checkbox);
      checkbox.addEventListener('change', () => {
        toggleCheckedClass(checkbox);
      });
    });
    function toggleCheckedClass(checkbox) {
      const label = checkbox.closest('label.input-item.checkbox');
      if (checkbox.checked) {
        label.classList.add('checkbox--checked');
      } else {
        label.classList.remove('checkbox--checked');
      }
    }
  }


  //swiper
  let bannerSlider = new Swiper(".banner-swiper", {
    slidesPerView: 1,
    spaceBetween: 20,
    touchRatio: 1,
    watchOverflow: true,
    watchSlidesVisibility: true,
    slideVisibleClass: "visibleSlide",
    pagination: {
      el: '.banner-swiper .swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: ".banner-swiper .swiper-button-next",
      prevEl: ".banner-swiper .swiper-button-prev",
    },
  });

  bannerSlider.on('slideChange', function () {
    const activeSlide = bannerSlider.slides[bannerSlider.activeIndex];
    if (!activeSlide) return;
    const img = activeSlide.querySelector('img');
    const src = img.getAttribute('src');
    document.querySelector('.section-top').style.backgroundImage = `url(${src})`;
  });



  const productsSliders = document.querySelectorAll('.products-swiper-wrap');

  productsSliders.forEach((sliderWrap) => {
    const productSlider = new Swiper(sliderWrap.querySelector('.products-swiper'), {
      slidesPerView: 1.3,
      spaceBetween: 20,
      touchRatio: 1,
      watchOverflow: true,
      watchSlidesVisibility: true,
      slideVisibleClass: "visibleSlide",
      navigation: {
        nextEl: sliderWrap.querySelector('.swiper-button-next'),
        prevEl: sliderWrap.querySelector('.swiper-button-prev'),
      },
      breakpoints: {
        370: {
          slidesPerView: 1.6,
        },
        600: {
          slidesPerView: 2,
        },
        800: {
          slidesPerView: 3,
        },
        1250: {
          slidesPerView: 4,
        },
      },
    });
  });


  let productPhotoSlider = new Swiper(".big-photo-slider", {
    touchRatio: 1,
    slidesPerView: 1,
    effect: "fade",
    centeredSlides: true,
    watchOverflow: true,
    watchSlidesVisibility: true,
    slideVisibleClass: "visibleSlide",
    // navigation: {
    //   nextEl: ".big-photo-slider .swiper-button-next",
    //   prevEl: ".big-photo-slider .swiper-button-prev",
    // },
    scrollbar: {
      el: '.big-photo-slider .swiper-scrollbar',
      draggable: true,
    },
    thumbs: {
      swiper: {
        el: ".thumbs-slider",
        slidesPerView: 5,
        spaceBetween: 10,
      },
    },
  });


  let catalogMenuSwiper = new Swiper(".catalog-menu-swiper", {
    touchRatio: 1,
    slidesPerView: 'auto',
    spaceBetween: 12,
    slidesClickable: true,
    watchOverflow: true,
    watchSlidesVisibility: true,
    slideVisibleClass: "visibleSlide",
    scrollbar: {
      el: '.catalog-menu-swiper .swiper-scrollbar',
      draggable: true,
    },
  });




  let expertsSwiper = new Swiper(".experts-swiper", {
    slidesPerView: 3,
    spaceBetween: 20,
    touchRatio: 1,
    watchOverflow: true,
    watchSlidesVisibility: true,
    slideVisibleClass: "visibleSlide",
    navigation: {
      nextEl: ".experts-swiper-wrap .swiper-button-next",
      prevEl: ".experts-swiper-wrap .swiper-button-prev",
    },
  });




  //tabs
  const tabBlocks = document.querySelectorAll('.tabs-block');
  tabBlocks.forEach(container => {
    const tabs = container.querySelectorAll('.tab');
    const tabContents = container.querySelectorAll('.tabs-content-wrap .tab-content');
    function switchTab(index) {
      tabContents.forEach(content => {
        content.classList.remove('opened');
      });
      tabs.forEach(tab => {
        tab.classList.remove('active');
      });
      console.log(index);
      tabContents[index].classList.add('opened');
      tabs[index].classList.add('active');
    }
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        switchTab(index);
      });
    });
  });



  // expert block
  if (document.getElementById('expert-show-all-btn')) {
    const showAllBtn = document.getElementById('expert-show-all-btn');
    const hiddenExperts = document.querySelectorAll('.expert--hidden');
    showAllBtn.addEventListener('click', function () {
      hiddenExperts.forEach(function (expert) {
        expert.classList.remove('expert--hidden');
      });
      showAllBtn.style.display = 'none';
    });
  }




  //filter
  if (document.querySelector(".filter")) {
    const checkboxes = document.querySelectorAll('.filter-item input[type="checkbox"]');
    let filteredInfoItems;
    if (window.innerWidth > 1000) {
      filteredInfoItems = document.querySelector('.filtered-info__items.visible-l');
    }
    else {
      filteredInfoItems = document.querySelector('.filtered-info__items');
    }


    function updateFilteredItems() {
      filteredInfoItems.innerHTML = '';
      let anyChecked = false;

      checkboxes.forEach(checkbox => {
        if (checkbox.checked) {
          anyChecked = true;
          const itemText = checkbox.nextElementSibling.textContent.trim();
          const newItem = document.createElement('div');
          newItem.className = 'filtered-info__item text-s';
          newItem.innerHTML = `${itemText} <span class="close" style="cursor:pointer;">×</span>`;
          filteredInfoItems.appendChild(newItem);
        }
      });

      if (anyChecked) {
        const clearAllBtn = document.createElement('button');
        clearAllBtn.id = 'clear-all';
        clearAllBtn.className = 'clear-all-btn';
        clearAllBtn.textContent = 'очистить все';
        filteredInfoItems.appendChild(clearAllBtn);
      }

    }

    checkboxes.forEach(checkbox => {
      checkbox.addEventListener('change', updateFilteredItems);
    });

    filteredInfoItems.addEventListener('click', function (event) {
      if (event.target.classList.contains('close')) {
        const item = event.target.parentElement;
        const itemText = item.textContent.trim().replace('×', '').trim();
        const checkbox = Array.from(checkboxes).find(cb => cb.nextElementSibling.textContent.trim() === itemText);
        if (checkbox) {
          checkbox.checked = false;
        }
        item.remove();
      } else if (event.target.id === 'clear-all') {
        checkboxes.forEach(cb => cb.checked = false);
        updateFilteredItems();
      }
    });

    updateFilteredItems();
  }


  // filter-mobile open modal

  if (document.querySelector(".filter-wrap")) {
    const filterBtn = document.getElementById('js-filter-btn');
    const filterWrap = document.querySelector('.filter-wrap');
    const closeBtn = filterWrap.querySelector('.filter > .close');
    const closeBottomBtn = filterWrap.querySelector('.filter__bottom .btn');
    // let previousScrollY = 0;

    function openFilter() {
      // previousScrollY = window.scrollY || window.pageYOffset;
      filterWrap.classList.add('opened');
      body.classList.add('modal-opened');
      // window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    function closeFilter() {
      filterWrap.classList.remove('opened');
      body.classList.remove('modal-opened');
      // window.scrollTo({ top: previousScrollY, behavior: 'smooth' });
    }
    filterBtn.addEventListener('click', openFilter);
    closeBtn.addEventListener('click', closeFilter);
    closeBottomBtn.addEventListener('click', closeFilter);
  }




});




$(document).ready(function () {
  $("body").ihavecookies({
    delay: 1000,
    expires: 30,

    onAccept: function () { },
  });


});




