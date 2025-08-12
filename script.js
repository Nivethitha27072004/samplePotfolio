// Dark Mode Toggle
const toggleDarkMode = () => {
    document.body.classList.toggle('dark-mode');
};

// dark mode button
const darkMode = document.createElement('button');
darkMode.innerText = 'Toggle Mode';
darkMode.style.position = 'fixed';
darkMode.style.bottom = '20px';
darkMode.style.right = '20px';
darkMode.style.padding = '10px';
darkMode.style.backgroundColor = '#0d0f10ff';
darkMode.style.color = 'white';
darkMode.style.borderRadius = '5px';
darkMode.style.cursor = 'pointer';

darkMode.onclick = toggleDarkMode;
document.body.appendChild(darkMode);


// Dark mode style
const darkStyle = document.createElement('style');
darkStyle.innerHTML = `
.dark-mode {
    background-color: #1c1b1bff;
    color: #f5f5f5;
}
.dark-mode table {
    background-color: #2c2c2c;
}
.dark-mode header, .dark-mode footer {
    background-color: #111;
}

`;
document.head.appendChild(darkStyle);


// Top Button
const scrollButton = document.createElement('button');
scrollButton.innerText = 'Move Top';
scrollButton.style.position = 'fixed';
scrollButton.style.bottom = '60px';
scrollButton.style.right = '20px';
scrollButton.style.padding = '10px';
scrollButton.style.backgroundColor = '#0b0b0cff';
scrollButton.style.color = 'white';
scrollButton.style.borderRadius = '5px';
scrollButton.style.cursor = 'pointer';

scrollButton.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
//added
document.body.appendChild(scrollButton);
//when it is srolled down >
window.onscroll = () => {
   scrollButton.style.display = window.scrollY > 50 ? 'block' : 'none';
};