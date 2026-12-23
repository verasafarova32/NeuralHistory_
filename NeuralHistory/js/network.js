
const layers = [[55, [40, 80, 120]], [200, [20, 60, 100, 140]], [345, [60, 100]]];
const ns = 'http://www.w3.org/2000/svg';


function shape(tag, attrs, id) {
    const e = document.createElementNS(ns, tag);
    Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
    document.getElementById(id).append(e);
}


layers.forEach(([x, ys], i) => {
    ys.forEach(y => {
        if (i < layers.length - 1) {
            layers[i + 1][1].forEach(z => shape('line', {
                x1: x, y1: y, x2: layers[i + 1][0], y2: z
            }, 'edges'));
        }
        shape('circle', {
            cx: x, cy: y, r: 10,
            fill: ['#7dd3fc', '#a78bfa', '#5eead4'][i]
        }, 'nodes');
    });
});
