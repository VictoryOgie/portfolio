document.addEventListener('DOMContentLoaded', function () {

  // 1. Project filtering and live search.
  const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
  const searchBox = document.getElementById('projectSearch');
  const resultCount = document.getElementById('resultCount');
  const noResults = document.getElementById('noResults');
  const projects = Array.from(document.querySelectorAll('.project-item'));

  function updateProjects() {
    const query = searchBox.value.trim().toLowerCase();
    const selectedCategory = document.querySelector('[data-filter].active').dataset.filter;
    let visible = 0;

    projects.forEach(function (project) {
      const categoryMatches = selectedCategory === "all" || project.dataset.category === selectedCategory;
      const searchMatches = project.dataset.search.includes(query);
      const show = categoryMatches && searchMatches;
      project.classList.toggle('d-none', !show);
      if (show) visible += 1;
    });

    resultCount.textContent = 'Showing ' + visible + ' project' + (visible === 1 ? '' : 's');
    noResults.classList.toggle('d-none', visible !== 0);
  }

  if (filterButtons.length > 0 && searchBox) {
    filterButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        filterButtons.forEach(function (otherButton) {
          const active = otherButton === button;
          otherButton.classList.toggle('btn-dark', active);
          otherButton.classList.toggle('btn-outline-dark', !active);
          otherButton.classList.toggle('active', active);
          otherButton.setAttribute('aria-pressed', String(active));
        });
        updateProjects();
      });
    });

    searchBox.addEventListener('input', updateProjects);
    updateProjects();
  }

  // 2. Contact form validation and confirmation.
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formSuccess');

  if (form && feedback) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      feedback.classList.add('d-none');
      form.classList.add('was-validated');

      if (!form.checkValidity()) {
        const firstInvalid = form.querySelector(':invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const values = new FormData(form);
      const firstName = String(values.get('fullName')).trim().split(/\s+/)[0];
      feedback.textContent = 'Thanks, ' + firstName +
        '! Your message passed validation. This is a portfolio demo, so no email was sent.';
      feedback.classList.remove('d-none');
      feedback.focus();

      form.reset();
      form.classList.remove('was-validated');
    });
  }

});
