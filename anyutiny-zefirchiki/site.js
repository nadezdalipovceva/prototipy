const works = [
 {id:'tulips',name:'Зефирные тюльпаны',type:'bouquets',note:'Букет · диаметр 20 см',info:'В этой работе Анна собрала букет из нежно-розовых зефирных тюльпанов.',post:736},
 {id:'assorti',name:'Букет-ассорти',type:'bouquets',note:'Букет · диаметр 25 см',info:'Пример сочетания нескольких зефирных цветов в одном букете. Диаметр этой работы — 25 см.',post:748},
 {id:'peonies',name:'Пионы и гортензии',type:'bouquets',note:'Букет · три вида цветов',info:'Белые пионы, фиолетовая гортензия и сиреневые ранункулюсы в одном букете.',post:811},
 {id:'flower-box',name:'Цветы в боксе',type:'boxes',note:'Композиция · бокс-переноска',info:'Зефирная композиция, которую Анна оформила в боксе-переноске.',post:773}
];
const grid=document.querySelector('#gallery'), modal=document.querySelector('dialog'), choice=document.querySelector('#choice');
let activeWork;
for(const work of works){
 const button=document.createElement('button');button.type='button';button.className='work';button.dataset.type=work.type;
 button.innerHTML='<img loading="lazy" src="images/'+work.id+'.jpg" alt=""><strong>'+work.name+'</strong><small>'+work.note+' ↗</small>';
 button.addEventListener('click',()=>{activeWork=work;document.querySelector('#detail-name').textContent=work.name;document.querySelector('#detail-info').textContent=work.info;const photo=document.querySelector('#detail-photo');photo.src='images/'+work.id+'.jpg';photo.alt=work.name;document.querySelector('#source').href='https://vk.ru/wall-211213569_'+work.post;modal.showModal()});
 grid.append(button);choice.add(new Option(work.name,work.name));
}
for(const chip of document.querySelectorAll('.chip'))chip.addEventListener('click',()=>{for(const other of document.querySelectorAll('.chip'))other.setAttribute('aria-pressed',String(other===chip));for(const card of grid.children)card.hidden=chip.dataset.type!=='all'&&card.dataset.type!==chip.dataset.type;document.querySelector('#results').textContent='Работ в подборке: '+[...grid.children].filter(c=>!c.hidden).length});
document.querySelector('.close').onclick=()=>modal.close();
document.querySelector('#pick').onclick=()=>{choice.value=activeWork.name;choice.dispatchEvent(new Event('input',{bubbles:true}));modal.close();location.hash='order';choice.focus()};
const form=document.querySelector('form'), draft=document.querySelector('#draft'), message=document.querySelector('#message'),statusLine=document.querySelector('#copy-status');
form.oninput=()=>{draft.hidden=true;statusLine.textContent=''};
form.onsubmit=e=>{e.preventDefault();const date=form.elements.day.value;const when=date?date.split('-').reverse().join('.'):'пока выбираю дату';message.value='Анна, здравствуйте! Хочу заказать зефирные цветы. '+(choice.value?'Мне понравилась работа «'+choice.value+'». ':'Помогите, пожалуйста, выбрать композицию. ')+'Город — '+form.elements.city.value+'. Дата — '+when+'. Подскажите, пожалуйста, стоимость и как можно получить заказ.';draft.hidden=false;message.focus()};
document.querySelector('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(message.value);statusLine.textContent='Сообщение скопировано.'}catch{message.focus();message.select();statusLine.textContent='Текст выделен. Скопируйте его с помощью меню или клавиш Ctrl+C.'}};

