/* 圈选结果演示：方案只决定呈现方式，选区识别、预览和提交共用。 */
window.CanvasResults = (function () {
  'use strict';
  const variants=['上下分区','展开输入与建议操作','建议优先 · 按需输入'];
  let mode=3;
  const key=(r,c)=>String.fromCharCode(65+c)+r;
  const number=v=>Number(v.replace(/[,￥¥]/g,''));
  const numeric=v=>/^[￥¥]?[+-]?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(v);
  const fmt=n=>n.toLocaleString('zh-CN',{maximumFractionDigits:4});
  const drawings={
    close:'M4 4l10 10M4 14L14 4',
    copy:'M6 6h9v10H6zM3 12H2V2h9v1',
    launch:'M4 14L14 4M5 4h9v9',
    chat:'M3 3h12v9H9l-4 3v-3H3zM6 6.5h6M6 9h4',
    translate:'M2 4h8M6 2v2M4 6q1 4 5 5m0-7q-1 6-7 8m7 4 3.5-10L16 16m-6-3h5',
    undo:'M6 3L2 7l4 4M3 7h7q5 0 5 5v2',
    fill:'M15 4v4a3 3 0 0 1-3 3H3m4-4-4 4 4 4',
    date:'M2 4h14v12H2zM2 8h14M5 2v4m8-4v4M5 11h2m2 0h2',
    calc:'M4 1.75h10q1 0 1 1v12.5q0 1-1 1H4q-1 0-1-1V2.75q0-1 1-1ZM6 5h6M6 9h.2M9 9h.2M12 9h.2M6 12.5h.2M9 12.5h.2M12 12.5h.2',
    rule:'M2 2.5h14v13H2zM2 7h14M2 11.5h14M4.5 4.75h5M4.5 9.25h8.5M4.5 13.75h3',
  };
  function svg(id) {
    if(id==='ai')return window.icon('ai',16).replace(/ id="[^"]*"/g,'').replace('<svg ','<svg aria-hidden="true" ');
    return '<svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+drawings[id]+'"/></svg>';
  }
  function node(tag,cls,txt) {
    const n=document.createElement(tag);
    if(cls)n.className=cls;
    if(txt!==undefined)n.textContent=txt;
    return n;
  }
  function button(label,fn,cls='',icon='') {
    const n=node('button',cls);
    n.type='button';
    if(icon)n.innerHTML=svg(icon);
    if(label)n.append(label);
    n.onclick=fn;
    return n;
  }
  function tool(title,icon,fn){
    const n=button('',fn,'cr-tool',icon);
    n.title=title;n.setAttribute('aria-label',title);
    return n;
  }
  function toolbar(root,tab,change) {
    const bar=node('div','cr-switch');
    bar.setAttribute('role','group');
    bar.setAttribute('aria-label','画布内编辑方案');
    bar.append(node('span','cr-prefix','圈选编辑'));
    bar.onmousedown=e=>e.preventDefault();
    const buttons=variants.map((desc,i)=>{
      const b=button('方案 '+(i+1),()=>{
        mode=i+1;
        sync();
        change();
      });
      b.title=desc;
      bar.append(b);
      return b;
    });
    const caption=node('span','cr-caption');
    bar.append(caption);
    function sync(){
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i+1===mode)));
      caption.textContent=variants[mode-1];
    }
    sync();
    root.appendChild(bar);
    restore(tab);
  }
  function cell(r,c){return document.querySelector('.et-grid td[data-r="'+r+'"][data-c="'+c+'"]');}
  function paint(td,style) {
    if (!td) return;
    if(style?.kind) td.dataset.crStyle=style.kind;
    else delete td.dataset.crStyle;
    if(style?.display && style.source===td.textContent) td.dataset.crDisplay=style.display;
    else delete td.dataset.crDisplay;
    if(style?.width) td.style.setProperty('--bar',style.width);
    else td.style.removeProperty('--bar');
  }
  function restore(tab){
    for(const x of Object.values(tab.doc.resultStyles||{}))paint(cell(x.r,x.c),x);
    for(const chart of tab.doc.resultCharts||[])mountChart(chart);
  }

  // 每个选区只返回一种可操作结果。普通推荐仍供输入框使用。
  function analyze(tab,ctx){
    const doc=tab.doc;
    const {r1,c1,r2,c2}=ctx.range;
    const read=(r,c)=>String(doc.cells[key(r,c)]??'').trim();
    let end=r2,right=c2;
    if(r2===100 && r1===1) {
      end=1;
      while(end<100 && read(end+1,c1) && doc.marks[end+1]!=='header')end++;
    }
    if(c1===0 && c2===23)while(right>0 && !read(r1,right))right--;
    const header=doc.marks[r1]==='header';
    const first=r1+Number(header),count=end-first+1;
    if(count<2 || right-c1>15)return null;
    const rows=Array.from({length:count},(_,i)=>i+first);
    const cols=Array.from({length:right-c1+1},(_,i)=>c1+i);
    if(rows.some(r=>doc.marks[r]==='header'||!cols.some(c=>read(r,c))))return null;
    let hr=r1;
    while(hr>0 && doc.marks[hr]!=='header')hr--;
    const title=c=>read(hr,c);
    const state={rows,cols,header,r1,c1,range:key(first,c1)+':'+key(end,c1)};
    const field=title(c1);
    const isMetric=c=>!/编号|订单号|单号|电话|手机|邮编|证件|编码|工号|ID|序号|折扣率/i.test(title(c))
      && rows.every(r=>numeric(read(r,c))&&!/^(0\d+|1\d{10}|\d{17,})$/.test(read(r,c))&&Number.isFinite(number(read(r,c))));
    if(cols.length===2 && isMetric(right) && !isMetric(c1) && /区域|渠道|品类|部门|客户|地区|类别|日期|月份/.test(field)) {
      const groups=new Map();
      for(const r of rows){
        const label=read(r,c1);
        if(!label)return null;
        groups.set(label,(groups.get(label)||0)+number(read(r,right)));
      }
      if(groups.size>1 && groups.size<=8 && [...groups.values()].every(v=>v>=0)){
        return {...state,kind:'chart',name:'添加图表',title:'各'+field+title(right)+'合计',chartType:0,series:[...groups]};
      }
    }
    if(cols.length>1){
      if(!cols.every(c=>rows.some(r=>read(r,c))))return null;
      return {...state,kind:'style',name:'一键美化'};
    }
    const dates=rows.map(r=>RangeDemo.dateKey(read(r,c1)));
    if(dates.every(Boolean))return {...state,kind:'date',name:'统一格式',dates};
    if(!isMetric(c1))return null;
    const values=rows.map(r=>number(read(r,c1)));
    const sum=values.reduce((s,v)=>s+v,0),mean=sum/count;
    if(!Number.isFinite(sum))return null;
    if(/价格|单价|销售额|金额/.test(field) && Math.max(...values)>Math.min(...values)){
      return {...state,kind:'rule',name:'条件格式',values,mean};
    }
    return {...state,kind:'calc',name:'计算汇总',
      stats:[['平均值',mean,'AVERAGE'],['计数',count,'COUNT'],['求和',sum,'SUM']]};
  }

  const styles=['蓝色间隔行','浅蓝色网格','深蓝色表头'];
  const dateLabels=['短日期','长日期','时间'];
  function dateText(date,i){
    const [y,m,d]=date.split('-').map(Number);
    return [y+'/'+m+'/'+d,y+'年'+m+'月'+d+'日','0:00:00'][i];
  }
  function changes(s,i){
    const {rows,cols,c1:c}=s;
    switch(s.kind){
      case 'rule':{
        if(i===0)return rows.filter((r,j)=>s.values[j]>s.mean).map(r=>({r,c,kind:'high'}));
        const max=Math.max(...s.values.map(Math.abs),1);
        return rows.map((r,j)=>({r,c,kind:'bar',width:100*Math.abs(s.values[j])/max+'%'}));
      }
      case 'date':return rows.map((r,j)=>({r,c,display:dateText(s.dates[j],i)}));
      case 'style':{
        const edits=[];
        for(const col of cols){
          if(s.header)edits.push({r:s.r1,c:col,kind:'head'+i});
          rows.forEach((r,j)=>edits.push({r,c:col,kind:i===1?'grid':j%2?'stripe':'white'}));
        }
        return edits;
      }
    }
  }

  // 预览只改显示。离开、换选区或开始输入时恢复原样。
  let previewed=[];
  function clear(){
    for(const {td,old} of previewed){
      delete td.dataset.crPreview;
      paint(td,old);
    }
    previewed=[];
  }
  function preview(tab,s,i){
    clear();
    if(s.kind==='calc' || s.kind==='chart')return;
    for(const x of changes(s,i)){
      const td=cell(x.r,x.c);
      if(!td)continue;
      const old=tab.doc.resultStyles?.[key(x.r,x.c)];
      previewed.push({td,old});
      td.dataset.crPreview='true';
      paint(td,{...old,...x,...(x.display?{source:td.textContent}:{})});
    }
  }

  function commit(tab,s,i){
    clear();
    const doc=tab.doc;
    const styles=doc.resultStyles||(doc.resultStyles={});
    const edits=changes(s,i);
    for(const x of edits){
      const a=key(x.r,x.c),td=cell(x.r,x.c);
      const next={...x};
      x.old=styles[a];
      if(x.display)next.source=doc.cells[a];
      styles[a]={...x.old,...next};
      paint(td,styles[a]);
    }
    notify('已应用'+s.name,()=>{
      clear();
      for(const x of edits){
        const a=key(x.r,x.c),td=App.activeId===tab.id?cell(x.r,x.c):null;
        if(x.old)styles[a]=x.old;else delete styles[a];
        paint(td,x.old);
      }
    });
    return true;
  }
  function notify(message,undo){
    document.querySelector('.cr-notice')?.remove();
    const box=node('div','cr-notice',message);
    box.setAttribute('role','status');
    box.onmousedown=e=>{e.stopPropagation();e.preventDefault();};
    if(undo)box.append(button('撤销',()=>{undo();box.remove();},'', 'undo'));
    box.append(tool('关闭','close',()=>box.remove()));
    document.body.appendChild(box);
    if(!undo)setTimeout(()=>box.remove(),2000);
  }
  async function copy(value){
    try{await navigator.clipboard.writeText(value);notify('已复制 '+value);}
    catch(e){
      const field=node('textarea');field.value=value;document.body.appendChild(field);field.select();
      const ok=document.execCommand('copy');field.remove();notify(ok?'已复制 '+value:'复制未成功，请手动复制 '+value);
    }
  }
  // 预览和工作表中的图表使用同一份分组数据，切换类型时保留选区。
  const chartTypes=['柱状图','折线图','条形图'];
  function plot(s){
    const chart=node('div','cr-plot');
    chart.append(node('div','cr-plot-title',s.title));
    const horizontal=s.chartType===2;
    const max=Math.max(...s.series.map(p=>p[1]),1),count=s.series.length;
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 300 138');
    svg.setAttribute('role','img');
    svg.setAttribute('aria-label',s.title+'，'+chartTypes[s.chartType]);
    function draw(name,attrs,label){
      const n=document.createElementNS(svg.namespaceURI,name);
      for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);
      if(label!==undefined)n.textContent=label;
      svg.append(n);
    }
    const step=280/count;
    const x=j=>10+step*(j+.5),y=v=>112-90*v/max;
    if(!horizontal)for(let i=0;i<=3;i++)draw('path',{d:'M8 '+(112-i*30)+'H292',stroke:'#e6e9ee'});
    if(s.chartType===1)draw('polyline',{points:s.series.map((p,j)=>x(j)+','+y(p[1])).join(' '),fill:'none',stroke:'#498bdb','stroke-width':2});
    s.series.forEach(([label,v],j)=>{
      const name=label.length>5?label.slice(0,4)+'…':label;
      if(horizontal){
        const cy=5+(j+.5)*126/count;
        draw('text',{x:60,y:cy+4,'text-anchor':'end'},name);
        draw('rect',{x:67,y:cy-6,width:v/max*162,height:12,fill:'#579bd5'});
        draw('text',{x:73+v/max*162,y:cy+4},fmt(v));
      }else{
        const w=Math.min(40,step*.54);
        if(s.chartType===0)draw('rect',{x:x(j)-w/2,y:y(v),width:w,height:112-y(v),fill:'#579bd5'});
        else draw('circle',{cx:x(j),cy:y(v),r:3,fill:'#498bdb'});
        draw('text',{x:x(j),y:130,'text-anchor':'middle'},name);
        draw('text',{x:x(j),y:y(v)-8,'text-anchor':'middle'},fmt(v));
      }
    });
    chart.append(svg);
    return chart;
  }
  function mountChart(spec){
    const wrap=document.querySelector('.et-grid-wrap');
    const chart=plot(spec);
    chart.classList.add('cr-inserted');
    chart.dataset.chart=spec.id;
    chart.style.left=spec.left+'px';
    chart.style.top=spec.top+'px';
    chart.onmousedown=e=>e.stopPropagation();
    wrap.append(chart);
  }
  function insertChart(tab,s){
    const wrap=document.querySelector('.et-grid-wrap');
    const anchor=cell(s.r1,s.cols.at(-1)),b=wrap.getBoundingClientRect(),r=anchor.getBoundingClientRect();
    const charts=tab.doc.resultCharts||=[];
    const spec={title:s.title,chartType:s.chartType,series:s.series,id:String(Date.now()),
      left:wrap.scrollLeft+Math.max(8,Math.min(r.right-b.left+18,wrap.clientWidth-360)),
      top:wrap.scrollTop+Math.max(28,Math.min(r.top-b.top+24*charts.length,wrap.clientHeight-220))};
    charts.push(spec);
    mountChart(spec);
    notify('已插入'+chartTypes[s.chartType],()=>{
      charts.splice(charts.indexOf(spec),1);
      document.querySelector('.cr-inserted[data-chart="'+spec.id+'"]')?.remove();
    });
  }

  function content(root,tab,s,finish){
    const body=node('div','cr-content cr-'+s.kind);
    root.append(body);
    function choose(i){
      if(commit(tab,s,i))finish();
    }
    function previewOption(i,cls){
      const b=button('',()=>choose(i),cls);
      b.onmouseenter=b.onfocus=()=>preview(tab,s,i);
      b.onmouseleave=b.onblur=clear;
      return b;
    }
    // 列表共用图标、名称、结果、操作四个位置，切换状态不改变行布局。
    function resultRow(row,label,detail){
      row.classList.add('cr-item');
      row.innerHTML=svg(s.kind);
      row.append(node('span','cr-task',label),node('span','cr-detail',detail));
      body.append(row);
    }
    if(s.kind==='calc'){
      s.stats.forEach(([label,value,fn])=>{
        const raw=String(+value.toFixed(8));
        const row=button('',()=>copy(raw),'cr-stat cr-copy');
        resultRow(row,label,fmt(value));
        row.setAttribute('aria-label','复制'+label+' '+fmt(value));
        row.title='复制数值 '+raw;
        const action=node('span','cr-action');
        action.append(node('span','cr-formula','='+fn+'('+s.range+')'));
        action.insertAdjacentHTML('beforeend',svg('copy'));
        row.append(action);
      });
    }else if(s.kind==='rule'||s.kind==='date'){
      const labels=s.kind==='rule'?['标记高于平均值的单元格','添加数据条']:dateLabels;
      labels.forEach((label,i)=>{
        const row=previewOption(i,'cr-choice');
        const detail=s.kind==='date'?dateText(s.dates[0],i):changes(s,i).length+' 个';
        resultRow(row,label,detail);
        row.setAttribute('aria-label','应用'+label+'，'+detail);
        if(mode!==1)row.append(node('span','cr-action','应用'));
      });
    }else if(s.kind==='style'){
      styles.forEach((label,i)=>{
        const tile=previewOption(i,'cr-swatch');
        tile.setAttribute('aria-label','一键美化，'+label);
        const grid=node('div','cr-mini cr-mini'+i);
        for(let j=0;j<15;j++)grid.append(node('i'));
        tile.append(grid);
        if(mode!==1)tile.append(node('span','cr-beautify','一键美化'));
        body.append(tile);
      });
    }else if(s.kind==='chart'){
      const picker=node('select','cr-picker');
      picker.setAttribute('aria-label','图表类型');
      chartTypes.forEach((t,i)=>picker.add(new Option(t,i,false,s.chartType===i)));
      picker.onmousedown=e=>e.stopPropagation();
      picker.onchange=()=>{
        s.chartType=picker.selectedIndex;
        body.querySelector('.cr-plot').replaceWith(plot(s));
      };
      body.append(picker,plot(s),button(mode!==1?'插入图表':'插入到当前工作表中',()=>{insertChart(tab,s);finish();},'cr-insert'));
    }
  }

  // 兜底提示词可能不携带 service。展示和点击使用相同的去向判断。
  const services={
    formula:{icon:'ai',label:'AI 写公式'},
    format:{icon:'ai',label:'AI 条件格式'},
    translate:{icon:'translate',label:'翻译'}
  };
  const fillsInput=item=>!Object.hasOwn(services,item.service);
  const serviceLabel=item=>fillsInput(item)?'当前输入框':services[item.service].label;
  function routeButton(item,route){
    const fill=fillsInput(item);
    const title=item.label==='汇总销量'?'用公式计算总销量':item.title||item.prompt||item.label;
    const dest=fill?'填入输入框':serviceLabel(item);
    const b=button('',()=>route(item),'cr-route',fill?'chat':services[item.service].icon);
    if(fill)b.classList.add('cr-fill');
    const label=node('span','cr-destination',dest);
    label.insertAdjacentHTML('beforeend',svg(fill?'fill':'launch'));
    b.append(node('span','cr-task',title),label);
    b.title=fill?'填入当前输入框，编辑后再发送':'在'+dest+'中填入提示词，确认后再发送';
    b.setAttribute('aria-label',title+'，'+(fill?dest:'打开'+dest)+'，填入后可编辑');
    return b;
  }

  function surface(host,tab,s,actions){
    const expanded=host.classList.contains('cr-expanded');
    // 舒展时复用原建议行、图表选择和预览事件，只追加新建议。
    const root=actions.previous||node('section','cr-results');
    root.onApplied=actions.finish;
    root.dataset.kind=s?.kind||'tasks';
    const heading=mode!==1?'建议操作':s.name;
    root.setAttribute('aria-label',heading);
    root.onmousedown=e=>{if(e.target.tagName!=='SELECT')e.preventDefault();};
    if(expanded && mode===3)host.querySelector('.lui-bar-card').before(root);
    else host.append(root);
    function finish(){
      clear();
      s.applied=true;
      root.remove();
      root.onApplied();
    }
    if(!actions.previous)root.append(node('div','cr-head',heading));
    if(actions.pending){
      root.setAttribute('aria-busy','true');
      const loading=node('div','cr-loading');
      for(let i=0;i<3;i++)loading.append(node('span','range-placeholder'));
      root.append(loading);
    }else{
      if(s && !actions.previous)content(root,tab,s,finish);
      if((!s || (expanded && mode===2)) && !root.querySelector('.cr-routes')){
        const routes=node('div','cr-routes');
        const items=actions.items.slice(0,3);
        for(const item of items)routes.append(routeButton(item,actions.route));
        if(routes.childElementCount)root.append(routes);
      }
    }
    actions.fit();
  }
  return {toolbar,analyze,clear,surface,serviceLabel,fillsInput,get mode(){return mode;}};
})();
