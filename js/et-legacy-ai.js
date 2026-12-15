/* ET 旧 AI 能力共用需求弹窗；各能力的文案和示例在 configs 中修改。 */
(function () {
  'use strict';
  var assets = {"ai": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" requiredCustomFeatures=\"data-kd-color-scheme\" km_stroke-width=\"1\" km_darkmode=\"true\"><desc>AI16_人工智能_ai</desc><style>\n    .kd-stroke-width-icon-regular { \n       stroke-width: var(--kd-stroke-width-icon-regular, 1px)\n    }\n    .kd-color-icon-primary {\n       fill: var(--kd-color-icon-primary, #333333);\n       stroke: var(--kd-color-icon-primary, #333333);\n       km_fill: #333333;\n       km_stroke: #333333;\n       km_darkmode_fill: #C7C7C7;\n       km_darkmode_stroke: #C7C7C7; \n    }</style><g id=\"group-0\" class=\"kd-color-icon-primary kd-stroke-width-icon-regular\"><path id=\"line\" d=\"M5.73355 3.0862C5.89582 2.7292 6.25177 2.5 6.64391 2.5H10.4845C10.4917 2.5 10.4966 2.50752 10.4936 2.51414L5.76645 12.9138C5.60418 13.2708 5.24823 13.5 4.85609 13.5H1.01553C1.00826 13.5 1.00342 13.4925 1.00643 13.4859L5.73355 3.0862Z\" fill=\"none\" vector-effect=\"non-scaling-stroke\" stroke-linejoin=\"round\"/><path id=\"line_2\" d=\"M8.3 7.5H11.7435C12.1421 7.5 12.5026 7.73668 12.661 8.10239L14.9939 13.486C14.9968 13.4926 14.992 13.5 14.9848 13.5H11.1594C10.7594 13.5 10.3978 13.2616 10.2403 12.8939L6 3\" fill=\"none\" vector-effect=\"non-scaling-stroke\" stroke-linejoin=\"round\"/></g></svg>", "symbol_cross_two": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" km_stroke-width=\"1\" km_darkmode=\"true\" requiredCustomFeatures=\"data-kd-color-scheme\"><desc>关闭_s_符号交叉二_特殊字符_横向_十字_两个_双勾</desc><style>\n    .kd-stroke-width-icon-regular { \n       stroke-width: var(--kd-stroke-width-icon-regular, 1px)\n    }\n    .kd-color-icon-primary {\n       fill: var(--kd-color-icon-primary, #333333);\n       stroke: var(--kd-color-icon-primary, #333333);\n       km_fill: #333333;\n       km_stroke: #333333;\n       km_darkmode_fill: #C7C7C7;\n       km_darkmode_stroke: #C7C7C7; \n    }</style><g id=\"group-0\" class=\"kd-color-icon-primary kd-stroke-width-icon-regular\"><path id=\"line\" d=\"M3.5 3.5L12.5 12.5\" stroke-linecap=\"round\" fill=\"none\" vector-effect=\"non-scaling-stroke\" stroke-linejoin=\"round\"/><path id=\"line_2\" d=\"M3.5 12.5L12.5 3.5\" stroke-linecap=\"round\" fill=\"none\" vector-effect=\"non-scaling-stroke\" stroke-linejoin=\"round\"/></g></svg>", "refresh": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" requiredCustomFeatures=\"data-kd-color-scheme\" km_stroke-width=\"1\" km_darkmode=\"true\"><desc>刷新16_同步_更新</desc><style>\n    .kd-stroke-width-icon-regular { \n       stroke-width: var(--kd-stroke-width-icon-regular, 1px)\n    }\n    .kd-color-icon-primary {\n       fill: var(--kd-color-icon-primary, #333333);\n       stroke: var(--kd-color-icon-primary, #333333);\n       km_fill: #333333;\n       km_stroke: #333333;\n       km_darkmode_fill: #C7C7C7;\n       km_darkmode_stroke: #C7C7C7; \n    }</style><g id=\"group-0\" class=\"kd-color-icon-primary kd-stroke-width-icon-regular\"><path id=\"line\" d=\"M13.25 5.5C12.5 3.32491 10.75 1.75 8 1.75C4.54822 1.75 1.75 4.54822 1.75 8C1.75 11.4518 4.54822 14.25 8 14.25C11.1114 14.25 13.6918 11.9764 14.1704 9\" stroke-linecap=\"round\" fill=\"none\" vector-effect=\"non-scaling-stroke\" stroke-linejoin=\"round\"/><path id=\"line_2\" d=\"M13.5009 1.76855V5.49057C13.5009 5.49572 13.4967 5.4999 13.4915 5.4999H9.76953\" stroke-linecap=\"round\" fill=\"none\" vector-effect=\"non-scaling-stroke\" stroke-linejoin=\"round\"/></g></svg>", "paper_plane": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" requiredCustomFeatures=\"data-kd-color-scheme\" km_stroke-width=\"1\" km_darkmode=\"true\"><desc>纸飞机_发送_send</desc><style>\n    .kd-stroke-width-icon-regular { \n       stroke-width: var(--kd-stroke-width-icon-regular, 1px)\n    }\n    .kd-color-icon-primary {\n       fill: var(--kd-color-icon-primary, #333333);\n       stroke: var(--kd-color-icon-primary, #333333);\n       km_fill: #333333;\n       km_stroke: #333333;\n       km_darkmode_fill: #C7C7C7;\n       km_darkmode_stroke: #C7C7C7; \n    }</style><g id=\"group-0\" class=\"kd-color-icon-primary kd-stroke-width-icon-regular\"><path id=\"line\" d=\"M3 8H6.5\" stroke-linecap=\"round\" fill=\"none\" vector-effect=\"non-scaling-stroke\" stroke-linejoin=\"round\"/><path id=\"line_2\" d=\"M13.591 7.08045L2.42607 1.92742C2.04868 1.75324 1.63588 2.08882 1.72934 2.49383L2.97405 7.88757C2.99113 7.96155 2.99113 8.03845 2.97405 8.11243L1.7484 13.4236C1.6517 13.8426 2.09402 14.1801 2.47264 13.9763L13.6185 7.97466C13.9815 7.77922 13.9653 7.2532 13.591 7.08045Z\" fill=\"none\" vector-effect=\"non-scaling-stroke\" stroke-linejoin=\"round\"/></g></svg>", "customer_service": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" requiredCustomFeatures=\"data-kd-color-scheme\" km_stroke-width=\"1\" km_darkmode=\"true\"><desc>客服_反馈建议_建议_反馈_耳机_耳麦</desc><style>\n    .kd-stroke-width-icon-regular { \n       stroke-width: var(--kd-stroke-width-icon-regular, 1px)\n    }\n    .kd-color-icon-primary {\n       fill: var(--kd-color-icon-primary, #333333);\n       stroke: var(--kd-color-icon-primary, #333333);\n       km_fill: #333333;\n       km_stroke: #333333;\n       km_darkmode_fill: #C7C7C7;\n       km_darkmode_stroke: #C7C7C7; \n    }</style><g id=\"group-0\" class=\"kd-color-icon-primary kd-stroke-width-icon-regular\"><path id=\"line\" d=\"M4.5 5.5H3.5C2.39543 5.5 1.5 6.39543 1.5 7.5V8.5C1.5 9.60457 2.39543 10.5 3.5 10.5H4C4.27614 10.5 4.5 10.2761 4.5 10V5C4.5 3.067 6.067 1.5 8 1.5V1.5C9.933 1.5 11.5 3.067 11.5 5V11C11.5 12.933 9.933 14.5 8 14.5V14.5\" stroke-linecap=\"round\" fill=\"none\" vector-effect=\"non-scaling-stroke\" stroke-linejoin=\"round\"/><path id=\"line_2\" d=\"M11.5 5.5H12.5C13.6046 5.5 14.5 6.39543 14.5 7.5V8.5C14.5 9.60457 13.6046 10.5 12.5 10.5H11.5\" stroke-linecap=\"round\" fill=\"none\" vector-effect=\"non-scaling-stroke\" stroke-linejoin=\"round\"/></g></svg>"};
  var configs = {
    'AI 翻译': { hint: '描述要翻译的区域和目标语言', examples: [['中文','将英文备注翻译成中文'],['对照','生成中英文对照列'],['英文','将中文内容翻译为英文'],['格式','保留原格式并翻译成中文']] },
    'AI 分列': { hint: '描述你想如何拆分数据，比如：将姓名和手机号拆成两列', examples: [ ['文本','将 A 列中的姓名和手机号拆成两列'], ['地址','将 B 列地址拆成省、市、区三列'], ['分隔符','将 A 列内容按逗号拆分到多列'], ['提取','从 C 列文本中提取订单编号'], ['文本','将姓名中的姓和名分别放入两列'], ['日期','将日期拆分为年、月、日三列'] ] },
    'AI 填充': { hint: '描述你想填充的内容，比如：根据商品名称补全商品分类', examples: [ ['分类','根据 A 列商品名称，在 B 列填充商品分类'], ['补全','按上一行的值填充 A 列空白单元格'], ['提取','从 A 列地址中提取城市并填入 B 列'], ['序号','在 A 列按顺序填充编号'], ['文本','根据产品名称生成简短的产品描述'], ['日期','在 B 列填充本月的工作日日期'] ] },
    'AI 写公式': { hint: '描述你要计算的内容，比如：按部门汇总本月销售额', examples: [ ['求和','按 A 列部门汇总 C 列销售额'], ['查找','根据 A2 的商品编号查找对应单价'], ['统计','统计 B 列大于 100 的单元格数量'], ['日期','计算 D 列日期距离今天的天数'], ['判断','销售额大于目标值时显示已达标'], ['计算','计算本月销售额相较上月的增长率'] ] },
    'AI 条件格式': { hint: '你来说，我来标记', examples: [ ['日期','将 D 列日期已过期的单元格标记为红色'], ['日期','将 B 列时间三天后到期的整行标记为黄色'], ['数值','将 C 列介于 80–90 分之间的整行标记为绿色'], ['数值','把 A 列的空单元格标记为黄色'], ['重复','将 A 列重复的内容标记为红色'], ['排名','突出显示 C 列数值最高的前 10 项'] ] },
    'AI 格式设置': { hint: '描述你想设置的格式，比如：金额保留两位小数并添加千分位', examples: [ ['数字','将 C 列金额保留两位小数并添加千分位'], ['日期','将 D 列日期统一为年-月-日格式'], ['百分比','将 E 列设置为保留一位小数的百分比'], ['文本','将 A 列编号设为文本，保留开头的零'], ['货币','将销售额统一为人民币货币格式'], ['对齐','将表头居中并加粗，内容自动换行'] ] }
  };
  var layer = null, opener = null, serial = 0;
  function esc(text) { return text.replace(/[&<>"']/g, function(c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function icon(name) {
    var raw = assets[name], suffix = '-etlegacy-' + (++serial);
    var ids = []; raw.replace(/\bid="([^"]+)"/g, function(_, id) { ids.push(id); });
    ids.sort(function(a,b) { return b.length-a.length; }).forEach(function(id) {
      raw = raw.split('id="'+id+'"').join('id="'+id+suffix+'"').split('#'+id+'"').join('#'+id+suffix+'"').split('#'+id+')').join('#'+id+suffix+')');
    });
    return '<span class="et-legacy-icon" aria-hidden="true">'+raw+'</span>';
  }
  function close() {
    const restore = layer && layer.restoreEntry;
    if (layer) layer.remove();
    layer = null;
    if (opener && opener.isConnected) opener.focus();
    if (restore) restore();
  }
  function open(name, trigger, draft) {
    if (layer) close(); opener = trigger && trigger.closest('.rb-et-ai-menu') ? document.querySelector('[data-et-ai-clean-trigger]') : trigger;
    var conf = configs[name], offset = 0;
    layer = document.createElement('div'); layer.className = 'et-legacy-layer';
    layer.innerHTML = '<div class="kd-modal-wrap"><!-- [Modal: md C1] 单一需求输入，无真组，无白卡片 --><section class="kd-modal kd-modal-md" role="dialog" aria-modal="true" aria-labelledby="et-legacy-title"><div class="kd-modal-content"><header class="kd-modal-header"><div class="et-legacy-heading">'+icon('ai')+'<h2 class="kd-modal-title" id="et-legacy-title">'+name+'</h2></div><div class="et-legacy-actions"><button type="button" class="kd-button kd-button-light kd-button-icon kd-button-sm" aria-label="使用帮助">'+icon('customer_service')+'</button><button type="button" class="kd-modal-close" aria-label="关闭弹窗">'+icon('symbol_cross_two')+'</button></div></header><div class="kd-modal-body-wrap"><form class="kd-input kd-input-x-large et-legacy-composer"><div class="kd-input-wrap"><input class="kd-input-inner" aria-label="'+name+'需求" placeholder="'+esc(conf.hint)+'" autocomplete="off"><button type="submit" class="kd-button kd-button-light kd-button-icon kd-button-sm" aria-label="发送需求" disabled>'+icon('paper_plane')+'</button></div></form><div class="et-legacy-example-heading"><span>提问示例</span><button type="button" class="kd-button kd-button-light kd-button-icon kd-button-sm" aria-label="换一组示例">'+icon('refresh')+'</button></div><div class="et-legacy-examples"></div><p class="et-legacy-status" role="status" aria-live="polite" hidden></p></div></div></section></div>';
    document.getElementById('modal-root').appendChild(layer);
    var input = layer.querySelector('input'), send = layer.querySelector('[type="submit"]'), status = layer.querySelector('.et-legacy-status');
    function renderExamples() {
      layer.querySelector('.et-legacy-examples').innerHTML = Array.from({length:4},function(_,i) {
        var pair = conf.examples[(offset+i)%conf.examples.length];
        return '<button type="button" class="kd-button kd-button-secondary kd-button-lg et-legacy-example" data-example="'+esc(pair[1])+'" title="'+esc(pair[1])+'"><span class="et-legacy-category">'+pair[0]+'</span><span class="et-legacy-example-text">'+esc(pair[1])+'</span></button>';
      }).join('');
    }
    function sync() { send.disabled = !input.value.trim(); status.hidden = true; }
    input.addEventListener('input',sync);
    layer.querySelector('form').addEventListener('submit',function(e) { e.preventDefault(); if (!input.value.trim()) return; status.textContent = '已提交演示需求：'+input.value.trim(); status.hidden = false; });
    layer.addEventListener('click',function(e) {
      if (e.target.closest('[aria-label="关闭弹窗"]') || e.target.classList.contains('kd-modal-wrap')) { close(); return; }
      var example = e.target.closest('[data-example]');
      if (example) { input.value = example.getAttribute('data-example'); sync(); input.focus(); return; }
      if (e.target.closest('[aria-label="换一组示例"]')) { offset = (offset+2)%conf.examples.length; renderExamples(); }
      if (e.target.closest('[aria-label="使用帮助"]')) { status.textContent = '用一句话描述处理对象和要求，也可以点击下方示例后修改。'; status.hidden = false; }
    });
    layer.addEventListener('keydown',function(e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
      if (e.key !== 'Tab') return;
      var nodes = Array.from(layer.querySelectorAll('button:not(:disabled),input')), first = nodes[0], last = nodes[nodes.length-1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    if (name === 'AI 条件格式') layer.classList.add('et-range-format');
    if (draft) {
      input.value = draft;
      sync();
    }
    renderExamples(); input.focus();
  }
  // 写公式浮层沿用 Figma 的输入区、示例、历史及推荐公式四个区域。
  const recent = [
    ['计算 E 列去除重复项的数量','17:30'],
    ['帮我计算商品 6 的总销售金额','17:26'],
    ['A3 和 B3 相加','更早'],
    ['统计非空单元格的个数','更早'],
    ['计算每笔订单的折后金额','更早']
  ];
  function formulaDialog(ctx, prompt, tab) {
    const range = ctx.a1;
    const dialog = document.createElement('dialog');
    dialog.className = 'et-service-dialog';
    dialog.setAttribute('aria-label','AI 写公式');
    dialog.innerHTML = `
      <form class="formula-field">
        <textarea aria-label="AI 写公式需求" rows="2" spellcheck="false"></textarea>
        <div class="formula-hint">描述你的需求，或点击 <span>AI 生成</span> 直接生成公式</div>
        <button aria-label="生成公式" type="submit"><svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor"><path d="M1.5 1.4 17 9 1.5 16.6 3.1 10 12 9 3.1 8Z"/></svg></button>
      </form>
      <div class="formula-output" role="status" hidden></div>
      <div class="formula-examples">提问示例
        <button>查找后标记</button><button>提取日期</button><button>相同项计数</button>
        <button data-more>··· 更多</button>
        <button aria-label="收起历史记录" aria-expanded="true" data-fold><svg width="16" height="16" viewBox="0 0 16 16"><path d="m3 10 5-5 5 5" stroke="currentColor" fill="none"/></svg></button>
      </div>
      <div class="formula-extra" hidden><button>计算总和</button><button>计算平均值</button><button>查找最大值</button></div>
      <div class="formula-history">
        <div>历史记录</div><div data-records></div>
        <button data-history>··· 更多记录</button>
      </div>
      <div class="formula-list"><div><strong>推荐公式</strong><small>点击填入输入框</small></div></div>`;
    document.body.appendChild(dialog);
    const find = sel=>dialog.querySelector(sel);
    const field=find('textarea'), output=find('.formula-output');
    function sync() {
      find('.formula-hint').hidden=!!field.value;
      find('[type=submit]').disabled=!field.value.trim();
      output.hidden=true;
    }
    function fill(value) {
      field.value=value;
      sync();
      field.focus();
      field.setSelectionRange(value.length,value.length);
    }
    const samples=['查找并标记重复的值','从文本中提取日期','统计每个值出现的次数','计算总和','计算平均值','查找最大值'];
    dialog.querySelectorAll('.formula-examples button:not([data-more],[data-fold]),.formula-extra button').forEach((button,i)=>{
      button.onclick=()=>fill('请针对选区 '+range+'，'+samples[i]+'。');
    });
    find('[data-more]').onclick=function(){
      const extra=find('.formula-extra');
      extra.hidden=!extra.hidden;
      this.textContent=extra.hidden?'··· 更多':'收起';
    };
    find('[data-fold]').onclick=function(){
      const history=find('.formula-history');
      history.hidden=!history.hidden;
      this.setAttribute('aria-expanded',String(!history.hidden));
      this.setAttribute('aria-label',history.hidden?'展开历史记录':'收起历史记录');
    };
    function records(all) {
      const list=find('[data-records]');
      list.replaceChildren();
      recent.slice(0,all?8:3).forEach(([text,time])=>{
        const b=document.createElement('button');
        b.innerHTML='<span>'+esc(text)+'</span><time>'+esc(time)+'</time>';
        b.onclick=()=>fill(text);
        list.appendChild(b);
      });
      find('[data-history]').textContent=all?'收起记录':'··· 更多记录';
    }
    let all=false;
    find('[data-history]').onclick=()=>records(all=!all);
    records(false);
    const oneColumn=ctx.range.c1===ctx.range.c2;
    const functionNames=/平均/.test(prompt)?['AVERAGE','SUM','MAX']:['SUM','AVERAGE','MAX'];
    const col = String.fromCharCode(65+ctx.range.c1);
    const header = oneColumn && tab.doc.orderDemo && ctx.range.r2<=13 ? tab.doc.cells[col+'1'] : '';
    const descriptions = header === '销量'
      ? {SUM:'所选订单的总销量', AVERAGE:'每笔订单的平均销量', MAX:'单笔订单的最高销量'}
      : {SUM:'选区数值合计', AVERAGE:'选区数值的平均值', MAX:'选区最大值'};
    functionNames.forEach(fn=>{
      const b=document.createElement('button'), expression='='+fn+'('+range+')';
      b.innerHTML='<span>'+esc(expression)+'</span><span>'+descriptions[fn]+'</span>';
      b.onclick=()=>fill(expression);
      find('.formula-list').appendChild(b);
    });
    field.oninput=sync;
    field.onkeydown=e=>{
      if(e.key==='Enter' && !e.shiftKey && !e.isComposing){ e.preventDefault(); find('form').requestSubmit(); }
    };
    find('form').onsubmit=e=>{
      e.preventDefault();
      const text=field.value.trim();
      if (!text) return;
      const fn=/平均/.test(text)?'AVERAGE':/最大/.test(text)?'MAX':/总销量|求和|总和|合计/.test(text)?'SUM':'';
      const formula=text.startsWith('=')?text:fn && oneColumn && text.includes(range) && (text===prompt || samples.some(q=>text.endsWith(q+'。')))?'='+fn+'('+range+')':'';
      output.textContent=formula||'已提交演示需求，未连接在线公式服务。';
      output.hidden=false;
      recent.unshift([text,'刚刚']);
      records(all=false);
    };
    dialog.addEventListener('click',e=>{
      const r=dialog.getBoundingClientRect();
      if(e.target===dialog && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)) dialog.close();
    });
    dialog.onclose=()=>{
      dialog.remove();
      if (App.activeId===tab.id) LUI.onTblRangeSel(tab);
    };
    dialog.showModal();
    fill(prompt);
  }
  // 模拟服务使用销售订单中的英文备注。仅在确认应用后修改当前工作簿。
  const translations = new Map([
    ['ship today',['今天发货','本日発送']],
    ['gift wrap',['礼品包装','ギフト包装']],
    ['call first',['请先致电','先に電話してください']],
    ['send invoice',['请寄送发票','請求書を送付してください']],
    ['no rush',['无需加急','急ぎません']],
    ['check stock',['核对库存','在庫を確認してください']]
  ]);

  function translateDialog(item, ctx, prompt, tab) {
    const dlg = document.createElement('dialog');
    dlg.className = 'et-service-dialog et-translation';
    dlg.setAttribute('aria-label','AI 翻译');
    dlg.innerHTML = `<header><strong>AI 翻译</strong><button aria-label="关闭弹窗" class="kd-modal-close">${icon('symbol_cross_two')}</button></header>
      <section class="tr-body"></section>`;
    const body = dlg.querySelector('section');
    const get = selector => body.querySelector(selector);
    let timer, language = '中文', step, draft = prompt;
    const records = [];
    const {r1,c1,r2,c2}=ctx.range;
    for(let r=r1;r<=r2;r++) {
      if(tab.doc.marks[r]==='header') continue;
      for(let c=c1;c<=c2;c++) {
        const addr=String.fromCharCode(65+c)+r, source=tab.doc.cells[addr];
        if(source) records.push({r,c,addr,source});
      }
    }
    function compose() {
      clearTimeout(timer);
      step='compose';
      body.innerHTML=`<form><textarea aria-label="AI 翻译需求" rows="2"></textarea>
        <footer><span>${esc(ctx.a1)} · ${records.length} 个单元格</span><button class="tr-primary" type="submit">开始翻译</button></footer></form>`;
      const input=get('textarea');
      input.value=draft;
      input.oninput=()=>{ draft=input.value; get('button').disabled=!draft.trim(); };
      get('form').onsubmit=e=>{
        e.preventDefault();
        if (!draft.trim()) return;
        language=/日语|日文/.test(draft)?'日语':'中文';
        analyze();
      };
      input.focus();
    }
    function analyze() {
      clearTimeout(timer);
      step='loading';
      body.innerHTML=`<div class="tr-loading" role="status"><i></i>正在分析...<button><span></span>停止 Esc</button></div>`;
      get('button').onclick=compose;
      timer=setTimeout(preview,1200);
    }
    function preview() {
      step='preview';
      const results=records.map(({source})=>translations.get(String(source).trim().toLowerCase())?.[language==='中文'?0:1]);
      const unsupported=results.some(v=>!v);
      body.innerHTML=`<div class="tr-options"><label>目标翻译语言 <em>*</em>
        <select aria-label="目标翻译语言"><option>中文</option><option>日语</option></select></label>
        <button class="tr-again">${icon('refresh')}重新生成</button></div>
        <div class="tr-caption">预览前 ${Math.min(3,records.length)} 条数据</div>
        <div class="tr-table"><table><thead><tr><th></th><th>数据源</th><th>翻译结果</th></tr></thead>
        <tbody>${records.slice(0,3).map(({addr,source},i)=>'<tr><td>'+esc(addr)+'</td><td>'+esc(String(source))+'</td><td>'+esc(results[i]||'暂无译文')+'</td></tr>').join('')}</tbody></table></div>
        <div role="status" class="tr-note"></div>
        <footer><label><input type="checkbox" disabled> 执行结果保留思考过程</label><button class="tr-primary">应用</button></footer>`;
      const select=get('select'), apply=get('.tr-primary'), note=get('.tr-note');
      select.value=language;
      select.onchange=()=>{
        language=select.value;
        apply.disabled=true;
        note.textContent='请重新生成所选语言的译文';
      };
      get('.tr-again').onclick=analyze;
      if(unsupported) {
        note.textContent='演示仅支持订单表中预置的英文备注。';
        apply.disabled=true;
      }
      const bilingual=item.label==='双语对照'||/保留原文|双语|对照/.test(draft);
      apply.onclick=()=>{
        // 保留相邻列以及选区中的表头和空白单元格。
        const rows=Array.from({length:r2-r1+1},(_,i)=>Array.from({length:c2-c1+1},(_,j)=>
          tab.doc.cells[String.fromCharCode(65+c1+j)+(r1+i)]||''));
        records.forEach(({r,c,source},i)=>{rows[r-r1][c-c1]=bilingual?source+' / '+results[i]:results[i];});
        EditorAPI.apply(tab.id,{type:'et.fillRange',anchor:ctx.a1Start,rows});
        dlg.close();
      };
    }
    dlg.querySelector('header button').onclick=()=>dlg.close();
    dlg.oncancel=e=>{if(step==='loading'){e.preventDefault();compose();}};
    dlg.onclose=()=>{
      clearTimeout(timer);
      dlg.remove();
      if(App.activeId===tab.id) LUI.onTblRangeSel(tab);
    };
    document.body.appendChild(dlg);
    dlg.showModal();
    compose();
  }

  window.EtSelectionService = {
    open(item,ctx,prompt,tab) {
      if (item.service === 'formula') return formulaDialog(ctx,prompt,tab);
      if (item.service === 'translate') return translateDialog(item,ctx,prompt,tab);
      open('AI 条件格式',null,prompt);
      layer.restoreEntry = () => { if (App.activeId === tab.id) LUI.onTblRangeSel(tab); };
    }
  };

  document.addEventListener('click',function(e) {
    var button = e.target.closest('.rb-et-ai button, .rb-et-ai-menu button'); if (!button) return;
    var label = button.querySelector('.kd-menu-item-content');
    var name = button.getAttribute('aria-label') || (label ? label.textContent.trim() : button.textContent.trim());
    if (configs[name]) open(name, button);
  });
})();
