document.addEventListener('DOMContentLoaded', () => {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('mainNav');

  if (mobileMenuBtn && nav) {
    mobileMenuBtn.addEventListener('click', () => {
      nav.classList.toggle('active');
      mobileMenuBtn.innerHTML = nav.classList.contains('active') ? '✕' : '☰';
    });
  }

  document.addEventListener('click', (e) => {
    if (e.target.classList && e.target.classList.contains('nav-link')) {
      if (nav && nav.classList.contains('active')) {
        nav.classList.remove('active');
        if (mobileMenuBtn) {
          mobileMenuBtn.innerHTML = '☰';
        }
      }
    }
  });

  const phoneElements = document.querySelectorAll('#phoneBtn, #phoneBtnFooter, #phoneLink');
  
  function showCopyNotification() {
    const notification = document.createElement('div');
    notification.className = 'copy-notification';
    notification.textContent = 'Номер скопирован!';
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 2000);
  }
  
  function copyPhoneNumber(e) {
    const phoneNumber = '8 (4932) 261-002';
    
    function isMobileDevice() {
      return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    }
    
    if (!isMobileDevice()) {
      e.preventDefault();
      navigator.clipboard.writeText(phoneNumber)
        .then(() => {
          showCopyNotification();
        })
        .catch(() => {
          const textArea = document.createElement('textarea');
          textArea.value = phoneNumber;
          document.body.appendChild(textArea);
          textArea.select();
          document.execCommand('copy');
          document.body.removeChild(textArea);
          showCopyNotification();
        });
    }
  }
  
  phoneElements.forEach(el => {
    if (el) {
      el.addEventListener('click', copyPhoneNumber);
    }
  });

  const logo = document.querySelector('.logo-wrapper');
  if (logo) {
    logo.addEventListener('click', () => {
      window.location.href = 'index.html';
    });
  }
});
