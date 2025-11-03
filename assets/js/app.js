/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (function() { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/assets/js/accordeon.js":
/*!************************************!*\
  !*** ./src/assets/js/accordeon.js ***!
  \************************************/
/***/ (function() {

eval("{var accordeonItems = document.getElementsByClassName(\"decisions__accordeon\");\n\nfor(var i = 0; i < accordeonItems.length; i++) {\n    var accordeonItem = accordeonItems[i];\n\n    // accordeonButton.classList.toggle('open');\n    // console.log(accordeonButton);\n\n   accordeonItem.addEventListener(\"mouseenter\", toggleItems, false);\n}\n\n//пишем функцию\nfunction toggleItems() {\n  //  console.log(this);\n   \n    this.classList.toggle('open');\n    var accordeonText = this.querySelector('.decisions__text');\n  //  console.log(accordeonText);\n    if(this.classList.contains('open')){\n        console.log('This element is open');\n        accordeonText.style.maxHeight = accordeonText.scrollHeight + \"px\";\n        accordeonText.style.marginTop = \"30px\";\n    } else {\n        console.log('This element is CLOSE');\n        accordeonText.style.maxHeight = 0;\n        accordeonText.style.marginTop = 0;\n    }\n    // переменная кнопки(актульная) с классом\n   // var itemClass = this.className;\n\n\n}\n\n//# sourceURL=webpack://brainscloud/./src/assets/js/accordeon.js?\n}");

/***/ }),

/***/ "./src/assets/js/aos.js":
/*!******************************!*\
  !*** ./src/assets/js/aos.js ***!
  \******************************/
/***/ (function() {

eval("{AOS.init();\n\n//# sourceURL=webpack://brainscloud/./src/assets/js/aos.js?\n}");

/***/ }),

/***/ "./src/assets/js/app.js":
/*!******************************!*\
  !*** ./src/assets/js/app.js ***!
  \******************************/
/***/ (function() {

eval("{console.log('file 1');\r\n\n\n//# sourceURL=webpack://brainscloud/./src/assets/js/app.js?\n}");

/***/ }),

/***/ "./src/assets/js/cases2.js":
/*!*********************************!*\
  !*** ./src/assets/js/cases2.js ***!
  \*********************************/
/***/ (function() {

eval("{// document.addEventListener('DOMContentLoaded', function () {\n//     const swiperContainer = document.querySelector('.cases__list');\n//     const filterButtons = document.querySelectorAll('.cases__cat');\n//     const slides = document.querySelectorAll('.cases__item');\n\n//     const swiper123 = new Swiper(swiperContainer, {\n//         loop: false,\n//         // По умолчанию (для экранов < 768px)\n//         slidesPerView: 1,\n//         slidesPerGroup: 1,\n//         spaceBetween: 30,\n\n//         navigation: {\n//             nextEl: '.swiper-button-next',\n//             prevEl: '.swiper-button-prev',\n//         },\n\n//         pagination: {\n//             el: '.swiper-pagination',\n//             clickable: true,\n//         },\n\n//         // Адаптивные настройки\n//         breakpoints: {\n//             // От 0 до 767px: 1 слайд (уже задано по умолчанию)\n\n//             768: { // От 768px до 1199px: 2 колонки\n//                 slidesPerView: 2,\n//                 slidesPerGroup: 2,\n//                 spaceBetween: 40,\n//             },\n//             1200: { // От 1200px и выше: 3 колонки (пример)\n//                 slidesPerView: 2,\n//                 slidesPerGroup: 2,\n//                 spaceBetween: 20,\n               \n//                 grid: {\n//                     rows: 2,\n//                     fill: 'row',\n//                 },\n//             }\n//         }\n       \n//     });\n\n//     // Логика фильтрации (как и раньше)\n//     filterButtons.forEach(button => {\n//         button.addEventListener('click', function () {\n//             const filterValue = this.getAttribute('data-target');\n           \n\n//             filterButtons.forEach(btn => btn.classList.remove('active'));\n//             this.classList.add('active');\n\n//             console.log(filterValue);\n\n//             slides.forEach(slide => {\n            \n               \n                    \n//                    const slideCat = slide.getAttribute('data-category');\n\n//                if(slideCat.includes(filterValue)){\n//                    slide.classList.remove('hide');\n//                    slide.classList.add('visible');\n//                   // swiperContainer.getElementById('caseswrapper').style.width='100%';\n//                } else \n//                 if( filterValue == 'all') {\n//                     slide.classList.remove('hide');\n//                     slide.classList.add('visible');\n//                 } else {\n//                     slide.classList.remove('visible');\n//                     slide.classList.add('hide');\n//                 }\n//             });\n\n//             const visibleSlidesCount = swiperContainer.querySelectorAll('.cases__item.visible').length;\n\n//           // console.log(visibleSlidesCount);\n//             if (visibleSlidesCount === 0) {\n//                 console.log(\"Нет видимых слайдов для данной фильтрации.\");\n//                 // Здесь можно показать пользователю сообщение, например, с помощью модального окна\n//             } else {\n//                 // Обновляем Swiper после изменения видимости слайдов\n//                 swiper123.update();\n//             }\n//            // swiper123.update();\n//         });\n//     });\n\n//     // Активируем фильтр \"Все\" при загрузке, чтобы показать все слайды\n//     document.querySelector('.cases__cat[data-target=\"all\"]').click();\n\n    \n// });\n\n\n//# sourceURL=webpack://brainscloud/./src/assets/js/cases2.js?\n}");

/***/ }),

/***/ "./src/assets/js/countup.js":
/*!**********************************!*\
  !*** ./src/assets/js/countup.js ***!
  \**********************************/
/***/ (function() {

eval("{// const countUp = new CountUp('number',0,1000);\n// countUp.start();\nconst counters = document.querySelectorAll('.counter');\n\ncounters.forEach(counter => {\n    counter.innerText = \"0\";\n    const updateCounter = ()=>{\n        const target = counter.getAttribute('data-target');\n        //console.log(typeof target, target);\n        const c = +counter.innerText;\n\n        const increment = target / 350;\n        // console.log(increment);\n\n        if(c<target){\n            counter.innerText = `${Math.ceil(c + increment)}`;\n            setTimeout(updateCounter, 1);\n        } else{\n            counter.innerText = target;\n        }\n    };\n    updateCounter();\n\n})\n\n\n\n\n//# sourceURL=webpack://brainscloud/./src/assets/js/countup.js?\n}");

/***/ }),

/***/ "./src/assets/js/file2.js":
/*!********************************!*\
  !*** ./src/assets/js/file2.js ***!
  \********************************/
/***/ (function() {

eval("{console.log('file 2');\r\n\n\n//# sourceURL=webpack://brainscloud/./src/assets/js/file2.js?\n}");

/***/ }),

/***/ "./src/assets/js/filtersslide.js":
/*!***************************************!*\
  !*** ./src/assets/js/filtersslide.js ***!
  \***************************************/
/***/ (function() {

eval("{const swiperSilder = document.querySelectorAll(\n  \".swiper-demo-section .sd-slider\"\n);\nconst MainSlider = document.querySelectorAll(\n  \".swiper-demo-section .main-swiper-wrapper\"\n);\n\n$(() => {\n  // swiperSilder.forEach(function (slider, index) {\n  //   mainImgSlider(slider);\n  // });\n  wrapElements();\n  MainSlider.forEach(function (slider, index) {\n    mainSlider(slider);\n  });\n  // Filter elements when a filter button is clicked\n  $(\".filter-item\").on(\"click\", function () {\n    var category = $(this).data(\"category\");\n    $(\".filter-item\").removeClass(\"active\");\n    $(this).addClass(\"active\");\n    $(\".swiper-demo-section .main-swiper\").empty();\n    var elements = $(\".swiper-demo-section .sd-cell\");\n    elements.unwrap(\".hcwrapper\");\n    setTimeout(function () {\n      updateSliderContent(category);\n      refreshSlider();\n    }, 100);\n  });\n});\n$(window).on(\"resize\", function () {\n  wrapElements();\n  refreshSlider();\n  var category = $(\".filter-item.active\").data(\"category\");\n  $(\".swiper-demo-section .main-swiper\").empty();\n  var elements = $(\".swiper-demo-section .sd-cell\");\n  elements.unwrap(\".hcwrapper\");\n  setTimeout(function () {\n    updateSliderContent(category);\n  }, 100);\n});\n\n// Main Slider\nfunction mainSlider(sliderElement) {\n  mainswiper = new Swiper(sliderElement, {\n    spaceBetween: 0,\n    slidesPerView: 2,\n    observer: true,\n    observeParents: true,\n    direction: 'horizontal',\n    // navigation: {\n    //   nextEl: \".sd-main-button-next\",\n    //   prevEl: \".sd-main-button-prev\"\n    // },\n    navigation:{\n          nextEl: \".cases__arrow-next\",\n           prevEl: \".cases__arrow-prev\",\n        },\n    pagination: {\n      el: \".swiper-pagination\",\n      clickable: true, \n      bulletClass: `swiper-pagination-testClass`,\n      renderBullet: function (index, className) {\n        return '<span class=\"' + className + '\">' + (index + 1) + \"</span>\";\n      },\n    },\n    scrollbar: {\n      el: \".sd-main-scrollbar\",\n      draggable: true\n    },\n    breakpoints: {\n            // when window width is >= 320px\n            320: {\n                slidesPerView: 1,\n                spaceBetween: 0,\n                slideToClickedSlide: true,\n            },\n            // when window width is >= 480px\n            480: {\n                slidesPerView: 1,\n                spaceBetween: 0,\n                slideToClickedSlide: true,\n            },\n            // when window width is >= 640px\n            780: {\n                slidesPerView: 2,\n                spaceBetween: 0,\n                slideToClickedSlide: true,\n             \n            }\n        }\n  });\n}\n// Refresh Main Slider\nfunction refreshSlider() {\n  mainswiper.destroy();\n  var MainSlider = $(\".swiper-demo-section .main-swiper-wrapper\");\n  MainSlider.each(function (index, slider) {\n    mainSlider(slider);\n  });\n}\n// Image Slider\n// function mainImgSlider(sliderElement) {\n//   new Swiper(sliderElement, {\n//     slidesPerView: 1,\n//     navigation: {\n//       nextEl: sliderElement.parentNode.querySelector(\".swiper-button-next\"),\n//       prevEl: sliderElement.parentNode.querySelector(\".swiper-button-prev\")\n//     },\n//     pagination: {\n//       el: \".swiper-pagination\",\n//       clickable: true,\n//       dynamicBullets: true\n//     }\n//   });\n// }\n\nfunction filterElements(category) {\n  // Implementation for filterElements function\n  return $(\".sd-row .sd-cell\").filter(function () {\n    return category === \"all\" || $(this).data(\"category\").includes(category);\n    // return category === \"all\" || $(this).data(\"category\") === category;\n  });\n}\n\nfunction updateSliderContent(category) {\n  // Implementation for updateSliderContent function\n  var filteredElements = filterElements(category);\n  // Clear existing content\n  $(\".sd-wrapper .main-swiper\").empty();\n  filteredElements.unwrap(\".hcwrapper\");\n  // Determine the chunk size based on the window width\n  var windowWidth = $(window).outerWidth();\n  var chunkSize;\n  if (windowWidth > 1599) {\n    chunkSize = desktopChunkSize;\n  } else if (windowWidth < 1600 && windowWidth >= 991) {\n    chunkSize = laptopChunkSize;\n  } else {\n    chunkSize = tabletChunkSize;\n  }\n  // Loop through the elements in chunks and wrap them\n  for (var i = 0; i < filteredElements.length; i += chunkSize) {\n    filteredElements\n      .slice(i, i + chunkSize)\n      .wrapAll(\n        '<div class=\"hcwrapper swiper-slide\" data-chunk=\"' +\n          chunkSize +\n          '\"></div>'\n      );\n  }\n  var mainSwiper = $(\".sd-wrapper .main-swiper\");\n  mainSwiper.empty().append($(\".sd-row .hcwrapper\").clone());\n  //const swiperSilder = mainSwiper.find(\".sd-slider\");\n  // swiperSilder.each(function (index, slider) {\n  //   mainImgSlider(slider);\n  // });\n}\n\nvar desktopChunkSize = 4;\nvar laptopChunkSize = 4;\nvar tabletChunkSize = 2;\n\nfunction wrapElements() {\n  // Implementation for wrapElements function\n  var windowWidth = $(window).outerWidth();\n  var elements = $(\".sd-wrapper .sd-row .sd-cell\"); // Get all the elements within the repeater\n  // Remove existing wrappers\n  elements.unwrap(\".hcwrapper\");\n  // Determine the chunk size based on the window width\n  if (windowWidth > 1599) {\n    var chunkSize = desktopChunkSize;\n  } else if (windowWidth < 1600 && windowWidth >= 991) {\n    var chunkSize = laptopChunkSize;\n  } else {\n    var chunkSize = tabletChunkSize;\n  }\n  // Loop through the elements in chunks\n  for (var i = 0; i < elements.length; i += chunkSize) {\n    elements\n      .slice(i, i + chunkSize)\n      .wrapAll(\n        '<div class=\"hcwrapper swiper-slide\" data-chunk=\"' +\n          chunkSize +\n          '\"></div>'\n      );\n  }\n  // Clone the wrapped elements and append them to the swiper wrapper\n  var mainSwiper = $(\".sd-wrapper .main-swiper\");\n  mainSwiper.empty().append($(\".sd-row .hcwrapper\").clone());\n  const swiperSilder = mainSwiper.find(\".sd-slider\");\n  // swiperSilder.each(function (index, slider) {\n  //   mainImgSlider(slider);\n  // });\n}\n//console.log('FUCKKKKK');\n\n//# sourceURL=webpack://brainscloud/./src/assets/js/filtersslide.js?\n}");

/***/ }),

/***/ "./src/assets/js/mask.js":
/*!*******************************!*\
  !*** ./src/assets/js/mask.js ***!
  \*******************************/
/***/ (function() {

eval("{$(document).ready(function(){\n    /************* 1  ***********/\n      //email mask\n      $('input[type=\"email\"]').inputmask({\n        mask: \"*{1,20}[.*{1,20}][.*{1,20}][.*{1,20}]@*{1,20}[.*{2,6}][.*{1,2}]\",\n        greedy: false,\n        onBeforePaste: function (pastedValue, opts) {\n          pastedValue = pastedValue.toLowerCase();\n          return pastedValue.replace(\"mailto:\", \"\");\n        },\n        definitions: {\n          '*': {\n            validator: \"[0-9A-Za-z!#$%&'*+/=?^_`{|}~\\-]\",\n            casing: \"lower\"\n          }\n        }\n      });\n    /************* 2  ***********/\n        // $('input[type=\"email\"]').inputmask({\n        //     regex: \"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+.[A-Za-z]+$\"\n        // });\n    /************* 3  ***********/\n    //$('input[type=\"email\"]').inputmask({\"mask\": \"[a-zA-Z0-9._%-]+@[a-zA-Z0-9-]+\\.[a-zA-Z]{2,4}\"});\n    $('input[type=\"tel\"]').inputmask({\"mask\": \"+7 (999) 999-9999\"}); //specifying options\n\n\n\n/////////////////////////////////////////////////////////////////////////////\n// ***********  Email validation   *************//\n/////////////////////////////////////////////////////////////////////\nfunction validation() {\n    var form = document.getElementById('form');\n    var email_1 = document.getElementById('email').value;\n    var text = document.getElementById('text3');\n    var pattern = /^[^ ]+@[^ ]+\\.[a-z]{2,3}$/;\n\n    if (email_1.match(pattern)) {\n        form.classList.add('valid');\n        form.classList.remove('invalid');\n        text.innerHTML = 'Ваш e-mail верный';\n        text.style.color = 'green';\n    } else {\n        form.classList.remove('valid');\n        form.classList.add('invalid');\n        text.innerHTML = 'Введите пожалуйста правильный e-mail';\n        text.style.color = '#800009';\n    }\n\n    if (email_1 == \"\") {\n        form.classList.remove('valid');\n        form.classList.remove('invalid');\n        text.innerHTML = '&nbsp;';\n        text.style.color = 'transparent';\n    }\n}\n\nform.onkeyup = function() {\n  // console.log(email.value);\n    validation();\n};\n\n\n});\n\n\n\n\n\n//# sourceURL=webpack://brainscloud/./src/assets/js/mask.js?\n}");

/***/ }),

/***/ "./src/assets/js/swipers.js":
/*!**********************************!*\
  !*** ./src/assets/js/swipers.js ***!
  \**********************************/
/***/ (function() {

eval("{const swiper = new Swiper('.expertise__swiper', {\n  // Optional parameters\n  slidesPerView: 5.2,\n  direction: 'horizontal',\n  loop: true,\n  spaceBetween: 15,\n  grabCursor: true,\n // centeredSlides: true,\n  autoplay: {\n    delay: 2500,\n    disableOnInteraction: false,\n  },\n\n    breakpoints: {\n        // when window width is >= 320px\n        320: {\n            slidesPerView: 1,\n            spaceBetween: 10,\n            slideToClickedSlide: true,\n        },\n        // when window width is >= 480px\n        480: {\n            slidesPerView: 1.5,\n            spaceBetween: 10,\n            slideToClickedSlide: true,\n        },\n        // when window width is >= 640px\n        740: {\n            slidesPerView: 2.5,\n            spaceBetween: 10,\n            slideToClickedSlide: true,\n        },\n          // when window width is >= 640px\n        1200: {\n            slidesPerView: 3.5,\n            spaceBetween: 15,\n            slideToClickedSlide: true,\n        },\n        1400: {\n            slidesPerView: 5.2,\n            spaceBetween: 15,\n            slideToClickedSlide: true,\n        },\n    }\n\n});\n\n// SWIPER FOR REVIEWS\n\nconst swiper3 = new Swiper('.reviews__swiper', {\n  // Optional parameters\n  slidesPerView: 3.6,\n  direction: 'horizontal',\n  loop: true,\n  spaceBetween: 20,\n  grabCursor: true,\n  //centeredSlides: true,\n  autoplay: {\n    delay: 2500,\n    disableOnInteraction: false,\n  },\n\n  breakpoints: {\n            // when window width is >= 320px\n            320: {\n                slidesPerView: 1,\n                spaceBetween: 20,\n                slideToClickedSlide: true,\n               // centeredSlides: true,\n            },\n            // when window width is >= 480px\n            480: {\n                slidesPerView: 1.5,\n                spaceBetween: 20,\n                slideToClickedSlide: true,\n               // centeredSlides: true,\n            },\n            // when window width is >= 640px\n            740: {\n                slidesPerView: 2.3,\n                spaceBetween: 20,\n                slideToClickedSlide: true,\n              //  centeredSlides: false,\n            },\n             // when window width is >= 640px\n            1200: {\n                slidesPerView: 3.6,\n                spaceBetween: 20,\n                slideToClickedSlide: true,\n             //   centeredSlides: false,\n            },\n        }\n\n});\n\n\n//  experts\nvar swiperExperts = new Swiper(\".experts__slider\", {\n    effect: \"coverflow\",\n    loop: true,\n    dots: true,\n    autoplay: {     //add\n        delay: 2500,   //add\n    },    \n    grabCursor: true,\n    centeredSlides: false,\n    slidesPerView: 5.7,\n    spaceBetween: 20,\n    coverflowEffect: {\n      rotate: 0,\n      stretch: 0,\n      depth: 100,\n      modifier: 0,\n      slideShadows: false,\n    },\n    navigation: {\n        nextEl: '#sw1left',\n        prevEl: '#sw1right'\n    },\n     breakpoints: {\n        0: {\n          slidesPerView: 1,\n         \n          \n        },\n        468: {\n          slidesPerView: 1.5,\n          spaceBetween: 10,\n        },\n        968: {\n          slidesPerView: 3.7,\n          spaceBetween: 10,\n        },\n        1200: {\n          slidesPerView: 5.7,\n          spaceBetween: 20,\n        },\n      },\n  });\n\n//# sourceURL=webpack://brainscloud/./src/assets/js/swipers.js?\n}");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	__webpack_modules__["./src/assets/js/accordeon.js"]();
/******/ 	__webpack_modules__["./src/assets/js/aos.js"]();
/******/ 	__webpack_modules__["./src/assets/js/app.js"]();
/******/ 	__webpack_modules__["./src/assets/js/cases2.js"]();
/******/ 	__webpack_modules__["./src/assets/js/countup.js"]();
/******/ 	__webpack_modules__["./src/assets/js/file2.js"]();
/******/ 	__webpack_modules__["./src/assets/js/filtersslide.js"]();
/******/ 	__webpack_modules__["./src/assets/js/mask.js"]();
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["./src/assets/js/swipers.js"]();
/******/ 	
/******/ })()
;