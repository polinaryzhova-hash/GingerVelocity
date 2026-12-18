p='output/pdf/build_reference.py'
s=open(p,encoding='utf-8-sig').read()
needle='def footer(canvas,doc):'
insert=r'''
story.append(PageBreak())
section('08 · Полный список уникальных цветов','Сводный список уникальных цветовых значений из общих страниц и calculator.html. HEX с alpha и rgba оставлены в исходной записи.')
all_values=['#17140f','#17161255','#19181524','#1d1a17','#211f1b','#221d17','#25221f','#28251f','#2f7d4f','#302b25','#3a3228','#59b87f','#6b625a','#72a17b','#a39888','#b3261e','#b7791f','#c4501b','#c49a62','#c8786f','#e0a949','#e6dfd5','#ee7c47','#ef6b62','#f2ece4','#faf7f2','#ffffff20','#ffffff27','#ffffff2b','#ffffff2c','#ffffff30','#ffffff35','#ffffff3b','#ffffff40','#ffffff50','#ffffff70','#fff9','#0009','#0b0b0b0c','#0b0b0b92','#0b0b0bdd','#100e0bc4','#171612','#191815','#1d1c19','#272520','#292722','#d96732','#d99570','#d99b79','#d8d2c8','#c8c2b9','#bcb7ad','#b9b4aa','#c6c0b4','#c9c3b9','#d6d0c6','#ddd7cc','#ded5c5','#e28a5e','#e4e0d9','#e7a27e','#e7dfd1','#f3f0e9','#f5f1e9','#ffe0cd','#fff','#fff0e9','#bbb','#c4bcb0','rgba(25,24,21,.16)','rgba(169,87,50,.1)','rgba(255,255,255,.22)','rgba(59,42,32,.2)','rgba(59,42,32,.32)']
allrows=[[P('Цвет','CellHeadGV'),P('CSS-значение','CellHeadGV'),P('Формат','CellHeadGV')]]
for value in all_values:
    m=re.match(r'#([0-9a-fA-F]{6})',value)
    fill='#'+m.group(1) if m else '#77736b'
    box=Table([['']],colWidths=[12*mm],rowHeights=[4.5*mm],style=TableStyle([('BACKGROUND',(0,0),(-1,-1),colors.HexColor(fill)),('BOX',(0,0),(-1,-1),.4,colors.HexColor('#8b8378'))]))
    kind='RGBA с alpha' if value.startswith('rgba') else ('HEX с alpha' if value.startswith('#') and len(value)>7 else 'HEX')
    allrows.append([box,P(value,'CellGV'),P(kind,'CellGV')])
table(allrows,[21*mm,52*mm,112*mm])

'''
if needle not in s: raise SystemExit('footer anchor missing')
s=s.replace(needle,insert+needle)
open(p,'w',encoding='utf-8').write(s)
