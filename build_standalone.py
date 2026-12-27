"""Build a single offline HTML document with embedded images and editable source."""
from pathlib import Path
import base64, json, sys
root = Path(__file__).resolve().parent

def build():
    html = (root/'index.html').read_text(encoding='utf-8')
    css = (root/'styles.css').read_text(encoding='utf-8')
    data = (root/'combinations.js').read_text(encoding='utf-8')
    render = (root/'render.js').read_text(encoding='utf-8')
    layout = (root/'layout.js').read_text(encoding='utf-8')
    assets = {f.stem:'data:image/webp;base64,'+base64.b64encode(f.read_bytes()).decode('ascii') for f in sorted((root/'assets').glob('*.webp'))}
    mark = base64.b64encode((root/'assets/brand/mark.svg').read_bytes()).decode('ascii')
    html=html.replace('href="assets/brand/mark.svg"', 'href="data:image/svg+xml;base64,'+mark+'"')
    html=html.replace('<link rel="stylesheet" href="styles.css">','<style>\n'+css+'\n</style>')
    html=html.replace('<script src="combinations.js"></script>','<script>\n'+data+'\n</script>')
    html=html.replace('<script src="layout.js"></script>','<script>\n'+layout+'\n</script>')
    html=html.replace('<script src="render.js"></script>','<script>\nwindow.EMBEDDED_ASSETS = '+json.dumps(assets, separators=(',',':'))+';\nwindow.EXPORT_STYLES = '+json.dumps(css)+';\n</script>\n<script>\n'+render+'\n</script>')
    return html

if __name__ == '__main__':
    output = Path(sys.argv[1]) if len(sys.argv)>1 else root/'clan_castle_local.html'
    output.write_text(build(), encoding='utf-8')
    print(output)
