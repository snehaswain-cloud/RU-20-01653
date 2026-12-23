// Fill the page from student.json (works on GitHub Pages or a local server)
function fillList(id, items) {
  document.getElementById(id).replaceChildren(...items.map(item => {
    const li = document.createElement('li');
    li.textContent = item;
    return li;
  }));
}

fetch('student.json')
  .then(response => response.json())
  .then(student => {
    document.getElementById('name').textContent = student.name;
    document.getElementById('aboutText').textContent = student.about;
    const email = document.getElementById('email');
    email.textContent = student.email;
    email.href = 'mailto:' + student.email;
    fillList('eduList', student.education);
    fillList('skillList', student.skills);
  })
  .catch(() => console.log('Open through a server to load student.json'));
