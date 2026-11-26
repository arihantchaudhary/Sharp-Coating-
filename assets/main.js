const menu = document.querySelector('.menu-button');
const nav = document.getElementById('navigation');
menu.addEventListener('click',()=>{
 const open = menu.getAttribute('aria-expanded') !== 'true';
 menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');
 menu.querySelector('use').setAttribute('href',open?'#close':'#menu');nav.classList.toggle('open',open);
});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{if(menu.getAttribute('aria-expanded')==='true')menu.click()}));
const dropdownButtons = document.querySelectorAll('.nav-drop-toggle');
function setDropdown(button, open) {
 button.setAttribute('aria-expanded', String(open));
 document.getElementById(button.getAttribute('aria-controls')).hidden = !open;
}
dropdownButtons.forEach(button => {
 button.addEventListener('click', () => {
   const open = button.getAttribute('aria-expanded') !== 'true';
   dropdownButtons.forEach(other => setDropdown(other, other === button && open));
 });
});
document.addEventListener('click', event => {
 dropdownButtons.forEach(button => {
   if (!button.closest('.nav-dropdown').contains(event.target)) setDropdown(button, false);
 });
});
document.addEventListener('keydown', event => {
 if (event.key === 'Escape') dropdownButtons.forEach(button => {
   if (button.getAttribute('aria-expanded') === 'true') {
     setDropdown(button, false);
     button.focus();
   }
 });
});
document.getElementById('partnership-form').addEventListener('submit', e => {
 e.preventDefault();
 const status = document.querySelector('.form-status');
 status.hidden = false; status.textContent = 'This is a layout preview. Enquiry submission will be connected during development.';
});
