import os, io

base = os.path.dirname(os.path.abspath(__file__))
root = os.path.dirname(base)

def read(name):
    with io.open(os.path.join(base, name), encoding='utf-8') as f:
        return f.read()

tpl = read('template.html')
style = read('style.css')
data = '\n'.join(read(n) for n in ['data_pc1.js', 'data_pc2.js', 'data_dl1.js', 'data_dl2.js'])
pig = read('pig_assets.js')
app = read('app.js')

html = tpl.replace('/*STYLE*/', style).replace('/*DATA*/', data + '\n' + pig).replace('/*APP*/', app)
out = os.path.join(root, 'index.html')
with io.open(out, 'w', encoding='utf-8') as f:
    f.write(html)
print('built', out, len(html), 'chars')
