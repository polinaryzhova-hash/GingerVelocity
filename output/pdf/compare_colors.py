import re
from pathlib import Path
fs=['index.html','calculator.html']
s='\n'.join(Path(x).read_text(encoding='utf-8') for x in fs)
actual=set(re.findall(r'#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)',s))
b=Path('output/pdf/build_reference.py').read_text(encoding='utf-8')
m=re.search(r'all_values=\[(.*?)\]',b,re.S)
listed=set(re.findall(r"'([^']+)'",m.group(1)))
print('actual',len(actual),'listed',len(listed),'missing',sorted(actual-listed),'extra',sorted(listed-actual))
