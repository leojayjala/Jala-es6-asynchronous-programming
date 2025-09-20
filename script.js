
(function () {
  const jsonData = {
    "students": [
      { "id": 1, "name": "Ana", "age": 20, "course": "Computer Science" },
      { "id": 2, "name": "Mark", "age": 22, "course": "Information Technology" },
      { "id": 3, "name": "John", "age": 19, "course": "Software Engineering" },
      { "id": 4, "name": "Maria", "age": 23, "course": "Data Science" },
      { "id": 5, "name": "James", "age": 21, "course": "Cybersecurity" }
    ],
    "courses": [
      { "id": 101, "title": "Computer Science", "description": "Study of algorithms, programming, and computing systems." },
      { "id": 102, "title": "Information Technology", "description": "Focus on managing and deploying computer systems and networks." },
      { "id": 103, "title": "Software Engineering", "description": "Application of engineering principles to software development." },
      { "id": 104, "title": "Data Science", "description": "Exploration of data analysis, visualization, and machine learning." },
      { "id": 105, "title": "Cybersecurity", "description": "Protection of systems, networks, and programs from cyber threats." }
    ],
    "instructors": [
      { "id": 1, "name": "John Rey Silverio", "subject": "Modern JavaScript & Next.js Prerequisites" },
      { "id": 2, "name": "Maria Santos", "subject": "Data Science Fundamentals" },
      { "id": 3, "name": "Carlos Dela Cruz", "subject": "Cybersecurity and Networks" }
    ]
  };

  
  const dataUrl =
    'data:application/json;charset=utf-8,' +
    encodeURIComponent(JSON.stringify(jsonData));

  function setStatus(text) {
    const s = document.getElementById('status');
    if (s) s.textContent = text;
  }

  class DataFetcher {
    constructor(url) {
      this.url = url;
    }

    fetchWithThen() {
      setStatus('Loading (.then)...');
      fetch(this.url)
        .then(response => {
          if (!response.ok) throw new Error('Network response was not ok');
          return response.json();
        })
        .then(data => {
          this.displayData(data);
          setStatus('Loaded (.then)');
        })
        .catch(err => {
          console.error(err);
          setStatus('Error: ' + err.message);
        });
    }

    async fetchWithAsync() {
      setStatus('Loading (async/await)...');
      try {
        const response = await fetch(this.url);
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        this.displayData(data);
        setStatus('Loaded (async/await)');
      } catch (err) {
        console.error(err);
        setStatus('Error: ' + err.message);
      }
    }

    displayData(data) {
      this.renderList('students', data.students.map(s => `${s.name} (${s.age}) - ${s.course}`));
      this.renderList('courses', data.courses.map(c => `${c.title}: ${c.description}`));
      this.renderList('instructors', data.instructors.map(i => `${i.name} - ${i.subject}`));
    }

    renderList(id, items) {
      const ul = document.getElementById(id);
      if (!ul) return;
      ul.innerHTML = '';
      items.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        ul.appendChild(li);
      });
    }
  }

  function init() {
    const df = new DataFetcher(dataUrl);
    const thenBtn = document.getElementById('load-then');
    const asyncBtn = document.getElementById('load-async');

    if (thenBtn) thenBtn.addEventListener('click', () => df.fetchWithThen());
    if (asyncBtn) asyncBtn.addEventListener('click', () => df.fetchWithAsync());
    setStatus('Ready');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

