(function(){
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* published service lists, copied from each unit page on drkadah.com */
  var units={
    skin:{name:'وحدة الأمراض الجلدية',list:['الالتهابات الفطرية والبكتيرية','الأمراض الجلدية الفيروسية','حساسية الجلد','علاج الأكزيما','علاج حب الشباب','علاج الوردية','علاج التصبغات']},
    kids:{name:'وحدة الأمراض الجلدية للأطفال',list:['أكزيما الأطفال','الوحمات','الالتهابات الجلدية','الوحمة الدموية']},
    light:{name:'وحدة العلاج الضوئي',list:['العلاج الضوئي ناروباند','العلاج بالإكزيمر ليزر']},
    surg:{name:'وحدة الجراحات الجلدية',list:['إزالة الشامات','إزالة الثآليل بالليزر','إصلاح شحمة الأذن','جراحة البهاق','العلاج بالتبريد','نانو فات']},
    laser:{name:'وحدة الليزر والتقنيات الضوئية',list:['إزالة الشعر بالليزر','إزالة التاتو','فراكشنال ليزر','تقنية ليبليز']},
    hair:{name:'وحدة الشعر والأظافر',list:['علاج تساقط الشعر','حقن البلازما','الميزوثيرابي','ريجينيرا','علاج الثعلبة','علاج الأظافر']},
    scar:{name:'وحدة علاج الندبات',list:['ندبات حب الشباب','ندبات الحروق','علامات التمدد','العلاج بالإكسوزوم','قطع الندبات']}
  };

  function render(sel,listEl){
    var u=units[sel.value];
    if(!u) return;
    listEl.innerHTML='';
    u.list.forEach(function(s){
      var li=document.createElement('li');
      li.textContent=s;
      listEl.appendChild(li);
    });
    listEl.setAttribute('aria-label','خدمات '+u.name);
  }

  var a=$('#pickA'), b=$('#pickB'), la=$('#listA'), lb=$('#listB');
  if(a && b){
    a.addEventListener('change',function(){ render(a,la); });
    b.addEventListener('change',function(){ render(b,lb); });
    render(a,la); render(b,lb);
  }

  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{rootMargin:'0px 0px -6% 0px',threshold:.06});
    $$('.tile,.cmp__c,.br__c,.head,.strip__in,.hero__card').forEach(function(e){ e.classList.add('rv'); io.observe(e); });
  }
})();
