$(document).ready(function(){
 
    'use strict';

    $('.navbar li a').click(function(e){

        e.preventDefault();

        $('html, body').animate({

            scrollTop: $('#' + $(this).data('scroll')).offset().top + 1
        }, 1000);

    });

    $(window).scroll(function(){

        $('section').each(function(){
            
            if ($(window).scrollTop() > $(this).offset().top) {

                var block = $(this).attr('id');

                $('.navbar a').removeClass('active');

                $('.navbar li a[data-scroll="' + block + '"]').addClass('active');
            }

        });     
});


$(document).ready(function(){
  $('.blog .container li .link').on('click', function(){
     $(this).addClass('active').siblings().removeClass('active');
     $('.blog .container .show div').fadeOut();
     $($(this).data('content')).fadeIn();
  });

});
// $(document).ready(function(){
 
//  if ($(window).scrollTop() === 5){

//     $('nav')addClass('sticky').removeClass('navbar');
//  };

// });







var top = $('.top');
if($(window).scrollTop() >= 400) {

    top.fadeIn(500);

}else{

    top.fadeOut(500);

}
});

$('.top').click(function(){

$('html, body').animate({

scrollTop:0

});

});

$('.pop').click(function(){
    $('.popup').fadeIn(500);
   
   $('.popup .close').click(function(){
 
$('.popup').fadeOut(500);

   });

   });

$('.popup .exit').click(function(){
 
 $('.popup').fadeOut(1000);

});

$(document).ready(function(){
       
$('.open-nav').on('click', function(){

$('.nav-content').animate({ width:'35%'}, 500)

});
});


$(document).ready(function(){
       
$('.close-nav').on('click', function(){

$('.nav-content').animate({ width:'0'}, 500)

});
});