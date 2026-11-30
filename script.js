document.querySelectorAll('.accordion-header').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.parentElement;
        const isActive = item.classList.contains('active');
        document.querySelectorAll('.accordion-item').forEach(el => {
          el.classList.remove('active');
          el.querySelector('.symbol').textContent = '+';
        });
        if (!isActive) {
          item.classList.add('active');
          btn.querySelector('.symbol').textContent = '−';
        }
      });
    });
