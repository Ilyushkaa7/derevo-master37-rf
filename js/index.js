document.addEventListener('DOMContentLoaded', () => {
  const heroTexts = [
    "Натуральные материалы высокого качества",
    "Точная ручная работа мастеров",
    "Индивидуальные проекты под ваши задачи",
    "Короткие сроки выполнения работ",
    "Гарантия качества на все работы"
  ];

  const philosophyTexts = [
    "Ваше удовлетворение — наш главный показатель успешной работы.",
    "Создаем не просто изделия, а атмосферу уюта и гармонии в вашем доме.",
    "Внимание к деталям и понимание потребностей каждого клиента.",
    "Реализуем ваши идеи в дереве с максимальной точностью и заботой.",
    "Работаем качественно и в оговоренные сроки."
  ];

  function typeEffect(textArray, elementId, speed, pause) {
    const el = document.getElementById(elementId);
    if (!el) return;

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
      const currentText = textArray[textIndex];

      if (!isDeleting && charIndex < currentText.length) {
        el.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
        setTimeout(type, speed);
      } else if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        setTimeout(type, pause);
      } else if (isDeleting && charIndex > 0) {
        el.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
        setTimeout(type, speed / 2);
      } else {
        isDeleting = false;
        textIndex = (textIndex + 1) % textArray.length;
        setTimeout(type, 500);
      }
    }

    type();
  }

  typeEffect(heroTexts, "typingText", 50, 2000);
  typeEffect(philosophyTexts, "philosophyTyping", 45, 3000);

  const cards = document.querySelectorAll('.service-item, .product-item, .feature, .promo-block');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
  });
});
