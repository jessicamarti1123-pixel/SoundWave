let color = 'Negro espacial';
const cart = {};
const $ = id => document.getElementById(id);
const money = n => '$' + n.toLocaleString('es-MX') + ' MXN';
document.querySelectorAll('.swatch').forEach(button => {
  button.onclick = () => {
    document.querySelectorAll('.swatch').forEach(s => s.classList.remove('selected'));
    button.classList.add('selected');
    color = button.dataset.name;
    $('colorName').textContent = color;
    $('light').setAttribute('stop-color', button.dataset.light);
    $('dark').setAttribute('stop-color', button.dataset.dark);
  };
});
function render() {
  const count = Object.values(cart).reduce((a,b) => a+b, 0);
  $('count').textContent = count;
  $('total').textContent = money(count * 899);
  $('items').textContent = count ? '' : 'Tu carrito está vacío.';
  Object.keys(cart).forEach(key => {
    const row = document.createElement('div'); row.className = 'line';
    const label = document.createElement('span'); label.textContent = key + ' × ' + cart[key]; row.appendChild(label);
    const controls = document.createElement('div');
    [-1,1].forEach(change => {
      const button = document.createElement('button'); button.textContent = change === 1 ? '+' : '−';
      button.onclick = () => { cart[key] += change; if(cart[key] <= 0) delete cart[key]; render(); };
      controls.appendChild(button);
    });
    row.appendChild(controls); $('items').appendChild(row);
  });
  $('checkout').disabled = !count;
  $('notice').textContent = '';
}
$('add').onclick = () => { cart[color] = (cart[color] || 0) + 1; render(); $('message').textContent = '✓ Producto agregado correctamente'; };
$('cartBtn').onclick = () => { $('panel').hidden = !$('panel').hidden; if(!$('panel').hidden) $('panel').scrollIntoView({behavior:'smooth'}); };
$('close').onclick = () => { $('panel').hidden = true; };
$('checkout').onclick = () => { $('notice').textContent = 'Compra simulada. No se realizará ningún cobro.'; };
render();
