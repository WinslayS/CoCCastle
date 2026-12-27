"""Responsive viewer and canonical PNG smoke tests. Requires Playwright Chromium."""
import struct
from pathlib import Path
from playwright.sync_api import sync_playwright
from build_standalone import build

root=Path(__file__).resolve().parent
caps=[60,55,50,45,40,35,30,25]
assert build()==(root/'clan_castle_local.html').read_text(encoding='utf-8'), 'Offline HTML is stale'
with sync_playwright() as p:
    browser=p.chromium.launch()
    page=browser.new_page(viewport={'width':1280,'height':900},accept_downloads=True)
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.goto((root/'clan_castle_local.html').as_uri())
    page.wait_for_function('window.POSTER_READY === true')
    baseline=page.evaluate('JSON.stringify(window.ALL_VALIDATED_COMBINATIONS)')
    count=page.evaluate('Object.values(window.ALL_VALIDATED_COMBINATIONS).flat().length')
    assert count==153, count
    # Synthetic packing regression: exact equal/unequal shares, narrow
    # fallback, large cards, and global pairing instead of manual row IDs.
    assert page.evaluate("""(()=>{
        const p=window.GuideLayout.plan;
        const shape=(w,width=1000)=>p(w,width,10).map(r=>[r.count,r.share]);
        const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
        return same(shape([300,300]),[[2,.5]])
            &&same(shape([180,620]),[[2,.25]])
            &&same(shape([620,180]),[[2,.75]])
            &&same(shape([260,510]),[[2,1/3]])
            &&same(shape([900,200,200]),[[1,1],[2,.5]])
            &&same(shape([200,200],500),[[1,1],[1,1]])
            &&shape([200,600,200,200]).reduce((n,r)=>n+r[0],0)===4;
    })()"""), 'Packing algorithm regression'
    heights={}
    # Layout/color assertions must observe the end state of the actual CSS
    # transitions. Keep animations enabled, and avoid hovering a toolbar button.
    page.mouse.move(0,0)
    for width in [1920,1440,1280,1024,820,768,701,700,440,390,360,320]:
        page.set_viewport_size({'width':width,'height':900})
        for cap in caps:
            page.evaluate('(cap)=>window.renderGuide(cap)',cap)
            page.evaluate('Promise.all([...document.querySelectorAll("#poster img")].map(img=>img.decode()))')
            page.wait_for_function('[...document.querySelectorAll("#poster img")].every(i=>i.dataset.previewState==="ready")')
            page.evaluate("""async ()=>{
                const toolbar=document.querySelector('.toolbar');
                // Flush styles after aria-pressed changes; then wait for the
                // real transitions rather than sleeping for a fixed duration.
                for(const button of toolbar.querySelectorAll('button')){
                    const s=getComputedStyle(button);
                    void s.backgroundColor; void s.color; void s.borderTopColor;
                }
                await Promise.allSettled(toolbar.getAnimations({subtree:true}).map(a=>a.finished));
            }""")
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'), (width,cap,'page overflow')
            bad=page.evaluate("""[...document.querySelectorAll('#poster .group,#poster .group-content,#poster .block-part,#poster .option,#poster .choices,#poster .cluster,#poster .hero-meta')].filter(e=>e.scrollWidth>e.clientWidth+4).map(e=>[e.className,e.closest('.group')?.dataset.group,e.scrollWidth,e.clientWidth])""")
            assert not bad,(width,cap,bad)
            assert page.locator('#poster .hero-range').is_visible()
            assert page.locator('#poster .brand-mark svg').is_visible()
            assert page.evaluate("""[...document.querySelectorAll('.section-title,.toolbar-title')].every(e=>getComputedStyle(e,'::before').content==='none')"""), 'Decorative heading slash must be absent'
            assert page.evaluate('JSON.stringify(window.ALL_VALIDATED_COMBINATIONS)')==baseline
            spacing=page.evaluate("""(()=>{
                const r=s=>document.querySelector(s).getBoundingClientRect();
                const toolbar=r('.toolbar'), hero=r('.hero');
                const desktop=innerWidth>=701;
                const gaps={toolbar:desktop?hero.left-toolbar.right:hero.top-toolbar.bottom,legend:r('.guide-notes').top-r('.section.test').bottom,main:r('.section.main').top-hero.bottom};
                gaps.aligned=!desktop||Math.abs(hero.top-toolbar.top)<=2;
                gaps.sidebarWidth=toolbar.width;
                gaps.posterWidth=r('#poster').width;
                gaps.buttonHeight=r('#guide-switch button').height;
                gaps.buttonFont=parseFloat(getComputedStyle(document.querySelector('#guide-switch button')).fontSize);
                if(desktop){
                    const style=s=>getComputedStyle(document.querySelector(s));
                    const group=style('.group');
                    const inactive=[...document.querySelectorAll('#guide-switch button[aria-pressed=false]')].map(e=>getComputedStyle(e));
                    const active=style('#guide-switch button[aria-pressed=true]');
                    gaps.styleChecks={
                        sharedSurface:style('.toolbar').backgroundColor===style('#poster').backgroundColor,
                        sharedLayout:style('.viewer-layout').backgroundColor===style('#poster').backgroundColor,
                        inactiveSurface:inactive.length===7&&inactive.every(s=>s.backgroundColor===group.backgroundColor),
                        inactiveBorder:inactive.every(s=>s.borderTopColor===group.borderTopColor),
                        inactiveRadius:inactive.every(s=>Math.abs(parseFloat(s.borderRadius)-parseFloat(group.borderRadius))<=1),
                        activeColor:active.color===style('.section.main .section-title').color,
                        headingColor:style('.toolbar-title').color===active.color,
                        exportColor:style('#export').color===active.color
                    };
                    gaps.unified=Object.values(gaps.styleChecks).every(Boolean);
                    if(!gaps.unified)gaps.styleValues={
                        inactive:inactive.map(s=>[s.backgroundColor,s.borderTopColor,s.borderRadius]),
                        group:[group.backgroundColor,group.borderTopColor,group.borderRadius],
                        activeColor:active.color,
                        expectedColor:style('.section.main .section-title').color
                    };
                }
                const cs=s=>getComputedStyle(document.querySelector(s));
                const poster=r('#poster'), shell=r('.poster-shell');
                const frame=cs('#poster'), outer=cs('.viewer-layout'), shellStyle=cs('.poster-shell');
                const border=(s,color)=>['Top','Right','Bottom','Left'].every(side=>s['border'+side+'Width']==='1px'&&s['border'+side+'Style']==='solid'&&s['border'+side+'Color']===color);
                const noBorder=s=>['Top','Right','Bottom','Left'].every(side=>parseFloat(s['border'+side+'Width'])===0);
                const close=(a,b)=>Math.abs(a-b)<1.1;
                const line=cs('.group').borderTopColor;
                gaps.frame=outer.boxShadow==='none'&&shellStyle.boxShadow==='none'
                    &&cs('.hero').borderBottomWidth==='3px'&&cs('.hero').borderBottomStyle==='solid';
                if(desktop){
                    const menu=cs('.toolbar'), layout=r('.viewer-layout');
                    gaps.frame=gaps.frame&&border(outer,line)&&noBorder(menu)&&noBorder(frame)
                        &&outer.borderRadius==='9px'&&outer.overflowX==='clip'
                        &&menu.borderRadius==='0px'&&frame.borderRadius==='0px'
                        &&menu.boxShadow==='none'&&outer.backgroundColor===frame.backgroundColor
                        &&shellStyle.borderLeftWidth==='1px'&&shellStyle.borderLeftStyle==='solid'&&shellStyle.borderLeftColor===line
                        &&['Top','Right','Bottom'].every(side=>parseFloat(shellStyle['border'+side+'Width'])===0)
                        &&close(toolbar.left,layout.left+1)&&close(toolbar.right,shell.left)
                        &&close(shell.top,layout.top+1)&&close(shell.bottom,layout.bottom-1)
                        &&close(shell.right,layout.right-1)&&close(poster.left,shell.left+1)&&close(poster.right,shell.right)
                        &&close(hero.left,poster.left)&&close(hero.right,poster.right);
                }else{
                    gaps.frame=gaps.frame&&noBorder(outer)&&noBorder(shellStyle)&&border(frame,line)
                        &&close(poster.left,shell.left)&&close(poster.right,shell.right)
                        &&close(hero.left,poster.left+1)&&close(hero.right,poster.right-1);
                }
                gaps.modularLayout=[...document.querySelectorAll('.groups')].every(list=>{
                    const rows=[...list.children], box=list.getBoundingClientRect();
                    const gap=parseFloat(getComputedStyle(list).rowGap);
                    const ids=[...list.querySelectorAll('.group')].map(e=>Number(e.dataset.group));
                    return rows.every((row,i)=>{
                        const rect=row.getBoundingClientRect(),cards=[...row.children];
                        const share=Number(row.dataset.share);
                        const a=cards[0].getBoundingClientRect();
                        const b=cards[1]?.getBoundingClientRect();
                        return row.matches('.group-row')&&cards.length>=1&&cards.length<=2
                            &&close(rect.left,box.left)&&close(rect.right,box.right)
                            &&(i===0||close(rect.top,rows[i-1].getBoundingClientRect().bottom+gap))
                            &&close(a.left,rect.left)&&close(a.top,rect.top)&&close(a.bottom,rect.bottom)
                            &&(b?window.GuideLayout.config.shares.includes(share)&&close(b.right,rect.right)
                                &&close(b.top,a.top)&&close(b.bottom,a.bottom)&&close(b.left-a.right,gap)
                                &&close(a.width,(rect.width-gap)*share)
                                &&cards.every(c=>{
                                    const oneLine=nodes=>{
                                        const rects=[...nodes].map(e=>e.getBoundingClientRect());
                                        return rects.every(r=>close(r.top+r.height/2,rects[0].top+rects[0].height/2));
                                    };
                                    return oneLine(c.querySelectorAll('.group-content > .block-part'))
                                        &&[...c.querySelectorAll('.choices')].every(e=>oneLine(e.children))
                                        &&[...c.querySelectorAll('.cluster')].every(e=>oneLine(e.children));
                                })
                                :share===1&&close(a.right,rect.right))
                            &&cards.every(c=>{
                                const content=c.querySelector('.group-content'), s=getComputedStyle(content);
                                return close(c.querySelector('.block-part').getBoundingClientRect().left,content.getBoundingClientRect().left+parseFloat(s.borderLeftWidth)+parseFloat(s.paddingLeft));
                            });
                    })&&ids.every((id,i)=>i===0||id>ids[i-1])
                        &&(box.width>=window.GuideLayout.config.minPairWidth||rows.every(row=>row.children.length===1));
                });
                gaps.semanticFrames=[...document.querySelectorAll('.group')].every(card=>{
                    const outer=getComputedStyle(card), idx=card.querySelector('.group-index');
                    const compact=idx.getBoundingClientRect().width<30;
                    const number=getComputedStyle(idx), isTest=!!card.closest('.test');
                    const expected=isTest?'rgb(164, 201, 216)':'rgb(239, 197, 121)';
                    const outline=isTest?'rgb(119, 155, 171)':'rgb(180, 147, 92)';
                    const content=card.querySelector('.group-content'), s=getComputedStyle(content);
                    const rect=content.getBoundingClientRect();
                    const parts=[...content.querySelectorAll(':scope > .block-part')];
                    const lastRight=Math.max(...parts.map(e=>e.getBoundingClientRect().right));
                    const operatorColor='rgb(174, 184, 197)';
                    return border(outer,line)&&border(s,outline)&&s.borderRadius===outer.borderRadius
                        &&number.fontSize===(compact?'15px':'18px')&&Number(number.fontWeight)>=800
                        &&number.color===expected&&close(idx.getBoundingClientRect().width,compact?26:36)
                        &&[...card.querySelectorAll('.join,.slash')].every(e=>getComputedStyle(e).color===operatorColor&&content.contains(e))
                        &&[...content.querySelectorAll('.block-part,.cluster,.choices,.option')].every(e=>noBorder(getComputedStyle(e)))
                        &&parts.every(e=>e.getBoundingClientRect().right<=rect.right+1)
                        &&(new Set(parts.map(e=>Math.round(e.getBoundingClientRect().top+e.getBoundingClientRect().height/2))).size>1
                            ||[...content.querySelectorAll('.cluster,.choices')].some(e=>{
                                const children=[...e.children].map(c=>c.getBoundingClientRect());
                                return children.some(r=>Math.abs(r.top+r.height/2-children[0].top-children[0].height/2)>1.1);
                            })
                            ||close(rect.right,lastRight+parseFloat(s.paddingRight)+parseFloat(s.borderRightWidth)));
                });
                gaps.uniformTiles=new Set([...document.querySelectorAll('.group .unit')].map(e=>e.getBoundingClientRect().width.toFixed(2))).size===1;
                gaps.notesLast=document.querySelector('.content').lastElementChild.matches('.guide-notes')
                    &&r('.guide-notes').top>=r('.section.test').bottom;
                const items=[...document.querySelectorAll('.legend-item')].map(e=>e.getBoundingClientRect());
                const mid=e=>e.top+e.height/2;
                gaps.rows=items.slice(1).every((e,i)=>Math.abs(mid(e)-mid(items[i]))<=2&&e.left>=items[i].right+5);
                const legend=document.querySelector('.legend');
                const legendStyle=getComputedStyle(legend);
                const labels=[...legend.querySelectorAll('.legend-label,.how-item')];
                const signs=[...legend.querySelectorAll('.legend-sign,.symbol')];
                const tiles=[...legend.querySelectorAll('.unit')];
                const center=mid(tiles[0].getBoundingClientRect());
                const height=tiles[0].getBoundingClientRect().height;
                gaps.legendStyle=border(legendStyle,line)
                    &&legendStyle.backgroundColor===cs('.group').backgroundColor
                    &&[...labels,...signs,...tiles,...legend.querySelectorAll('.how-item > span:last-child')].every(e=>close(mid(e.getBoundingClientRect()),center))
                    &&items.every(e=>close(e.height,height))
                    &&labels.every(e=>getComputedStyle(e).color===cs('.notes-title').color)
                    &&signs.every(e=>getComputedStyle(e).color==='rgb(174, 184, 197)'&&getComputedStyle(e).fontSize===getComputedStyle(signs[0]).fontSize)
                    &&[...legend.querySelectorAll('.qty')].every(e=>getComputedStyle(e).bottom==='0px'&&getComputedStyle(e).right==='0px')
                    &&[...legend.querySelectorAll('.legend-item + .legend-item')].every(e=>getComputedStyle(e).borderLeftColor===line);
                gaps.legendOperators=signs.length===4&&signs.every(e=>{
                    const svg=e.querySelector('svg'), path=svg?.querySelector('path');
                    if(!path)return false;
                    const b=path.getBBox(), m=path.getScreenCTM();
                    const point=new DOMPoint(b.x+b.width/2,b.y+b.height/2).matrixTransform(m);
                    return close(point.y,center)&&close(point.x,e.getBoundingClientRect().left+e.getBoundingClientRect().width/2)
                        &&close(e.getBoundingClientRect().width,signs[0].getBoundingClientRect().width)
                        &&path.getAttribute('stroke-width')==='1.7';
                });
                const typography=['fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','textTransform','color'];
                const labelStyle=getComputedStyle(legend.querySelector('.legend-label'));
                gaps.legendTypography=[...legend.querySelectorAll('.legend-label,.how-item > span:last-child')].every(e=>{
                    const s=getComputedStyle(e);
                    return typography.every(property=>s[property]===labelStyle[property]);
                });
                gaps.legendFits=legend.scrollWidth<=legend.clientWidth+2;
                gaps.legendHeight=r('.legend').height;
                const tabs=[...document.querySelectorAll('#guide-switch button')].map(e=>e.getBoundingClientRect());
                const tabBox=r('#guide-switch');
                gaps.tabsFit=tabs.length===8&&tabs.every(e=>e.left>=tabBox.left-1&&e.right<=tabBox.right+1&&e.top>=tabBox.top-1&&e.bottom<=tabBox.bottom+1&&e.height>=43);
                gaps.tabRows=new Set(tabs.map(e=>Math.round(e.top))).size;
                return gaps;
            })()""")
            assert (abs(spacing['toolbar']-1)<1.1 if width>=701 else spacing['toolbar']>=12) and spacing['legend']>=15 and spacing['main']>=18,(width,cap,spacing)
            assert spacing['semanticFrames'],(width,cap,'Semantic block outlines and compact numbers',spacing)
            assert spacing['modularLayout'] and spacing['uniformTiles'] and spacing['notesLast'],(width,cap,'Consistent modular rows and notes order',spacing)
            assert spacing['legendStyle'],(width,cap,'Guide notes palette and vertical alignment',spacing)
            assert spacing['legendTypography'],(width,cap,'Guide notes labels must share typography',spacing)
            assert spacing['legendOperators'],(width,cap,'Visible operator strokes must align with the legend centerline',spacing)
            assert spacing['rows'] and spacing['tabsFit'] and spacing['tabRows']==(8 if width>=701 else 2),(width,cap,spacing)
            assert spacing['aligned'],(width,cap,'sidebar and guide must align at top',spacing)
            assert spacing['frame'],(width,cap,'single continuous frame and hero divider',spacing)
            if width>=701:
                assert spacing['unified'],(width,cap,'sidebar must use guide styling',spacing)
                assert 155<=spacing['sidebarWidth']<=257 and spacing['posterWidth']>=480,(width,cap,spacing)
                if width>=1280:
                    assert spacing['sidebarWidth']>=230 and spacing['buttonHeight']>=53 and spacing['buttonFont']>=15,(width,cap,spacing)
                elif width<=1024:
                    assert spacing['buttonHeight']>=47 and spacing['buttonFont']>=12,(width,cap,spacing)
            if width>=390:
                assert spacing['legendFits'],(width,cap,'legend must fit without scrolling',spacing)
            if width<=700:
                assert spacing['legendHeight']<=56,(width,cap,'legend too tall',spacing)
            if width<=700:
                assert page.locator('#poster .group .unit').first.evaluate('e=>e.getBoundingClientRect().width')>=41
                assert page.evaluate("""(()=>{const a=document.querySelector('[data-cap][aria-pressed=true]').getBoundingClientRect(),b=document.querySelector('.switch').getBoundingClientRect();return a.left>=b.left-2&&a.right<=b.right+2})()"""),(width,cap,'active tab clipped')
            page.evaluate('window.scrollTo(0,500)')
            if page.evaluate('window.scrollY')>=20:
                expected_top=12 if width>=701 else 0
                assert abs(page.locator('.toolbar').bounding_box()['y']-expected_top)<=1,(width,cap,'toolbar not sticky')
            page.evaluate('window.scrollTo(0,0)')
        print('Responsive layout:',width,'px, all 8 guides')
    assert page.evaluate("""(()=>{
        const clone=document.getElementById('poster').cloneNode(true);
        clone.setAttribute('data-export','');
        document.body.append(clone);
        window.GuideLayout.apply(clone,true);
        const s=getComputedStyle(clone);
        const groups=[...clone.querySelectorAll('.groups')];
        const ok=s.borderTopWidth==='1px'&&s.borderTopColor==='rgb(57, 65, 74)'&&s.borderRadius==='0px'&&clone.offsetWidth===1120
            &&groups.every(list=>[...list.children].every(row=>row.matches('.group-row')&&row.children.length<=2
              &&Math.abs(row.getBoundingClientRect().width-list.clientWidth)<1))
            &&groups.some(list=>[...list.children].some(row=>row.children.length===2))
            &&clone.querySelector('.content').lastElementChild.matches('.guide-notes');
        clone.remove();return ok;
    })()"""), 'Canonical PNG frame must remain unchanged'
    for width in [1440,820,390]:
        page.set_viewport_size({'width':width,'height':900})
        page.evaluate('window.renderGuide(60)')
        with page.expect_download(timeout=30000) as d:
            page.locator('#export').click()
        path=d.value.path()
        with open(path,'rb') as f:
            header=f.read(24)
        assert header[:8]==b'\x89PNG\r\n\x1a\n'
        dims=struct.unpack('>II',header[16:24])
        assert dims[0]==2240,dims
        heights[width]=dims[1]
    assert heights[1440]==heights[820]==heights[390],heights
    # Confirm the live button transition still exists, then test reduced motion.
    assert page.locator('#guide-switch button').first.evaluate("e=>getComputedStyle(e).transitionProperty.includes('background-color')")
    page.emulate_media(reduced_motion='reduce')
    assert page.locator('#guide-switch button').first.evaluate('e=>getComputedStyle(e).transitionProperty')=='none'
    assert page.locator('.unit img').first.evaluate('e=>getComputedStyle(e).transitionProperty')=='none'
    assert not errors,errors
    browser.close()
    print('Canonical export and reduced motion passed',heights)
