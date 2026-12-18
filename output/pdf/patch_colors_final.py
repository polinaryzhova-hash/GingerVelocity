from pathlib import Path
p=Path('output/pdf/build_reference.py');s=p.read_text(encoding='utf-8')
s=s.replace("'rgba(59,42,32,.32)']", "'rgba(59,42,32,.32)','#3b2a20','#625e56','#77736b','#8d887f','#E6DFD3','#a95732','#aaa59a']")
p.write_text(s,encoding='utf-8')
