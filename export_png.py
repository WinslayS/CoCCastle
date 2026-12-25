"""Optional CLI exporter (Python + Playwright Chromium). No internet needed after installation.
Usage: python export_png.py [55|60|both] [scale]
For installed Chromium: set CHROMIUM_EXECUTABLE to its path.
"""
from pathlib import Path
import json, os, sys
from playwright.sync_api import sync_playwright
from build_standalone import build
root=Path(__file__).resolve().parent
choice=sys.argv[1] if len(sys.argv)>1 else 'both'
if choice not in ('55','60','both'): raise SystemExit('Choose 55, 60 or both')
scale=float(sys.argv[2]) if len(sys.argv)>2 else 2
with sync_playwright() as p:
    options={'headless':True,'args':['--no-sandbox']}
    if os.getenv('CHROMIUM_EXECUTABLE'): options['executable_path']=os.environ['CHROMIUM_EXECUTABLE']
    browser=p.chromium.launch(**options)
    page=browser.new_page(viewport={'width':1200,'height':1800},device_scale_factor=scale)
    page.set_content(build(),wait_until='load')
    page.wait_for_function('window.POSTER_READY === true')
    for cap in ([55,60] if choice=='both' else [int(choice)]):
        page.evaluate('(cap)=>window.renderGuide(cap)',cap)
        page.evaluate('document.fonts.ready')
        page.evaluate('Promise.all([...document.images].map(img=>img.decode()))')
        bad=page.evaluate('Array.from(document.querySelectorAll(".group-content, .choices")).filter(e=>e.scrollWidth > e.clientWidth+1).map(e=>[e.closest(".group")?.dataset.group,e.scrollWidth,e.clientWidth])')
        if bad: raise RuntimeError(f'Overflow: {bad}')
        records=page.evaluate('window.VALIDATED_COMBINATIONS')
        output=root/f'clan_castle_{cap}_slots.png'
        page.locator('#poster').screenshot(path=str(output),animations='disabled')
        print(f'{cap} slots: {len(records)} validated combinations → {output.name}')
    (root/'validated_combinations.json').write_text(json.dumps(page.evaluate('window.ALL_VALIDATED_COMBINATIONS'),indent=2))
    browser.close()
