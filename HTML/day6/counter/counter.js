let value = 0;
function update(num) {
    value = value + num;
    if(value < 0) value = 0;

    document.getElementById('count').innerText = value;
}

const btn = document.getElementById('themeBtn');
btn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
})