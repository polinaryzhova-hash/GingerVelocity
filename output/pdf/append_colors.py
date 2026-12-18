from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet,ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate,Paragraph,Table,TableStyle,Spacer
import os
for n,p in [('Arial','C:/Windows/Fonts/arial.ttf'),('Arial-Bold','C:/Windows/Fonts/arialbd.ttf')]:pdfmetrics.registerFont(TTFont(n,p))
ss=getSampleStyleSheet();ss.add(ParagraphStyle(name='p',fontName='Arial',fontSize=7.4,leading=9.3));ss.add(ParagraphStyle(name='h',fontName='Arial-Bold',fontSize=7.4,leading=9.3));ss.add(ParagraphStyle(name='t',fontName='Arial-Bold',fontSize=18,leading=22,textColor=colors.HexColor('#191815')))
values=['#17140f','#17161255','#19181524','#1d1a17','#211f1b','#221d17','#25221f','#28251f','#2f7d4f','#302b25','#3a3228','#59b87f','#6b625a','#72a17b','#a39888','#b3261e','#b7791f','#c4501b','#c49a62','#c8786f','#e0a949','#e6dfd5','#ee7c47','#ef6b62','#f2ece4','#faf7f2','#ffffff20','#ffffff27','#ffffff2b','#ffffff2c','#ffffff30','#ffffff35','#ffffff3b','#ffffff40','#ffffff50','#ffffff70','#fff9','#0009','#0b0b0b0c','#0b0b0b92','#0b0b0bdd','#100e0bc4','#171612','#191815','#1d1c19','#272520','#292722','#d96732','#d99570','#d99b79','#d8d2c8','#c8c2b9','#bcb7ad','#b9b4aa','#c6c0b4','#c9c3b9','#d6d0c6','#ddd7cc','#ded5c5','#e28a5e','#e4e0d9','#e7a27e','#e7dfd1','#f3f0e9','#f5f1e9','#ffe0cd','#fff','#fff0e9','#bbb','#c4bcb0','rgba(25,24,21,.16)','rgba(169,87,50,.1)','rgba(255,255,255,.22)','rgba(59,42,32,.2)','rgba(59,42,32,.32)']
def para(x,s='p'):return Paragraph(x,ss[s])
def sw(h):
 c='#77736b'
 if h.startswith('#'):
  x=h[1:]
  if len(x)==3:c='#'+''.join(a*2 for a in x)
  elif len(x)>=6:c='#'+x[:6]
 return Table([['']],colWidths=[11*mm],rowHeights=[4.5*mm],style=TableStyle([('BACKGROUND',(0,0),(-1,-1),colors.HexColor(c)),('BOX',(0,0),(-1,-1),.3,colors.grey)]))
rows=[[para('Образец','h'),para('CSS-цвет','h'),para('Использование','h')]]
for v in values:rows.append([sw(v),para(v),para('Цвет, граница, состояние или прозрачность, объявленные в CSS сайта/калькулятора')])
t=Table(rows,colWidths=[18*mm,39*mm,130*mm],repeatRows=1);t.setStyle(TableStyle([('VALIGN',(0,0),(-1,-1),'MIDDLE'),('LEFTPADDING',(0,0),(-1,-1),5),('RIGHTPADDING',(0,0),(-1,-1),5),('TOPPADDING',(0,0),(-1,-1),3),('BOTTOMPADDING',(0,0),(-1,-1),3),('LINEBELOW',(0,0),(-1,-1),.3,colors.HexColor('#d7cfc1')),('BACKGROUND',(0,0),(-1,0),colors.HexColor('#e7dfd1'))]))
out='output/pdf/colors-appendix.pdf';SimpleDocTemplate(out,pagesize=A4,leftMargin=14*mm,rightMargin=14*mm,topMargin=15*mm,bottomMargin=17*mm).build([para('Приложение · полный список уникальных CSS-цветов','t'),Spacer(1,4*mm),para('Уникальные значения из index.html и calculator.html. Общие страницы about, services, concepts используют тот же общий стиль. HEX с alpha и rgba сохранены в исходной записи.'),Spacer(1,3*mm),t]);
from reportlab.platypus import SimpleDocTemplate
SimpleDocTemplate(out,pagesize=A4,leftMargin=14*mm,rightMargin=14*mm,topMargin=15*mm,bottomMargin=17*mm).build([para('Приложение · полный список уникальных CSS-цветов','t'),Spacer(1,4*mm),para('Уникальные значения из index.html и calculator.html. Общие страницы about, services, concepts используют тот же общий стиль. HEX с alpha и rgba сохранены в исходной записи.'),Spacer(1,3*mm),t])
# replace temporary append with table (second build above was intentionally a header-only layout)
SimpleDocTemplate(out,pagesize=A4,leftMargin=14*mm,rightMargin=14*mm,topMargin=15*mm,bottomMargin=17*mm).build([para('Приложение · полный список уникальных CSS-цветов','t'),Spacer(1,4*mm),para('Уникальные значения из index.html и calculator.html. Общие страницы about, services, concepts используют тот же общий стиль. HEX с alpha и rgba сохранены в исходной записи.'),Spacer(1,3*mm),t])
