"use strict";

$(document).ready(function () {
	// Scroll up button
	if (!!$.prototype.scrollUp) {
		$.scrollUp();
	}

	// Mobile navigation
	$("#mobile-nav").html($("#main-nav").html());
	$("#mobile-nav-trigger span").on("click",function() {
		if ($("nav#mobile-nav ul").hasClass("expanded")) {
			$("nav#mobile-nav ul.expanded").removeClass("expanded").slideUp(250);
			$(this).removeClass("open");
		} else {
			$("nav#mobile-nav ul").addClass("expanded").slideDown(250);
			$(this).addClass("open");
		}
	});

	$("#mobile-nav").html($("#main-nav").html());
	$("#mobile-nav ul a").on("click",function() {
		if ($("nav#mobile-nav ul").hasClass("expanded")) {
			$("nav#mobile-nav ul.expanded").removeClass("expanded").slideUp(250);
			$("#mobile-nav-trigger span").removeClass("open");
		}
	});

	// Sticky navigation
	if (!!$.prototype.stickyNavbar) {
		$('#site-header').stickyNavbar();
	}

	$('#main-content').waypoint(function (direction) {
		if (direction === 'down') {
			$('#site-header').addClass('nav-solid fadeInDown');
		}
		else {
			$('#site-header').removeClass('nav-solid fadeInDown');
		}
	});

});


// Preloader and animations
$(window).on('load', function () {
	$('#preloader-status').fadeOut();
	$('#page-preloader').delay(350).fadeOut('slow');
	$('body').delay(350).css({'overflow-y': 'visible'});

	// WOW animations
	if (typeof WOW === 'function') {
		new WOW().init();
	}

	// Parallax effects
	if (!!$.prototype.enllax) {
		$(window).enllax();
	}

});
