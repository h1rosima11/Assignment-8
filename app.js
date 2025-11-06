$(function(){
    const page = location.pathname.split('/').pop().replace('.html','') || 'index';
    $(`.main-nav .nav-link[data-active="${page}"]`).addClass('active');
  
    const $back = $('.back-to-top');
    $(window).on('scroll', function() { if(window.scrollY > 300){ $back.fadeIn(200); } else { $back.fadeOut(200); } });
    $back.hide();
  
    $('.fade-demo').on('click', function(){
      const img = $(this).closest('.case-card').find('img').first();
      img.fadeTo(150, 0.4).delay(150).fadeTo(150, 1);
    });
  
    $('.view-btn').on('click', function(){
      $('#lightboxImg').attr('src', $(this).data('img'));
      const modal = new bootstrap.Modal('#lightbox');
      modal.show();
    });
  
    $('[data-filter]').on('click', function(){
      $('[data-filter]').removeClass('active'); $(this).addClass('active');
      const cat = $(this).data('filter');
      $('.project-card').each(function(){ const show = (cat === 'all') || $(this).data('cat') === cat; $(this).toggle(show); });
    });
  


    $(function () {
        $('#toggleReviews').on('click', function () {
          const $btn = $(this);
          const expanded = $btn.attr('data-expanded') === '1';
      
          // плавно показать/скрыть второй ряд
          $('#moreReviews').stop(true, true).slideToggle(220, function () {
            // после анимации переключаем атрибут и текст
            if (expanded) {
              $btn.attr('data-expanded', '0').text('Показать все');
            } else {
              $btn.attr('data-expanded', '1').text('Скрыть');
            }
          });
        });
      });
      
  
    const io = new IntersectionObserver(entries=>{ entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); } }); }, {threshold:.15});
    document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
  
    function validateEmail(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
    function handleForm($form){
      $form.on('submit', function(e){
        e.preventDefault();
        const data = Object.fromEntries(new FormData(this).entries());
        let ok = true, msg = [];
        if(data.email !== undefined && !validateEmail(data.email)){ ok=false; msg.push('Укажите корректный email.'); }
        for(const k of Object.keys(data)){ if(!String(data[k]).trim()) { ok=false; msg.push('Заполните все поля.'); break; } }
        const $m = $(this).find('.form-msg');
        if(ok){ $m.text('Заявка отправлена ✓ (демо)').css({color:'#0f0'}).hide().fadeIn(150); this.reset(); }
        else{ $m.text(msg.join(' ')).css({color:'#ff6b6b'}).hide().fadeIn(150); }
      });
    }
    handleForm($('#homeCtaForm')); handleForm($('#contactForm'));
    $('#clearForm').on('click', function(){ $('#contactForm')[0].reset(); $('.form-msg').empty(); });
  });
  