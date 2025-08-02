const links = document.querySelectorAll('.has-tooltip');

links.forEach(link => {
    let tooltip = `<div class="tooltip" style="left: ${link.offsetLeft}px; top: ${link.offsetTop + 20}px">${link.title}</div>`;
    link.insertAdjacentHTML('afterend', tooltip);
    
    link.addEventListener('click', (event) => {
        event.preventDefault();
        document.querySelectorAll('.tooltip').forEach(t => t.classList.remove('tooltip_active'));
        link.nextElementSibling.classList.add('tooltip_active');
    })
});
