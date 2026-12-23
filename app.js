const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const rub = n => n.toLocaleString('ru-RU') + ' ₽';
const services = [
 ['Полировка кузова',18000,'Убираем мелкие следы моек и возвращаем глубину цвета. Подбираем пасту и круг на тестовом участке.'],
 ['Керамическое покрытие',24000,'Обезжириваем кузов и наносим защитный состав. Вода собирается в капли, грязь легче смывается.'],
 ['Защитная плёнка',65000,'Закрываем передний бампер, зеркала и капот прозрачным полиуретаном. Заворачиваем плёнку за края деталей, где позволяет геометрия.'],
 ['Детейлинг салона',14000,'Чистим сиденья, ковролин и потолок. Восстанавливаем матовую фактуру кожи и наносим защиту.']
];
const positions = ['0 0','100% 0','0 50%','100% 50%'];
services.forEach(([name,price,description],i)=>{
 $('#items').insertAdjacentHTML('beforeend',`
 <button class="row" aria-controls="info${i}" aria-expanded="false"><small>0${i+1}</small>${name}<i aria-hidden="true">+</i></button>
 <div class="details" id="info${i}" style="--position:${positions[i]}" hidden><p>${description}</p><a href="#calc">от ${rub(price)} · В расчёт <svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 17 17 3M4 3H17V16"/></svg></a></div>`);
 $('#checks').insertAdjacentHTML('beforeend',`<label class="choice"><input type="checkbox" ${i===0?'checked':''}>${name}<span></span></label>`);
});
function reveal(i){
 const pic=$('.preview');
 pic.className='photo preview p'+i;
 pic.setAttribute('aria-label',services[i][0]);
}
const rows=all('.row'), checks=all('.choice input');
rows.forEach((row,i)=>{
 row.onmouseenter=()=>reveal(i);
 row.onfocus=()=>reveal(i);
 row.onclick=()=>{
  const show=row.nextElementSibling.hidden;
  rows.forEach((el,j)=>{
   const open=show && i===j;
   el.nextElementSibling.hidden=!open;
   el.setAttribute('aria-expanded',open);
   el.lastElementChild.textContent=open?'−':'+';
  });
  reveal(i);
 };
 row.nextElementSibling.querySelector('a').onclick=()=>{checks[i].checked=true;calculate()};
});
rows[0].click();
function calculate(){
 let total=0;
 checks.forEach((c,i)=>{
  const price=services[i][1]*Number($('#size').value);
  c.nextElementSibling.textContent=rub(price);
  if(c.checked)total+=price;
 });
 $('#sum').textContent=rub(total);
}
$('#calc').onchange=calculate;
calculate();
$('.wipe input').oninput=e=>$('.wipe').style.setProperty('--pos',e.target.value+'%');
const slides=[['hero','', 'Mercedes-AMG GT, заднее крыло'],['gt','side','Mercedes-AMG GT, общий вид'],['after','detail','Капот после полировки']];
let current=0;
all('[data-dir]').forEach(b=>b.onclick=()=>{
 current=(current+Number(b.dataset.dir)+slides.length)%slides.length;
 const [src,mode,alt]=slides[current];
 $('.vehicle').className='vehicle '+mode;
 $('#car').src='assets/'+src+'.webp';
 $('#car').alt=alt;
 $('#num').textContent='0'+(current+1);
});
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
$('nav').onclick=()=>{if($('nav').classList.contains('open'))$('#menu').click()};
const dialog=$('dialog'), form=$('form'), date=$('[type=date]');
all('[data-book]').forEach(el=>el.onclick=()=>{
 form.hidden=false;
 $('#result').hidden=true;
 const now=new Date();
 date.min=new Date(+now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
 const chosen=services.filter((_,i)=>checks[i].checked).map(s=>s[0]);
 $('#summary').textContent=chosen.length?chosen.join(', ')+' · '+$('#sum').textContent:'Консультация по подбору услуг';
 dialog.showModal();
});
form.onsubmit=e=>{
 e.preventDefault();
 form.hidden=true;
 $('#result').hidden=false;
 $('#result p').textContent=form.elements[0].value+' · '+date.value.split('-').reverse().join('.')+'. Это пример заявки. Запись не создана.';
 $('#result button').focus();
};
all('.close,#result button').forEach(b=>b.onclick=()=>dialog.close());
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const car=$('.vehicle');
 addEventListener('scroll',()=>car.style.setProperty('--shift',Math.max(0,Math.min(scrollY*.064,innerWidth*.035))+'px'),{passive:true});
}
