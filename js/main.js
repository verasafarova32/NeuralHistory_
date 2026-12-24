
const el = document.querySelector('#events');
events.forEach(([year, title, desc, period, refs]) => {
    const d = document.createElement('details');
    d.dataset.period = period;
   
    const links = refs.map(ref =>
        `<a href="#source-${ref + 1}" aria-label="Источник ${ref + 1}">[${ref + 1}]</a>`
    ).join(' ');
    d.innerHTML = `<summary><span>${year}</span>${title}</summary><p>${desc} ${links}</p>`;
    el.append(d);
});


const buttons = document.querySelectorAll('[data-filter]');
buttons.forEach(b => {
    b.onclick = () => {
        buttons.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        el.querySelectorAll('details').forEach(d => {
            d.hidden = b.dataset.filter !== 'all' && d.dataset.period !== b.dataset.filter;
        });
    };
});


sources.forEach(([name, url], index) => {
    const li = document.createElement('li');
    li.id = `source-${index + 1}`;
    const a = document.createElement('a');
    a.href = url;
    a.textContent = name;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    li.append(a);
    document.querySelector('#refs').append(li);
});
