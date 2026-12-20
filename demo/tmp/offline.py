from pathlib import Path
import re
inter=Path('../../../node_modules/@fontsource-variable/inter/index.css').read_text()
fonts=re.findall(r'/\* inter-(?:latin|cyrillic)-wght-normal \*/\s+@font-face.+?\}',inter,re.S)
extra=Path('tmp/fonts.css').read_text()
extra=re.sub(r'/\* [^*]*\*/\s*@font-face \{\s*font-family: \'Tenor Sans\'.+?\}', '',extra,flags=re.S)
Path('vendor/fonts.css').write_text('\n'.join(fonts).replace('Inter Variable','Inter').replace('./files/','./')+'\n'+re.sub('https://fonts.gstatic.com/.+?/([^/]+?\.woff2)',r'./\1',extra))
for src in Path('tmp').glob('*.html'):
    s=src.read_text()
    s=re.sub(r'<link [^>]+?fonts\.[^>]+>|@import url\(.*?\);|<script type="importmap">.*?</script>', '',s,flags=re.S)
    s=s.replace('https://cdn.tailwindcss.com','../vendor/tailwind.js').replace('https://unpkg.com/lucide@latest','../vendor/lucide.js').replace('https://media.tenor.com/2roX3uxz_68AAAAC/cat-wig.gif','./assets/cat-wig.gif')
    s=re.sub('https://cdn.jsdelivr.net/npm/canvas-confetti@[^"]+', '../vendor/confetti.js',s)
    s=re.sub(r"  function formatLeadMessage\(lead\).*?return \{ mode: 'local', lead \};\s*}", "  async function sendWidgetLead() { await simulateRequest(); return {mode:'demo'}; }", s,flags=re.S)
    s=re.sub('await fetch\\(LEAD_CONFIG.webhookUrl, \\{.*?\\}\\);','await simulateRequest();',s,flags=re.S)
    s=s.replace('https://widgets0-production.up.railway.app','').replace('localStorage.', 'demoStore.')
    s=s.replace('<head>', '''<head>
<meta http-equiv="Content-Security-Policy" content="default-src 'self' file: data: blob: 'unsafe-inline' 'unsafe-eval'; form-action 'none'; connect-src 'none'; object-src 'none'; base-uri 'none'">
<link rel="stylesheet" href="../vendor/fonts.css">
<script src="../vendor/demo.js"></script>''')
    Path('widgets',src.name).write_text(s)
