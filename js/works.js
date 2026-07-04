$(document).ready(function() {
  // Фильтрация по категориям
  $('.tabs a').click(function(e) {
    e.preventDefault();
    
    var theFilter = $(this).data('filter');
    
    $('.tabs a').removeClass('active');
    $(this).addClass('active');
    
    if (theFilter === undefined || theFilter === '.all') {
      $('.portfolio li').show();
    } else {
      $('.portfolio li').hide();
      $(theFilter).show();
    }
  });
  
  // Лайтбокс - открытие изображения в большом размере
  $('.lightbox').click(function(e) {
    e.preventDefault();
    var imgSrc = $(this).attr('href');
    window.open(imgSrc, '_blank');
  });
  
  // Анимация появления элементов
  $('.portfolio li').each(function(index) {
    $(this).css('opacity', '0');
    $(this).css('transform', 'translateY(20px)');
    $(this).css('transition', 'all 0.4s ease ' + (index * 0.05) + 's');
  });
  
  setTimeout(function() {
    $('.portfolio li').css('opacity', '1');
    $('.portfolio li').css('transform', 'translateY(0)');
  }, 100);
});
