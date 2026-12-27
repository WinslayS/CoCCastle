/* Responsive row packing. Adjust these values, not individual guide cards. */
(() => {
  'use strict';
  const config = Object.freeze({
    // Fractions of the usable row width (the gutter is subtracted first).
    shares: Object.freeze([1/4, 1/3, 1/2, 2/3, 3/4]),
    minPairWidth: 680, // Below this available content width, use one card per row.
    safety: 5,       // Allow for subpixel rounding and quantity badges.
  });

  // Preserve order, minimize row count, then choose the best-fitting split.
  // Never rearrange groups or assign more than two to a row.
  function plan(widths, width, gap, settings=config) {
    const usable = width - gap;
    const dp = Array(widths.length+1);
    dp[widths.length] = {rows:0,cost:0,parts:[]};
    for(let i=widths.length-1;i>=0;i--){
      const next=dp[i+1];
      let best={rows:next.rows+1,cost:next.cost,parts:[{count:1,share:1},...next.parts]};
      if(i+1<widths.length && width>=settings.minPairWidth && usable>0){
        const a=widths[i]+settings.safety,b=widths[i+1]+settings.safety;
        const ideal=a/(a+b);
        for(const share of settings.shares){
          if(a>usable*share || b>usable*(1-share))continue;
          const tail=dp[i+2];
          const cost=tail.cost+Math.abs(share-ideal);
          const candidate={rows:tail.rows+1,cost,parts:[{count:2,share},...tail.parts]};
          // In a tie, prefer pairing the earlier items.
          if(candidate.rows<best.rows || (candidate.rows===best.rows && candidate.cost<=best.cost+1e-9))best=candidate;
        }
      }
      dp[i]=best;
    }
    return dp[0].parts;
  }

  const cache = new WeakMap();
  function apply(root, force=false) {
    for(const list of root.querySelectorAll('.groups')){
      const width=list.clientWidth;
      if(width<=0)continue;
      const cards=[...list.querySelectorAll('.group')];
      const first=cards[0];
      if(!first)continue;
      const signature=[width,getComputedStyle(first).getPropertyValue('--tile'),getComputedStyle(list).rowGap].join('|');
      if(!force && cache.get(list)===signature)continue;
      // Measure real max-content boxes before images finish loading. All unit
      // dimensions are reserved by CSS; text, separators, borders, and padding
      // are included. The temporary measuring styles never reach the screen.
      const previousMinHeight=list.style.minHeight;
      list.style.minHeight=list.getBoundingClientRect().height+'px';
      list.dataset.measuring='';
      let widths;
      try{widths=cards.map(card=>Math.ceil(card.getBoundingClientRect().width));}
      finally{delete list.dataset.measuring;list.style.minHeight=previousMinHeight;}
      const gap=parseFloat(getComputedStyle(list).rowGap)||0;
      const rows=plan(widths,width,gap);
      const key=rows.map(r=>r.count+':'+r.share).join('|');
      if(list.dataset.plan!==key || list.querySelectorAll(':scope > .group-row').length!==rows.length){
        const fragment=document.createDocumentFragment();
        let cursor=0;
        for(const {count,share} of rows){
          const row=document.createElement('div');
          row.className='group-row';
          row.setAttribute('role','presentation');
          row.dataset.share=String(share);
          row.style.gridTemplateColumns=count===1?'minmax(0,1fr)':
            'minmax(0,'+share+'fr) minmax(0,'+(1-share)+'fr)';
          for(let j=0;j<count;j++)row.append(cards[cursor++]);
          fragment.append(row);
        }
        list.replaceChildren(fragment);
        list.dataset.plan=key;
      }
      cache.set(list,signature);
    }
  }
  window.GuideLayout=Object.freeze({config,plan,apply});
})();
