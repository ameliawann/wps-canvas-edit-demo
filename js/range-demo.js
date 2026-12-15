/* 1&2月圈选演示。只用当前选区与所在列的表头，模拟候选任务排序。 */
(function () {
  const name = '12月销售订单明细.xlsx';
  const header = ['订单号','区域','渠道','销量','单价','销售额','下单日期','客户名称','商品规格','英文备注','折扣率','出库序号','折后金额'];
  const rows = [
    ['华东','直营',18,129,'12-01','青禾书店','台灯|白|S','Ship today','5%'],
    ['华南','电商',24,89,'12/02','木棉文创','书架|灰|M','Gift wrap','0.08'],
    ['华北','经销',35,59,'12月3日','北辰商贸','靠垫|蓝|L','Call first','10%'],
    ['华东','电商',16,129,'12-04',' 青禾书店 ','台灯|黑|S','Send invoice','5.00%'],
    ['西南','直营',12,199,'12/05','山屿家居','边桌|白|M','No rush','0.12'],
    ['华南','经销',42,59,'12-06','木棉文创','靠垫|灰|M','Ship today','8%'],
    ['华东','直营',10,199,'12月7日','云栖生活','边桌|黑|L','Gift wrap','5%'],
    ['华北','电商',28,89,'12/08','北辰商贸','书架|白|S','Call first','0.1'],
    ['西南','经销',15,129,'12-09','山屿家居','台灯|蓝|M','Check stock','12%'],
    ['华南','直营',20,89,'12-10','青禾书店','书架|灰|L','Send invoice','8%'],
    ['华北','经销',14,199,'12/11','北辰商贸','边桌|白|S','No rush','10.00%'],
    ['华东','电商',32,59,'12月12日','云栖生活','靠垫|蓝|S','Ship today','0.05']
  ].map(([region,channel,qty,price,date,client,sku,note,rate],i)=>{
    const total=qty*price, r=i+2;
    return [String(26012001+i),region,channel,String(qty),String(price),
      [total.toLocaleString('en-US'),total.toFixed(2),'¥'+total][i%3],
      '2026'+(date.includes('月')?'年':date[2])+date,client,sku,note,rate,
      i<3?String(101+i):'',i<3?'=D'+r+'*E'+r+'*(1-K'+r+')':''];
  });
  rows.push([],[],['退货单号','订单号','退货日期','退货数量','退款金额','退货原因']);
  window.MOCK_SEED.etFiles[name]={header,rows};
  window.MOCK_FILES.unshift({name,type:'et',location:'本地',creator:'我',modified:'今天',size:'12 KB'});

  function dateKey(v) {
    const m=v.match(/^(\d{4})[-年/](\d{1,2})[-月/](\d{1,2})日?$/);
    if(!m) return '';
    const d=new Date(+m[1],+m[2]-1,+m[3]);
    return d.getMonth()===+m[2]-1 && d.getDate()===+m[3] ?
      [m[1],m[2].padStart(2,'0'),m[3].padStart(2,'0')].join('-'):'';
  }
  const numeric=v=>/^[+-]?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(v);
  const number=v=>Number(v.replace(/,/g,''));
  const identifier=h=>/编号|订单号|单号|手机|电话|邮编|证件|编码|身份证|工号|ID/i.test(h);
  const unique=a=>new Set(a).size;
  // 路由随候选任务传递，不从用户输入或提示词猜测。
  const formula = new Set(['汇总销量','求和','平均单价','平均值','计算均值','汇总金额','填充公式','分类计数','按日汇总']);
  const format = new Set(['高于均值','标记高低价','标记极值','标记异常','标记重复','标记空白']);
  const translate = new Set(['翻译中文','双语对照']);
  const service = label => formula.has(label) ? 'formula' : format.has(label) ? 'format' : translate.has(label) ? 'translate' : 'input';
  const task=(label,prompt,actions)=>({label,prompt,service:service(label),subs:actions?.map(([label,prompt])=>({label,prompt}))});
  const create=task('新建表格','在选区新建【用途】表格');
  const style=task('美化表格','统一表头、边框和列宽');
  const textTasks=[task('批量修改','批量替换【指定内容】'),task('删除清理','清理多余空格和空行'),task('填充录入','按【规则】填入缺失内容')];

  function recommend(doc,ctx,fallback) {
    const {r1,c1,r2,c2}=ctx.range;
    const get=(r,c)=>String(doc.cells[String.fromCharCode(65+c)+r]??'');
    const cols=Array.from({length:c2-c1+1},(_,i)=>c1+i);
    const data=Array.from({length:r2-r1+1},(_,i)=>cols.map(c=>get(r1+i,c)));
    const wholeRow=c1===0 && c2===23, wholeCol=r1===1 && r2===100;
    if(wholeRow && wholeCol) return [style,task('对比分析','对比各分类的关键指标'),task('数据汇总','汇总各分类的数值指标')];
    // 跳过底部只有表头、没有明细的第二块模板。
    if(wholeCol && data.length>1) {
      const next=data.findIndex((row,i)=>i>0 && doc.marks[r1+i]==='header');
      if(next>0 && !data.slice(next+1).flat().some(Boolean)) data.splice(next);
    }
    if(wholeCol) while(data.length && !data.at(-1).some(Boolean)) data.pop();
    if(wholeRow) while(cols.length && !data.some(row=>row.at(-1))) {cols.pop(); data.forEach(row=>row.pop());}
    const single=cols.length===1;
    const top=doc.marks[r1]==='header';
    const heading=top?data.shift()||[]:null;
    const titles=cols.map((c,i)=>{
      if(heading) return heading[i];
      for(let r=r1-1;r>=1;r--) if(doc.marks[r]==='header') return get(r,c);
      return '';
    });
    if(heading && heading.some(Boolean) && !data.length && cols.some(c=>get(r1+1,c))) {
      return [task('突出表头','加粗表头并添加底色'),task('开启筛选','为表头添加筛选按钮'),task('冻结表头','滚动时固定表头')];
    }
    if(!data.flat().some(Boolean)){
      if(!titles.some(Boolean)) return [create,style];
      if(top && titles.some(Boolean)) return [task('填表明细','按表头补充【条数】条明细'),create,style];
      if(r1>1 && doc.marks[r1-1]==='header' && titles.some(Boolean)) return [task('填表明细','根据上方表头填入明细'),style];
      if(cols.some(c=>get(r1-1,c)||get(r2+1,c)) || (single && get(r1,c1-1) && get(r1,c1+1))) return [task('填充录入','按上方示例补全选区'),style];
      return [create,style];
    }
    if(data.some((row,i)=>doc.marks[r1+i+(top?1:0)]==='header')) return fallback;
    const values=data.flat().map(v=>v.trim());
    const h=titles[0]||'数据';
    const ids=titles.some(identifier)||values.some(v=>/^0\d+$|^1\d{10}$|^\d{17}[\dX]$/.test(v));
    const raw=data.flat(), nonempty=values.filter(Boolean);
    if(single && nonempty.length>=2 && nonempty.length<values.length && values.slice(nonempty.length).every(v=>!v)){
      const pattern=v=>v.replace(/([A-Z]+)\d+/g,'$1#');
      if(nonempty.every(v=>v.startsWith('=')) && unique(nonempty.map(pattern))===1)
        return [task('填充公式','向下填充'+h+'公式'),task('检查引用','检查公式的相对引用'),task('标记空白','标出未计算的行')];
      const seq=nonempty.map(v=>dateKey(v)?Date.parse(dateKey(v)):numeric(v)?number(v):NaN);
      if(!ids && seq.every((v,i)=>i===0||v-seq[i-1]===seq[1]-seq[0]))
        return [task('续填序列','按规律续填'+h),task('复制末值','用最后一个值填满空格'),task('标记空白','标出待填单元格')];
    }
    const money=single && /金额|销售额|单价|价格/.test(h);
    const mixedMoney=money && unique(nonempty.map(v=>[v[0]?.match(/[¥￥]/)?.[0],v.includes(','),v.split('.')[1]?.length].join()))>1;
    if(!ids && !mixedMoney && values.length>=2 && values.every(numeric) && !titles.some(t=>/率|占比/.test(t))){
      // 提示词仍指向原服务。计算值在独立的结果区提供。
      if(single && /单价|价格/.test(h)) return [
        task('平均单价','计算平均'+h),
        task('标记高低价','标出最高价和最低价'),
        task('价格分布',doc.orderDemo?'按价格区间统计订单数':'按价格区间统计数量')
      ];
      if(single && h==='销量') return [
        task('汇总销量','计算所选订单的总销量'),
        task('高于均值','标出销量高于平均值的订单'),
        task('销量排序','按销量从高到低排序')
      ];
      if(!single) return [
        task('求和',data.length===1?'计算所选数值的合计':'分别计算每列的合计'),
        task('平均值',data.length===1?'计算所选数值的平均值':'分别计算每列的平均值'),
        task('标记极值',data.length===1?'标出最大值和最小值':'标出每列的最大值和最小值')
      ];
      const field=titles[0]||'所选数值';
      return [task('求和','计算'+field+'的合计'),task('平均值','计算'+field+'的平均值'),task('标记异常','标出异常偏高或偏低的数值')];
    }
    if(values.length>=2 && values.every(dateKey)){
      const tasks=[task('按日汇总','按日期统计记录数'),task('日期排序','按日期从早到晚排序'),task('提取月份','提取日期中的年月')];
      if(unique(values.map(v=>v.replace(/\d/g,'#')))>1) tasks.unshift(task('统一日期','统一为 YYYY-MM-DD 格式'));
      return tasks.slice(0,3);
    }
    if(values.length>=2 && values.every(v=>/^[a-z]+(?:[ ,'-]+[a-z]+)+[.!?]?$/i.test(v)))
      return [task('翻译中文','将英文备注翻译成中文'),task('双语对照','生成中英文对照列'),task('提取要求','提取每条备注的处理要求')];
    if(single && values.every(v=>v.startsWith('='))) return [
      task('检查引用','检查公式引用是否一致'),task('解释公式','解释'+h+'的计算逻辑'),task('转为数值','将公式结果粘贴为数值')
    ];
    if(!single){
      const dim=titles.find(t=>/区域|渠道|品类|部门|客户|地区/.test(t));
      const metric=['销售额','金额','销量','数量','单价'].find(t=>titles.includes(t)&&data.some(row=>numeric(row[titles.indexOf(t)].replace(/[¥￥]/g,''))));
      if(dim && metric) {
        const second=titles.find(t=>t!==dim && /区域|渠道|品类|部门|地区/.test(t));
        return [
          task('分类汇总','按'+dim+'汇总'+metric,[['合计','按'+dim+'汇总'+metric+'，并添加合计行'],['占比','计算各'+dim+metric+'占总额的比例']]),
          task('占比分析','计算各'+(second||dim)+metric+'占比'),
          task('降序排列','按'+metric+'从高到低排序')
        ];
      }
      if(data.some(row=>row.every(v=>!v))) return [task('删除空行','删除选区内的整行空白'),...fallback.slice(0,2)];
      if(titles.every(Boolean) && data.length>=2) return [style,task('调整列宽','按内容自动调整列宽'),task('突出表头','突出表头并设置隔行底色')];
      return fallback;
    }
    const out=[];
    const add=(label,prompt)=>out.push(task(label,prompt));
    const repeated=unique(nonempty)<nonempty.length;
    if(raw.some(v=>v!==v.trim())) add('清理空格','去除'+h+'首尾空格');
    if(values.includes('')) add('标记空白','标记缺失的'+h);
    if(ids){
      if(repeated) add('标记重复','标出重复的'+h);
      add('检查编号','检查'+h+'位数是否一致');
      add('转为文本','将'+h+'保留为文本');
      add('查找缺号','检查'+h+'是否有断号');
    } else if(/金额|销售额|单价|价格/.test(h) && nonempty.every(v=>numeric(v.replace(/^[¥￥]/,'')))){
      if(mixedMoney) add('统一金额','统一千分位并保留两位小数');
      add('转为数值','去掉货币符号并转成数值');
      add('汇总金额','转换为数值后汇总'+h);
      add('降序排列','按'+h+'从高到低排序');
    } else if(/率|占比/.test(h) && nonempty.every(v=>/^\d+(\.\d+)?%?$/.test(v))){
      if(unique(nonempty.map(v=>v.includes('%')?'%'+(v.split('.')[1]?.length||0):'decimal'))>1) add('统一比例','统一为两位小数的百分比');
      add('计算均值','计算平均'+h);
      add('筛选比例','筛选'+h+'超过【比例】的行');
      add('排序','按'+h+'降序排列');
    } else {
      const sep=['|','/','-','，',','].find(d=>values.every(v=>v.includes(d)) && unique(values.map(v=>v.split(d).length))===1);
      if(sep){
        add('分列','按“'+sep+'”拆成'+values[0].split(sep).length+'列');
        add('提取首段',h==='商品规格'?'提取商品名称':'提取第一个分隔符前的内容');
        add('提取末段',h==='商品规格'?'提取颜色和尺码':'提取最后一个分隔符后的内容');
      }
      if(repeated && !/区域|渠道/.test(h)) add('标记重复','标出重复的'+h);
      if(repeated) {
        add('分类计数',h==='客户名称'?'统计每位客户的订单数':/区域|渠道/.test(h)?'统计各'+h+'的订单数':'统计各'+h+'的出现次数');
        add('去重清单','生成'+h+'去重清单');
      }
      if(titles[0] && nonempty.every(v=>!numeric(v))) add('筛选','按'+h+'筛选记录');
      if(!out.length && nonempty.some(numeric)) return fallback;
    }
    return [...out,...textTasks].slice(0,3);
  }
  window.RangeDemo={name,recommend,dateKey};
})();
