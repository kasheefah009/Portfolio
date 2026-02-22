   const btn = document.getElementById('menu-toggle');
  const menu = document.getElementById('harmbuger');

  btn.addEventListener('click', function() {
    console.log("Button clicked!"); // Look in your browser console (F12)
    menu.classList.toggle('show-me');
  });