(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();


    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.sticky-top').css('top', '0px');
        } else {
            $('.sticky-top').css('top', '-100px');
        }
    });
    
    
    // Dropdown on mouse hover
    const $dropdown = $(".dropdown");
    const $dropdownToggle = $(".dropdown-toggle");
    const $dropdownMenu = $(".dropdown-menu");
    const showClass = "show";
    
    $(window).on("load resize", function() {
        if (this.matchMedia("(min-width: 992px)").matches) {
            $dropdown.hover(
            function() {
                const $this = $(this);
                $this.addClass(showClass);
                $this.find($dropdownToggle).attr("aria-expanded", "true");
                $this.find($dropdownMenu).addClass(showClass);
            },
            function() {
                const $this = $(this);
                $this.removeClass(showClass);
                $this.find($dropdownToggle).attr("aria-expanded", "false");
                $this.find($dropdownMenu).removeClass(showClass);
            }
            );
        } else {
            $dropdown.off("mouseenter mouseleave");
        }
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });


    // Date and time picker
    $('.date').datetimepicker({
        format: 'L'
    });
    $('.time').datetimepicker({
        format: 'LT'
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        center: false,
        margin: 25,
        dots: false,
        loop: true,
        nav: true,
        navText: [
            '<i class="fas fa-arrow-left"></i>',
            '<i class="fas fa-arrow-right"></i>'
        ],
        responsive: {
            0:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:3
            }
        }
    });

    // FAQ accordion toggle
    $(".faq-question").on("click", function () {
        var $item = $(this).closest(".faq-item");
        var isOpen = $item.hasClass("active");
        $(".faq-item").removeClass("active");
        $(".faq-answer").stop(true, true).slideUp(200);
        if (!isOpen) {
            $item.addClass("active");
            $item.find(".faq-answer").stop(true, true).slideDown(220);
        }
    });

    // Welcome Consultation Modal Popup on page load
    var $popup = $("#welcomePopup");
    if ($popup.length) {
        setTimeout(function () {
            $popup.addClass("show");
        }, 250);

        function closeWelcomePopup() {
            $popup.removeClass("show");
        }

        $("#welcomePopupCloseX, #welcomePopupCloseBtn").on("click", closeWelcomePopup);
        $popup.on("click", function (e) {
            if ($(e.target).is("#welcomePopup")) {
                closeWelcomePopup();
            }
        });
        $(document).on("keydown", function (e) {
            if (e.key === "Escape" && $popup.hasClass("show")) {
                closeWelcomePopup();
            }
        });
    }
    
})(jQuery);

