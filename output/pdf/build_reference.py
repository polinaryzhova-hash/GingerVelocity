import re, os
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether
from reportlab.pdfgen.canvas import Canvas

OUT='output/pdf/GingerVelocity-fonts-and-colors.pdf'
os.makedirs(os.path.dirname(OUT),exist_ok=True)
# Embedded fonts used to reliably render Russian and English.
for name,path in [('Arial','C:/Windows/Fonts/arial.ttf'),('Arial-Bold','C:/Windows/Fonts/arialbd.ttf'),('Georgia','C:/Windows/Fonts/georgia.ttf'),('Georgia-Bold','C:/Windows/Fonts/georgiab.ttf'),('Georgia-Italic','C:/Windows/Fonts/georgiai.ttf')]:
    pdfmetrics.registerFont(TTFont(name,path))
pdfmetrics.registerFontFamily('Arial',normal='Arial',bold='Arial-Bold',italic='Arial',boldItalic='Arial-Bold')
pdfmetrics.registerFontFamily('Georgia',normal='Georgia',bold='Georgia-Bold',italic='Georgia-Italic',boldItalic='Georgia-Bold')

INK=colors.HexColor('#191815'); PAPER=colors.HexColor('#f3f0e9'); CREAM=colors.HexColor('#e7dfd1'); ORANGE=colors.HexColor('#a95732'); MUTED=colors.HexColor('#77736b');
styles=getSampleStyleSheet()
styles.add(ParagraphStyle(name='TitleGV',fontName='Georgia',fontSize=29,leading=33,textColor=INK,spaceAfter=8))
styles.add(ParagraphStyle(name='Sub',fontName='Arial',fontSize=10,leading=15,textColor=MUTED,spaceAfter=9))
styles.add(ParagraphStyle(name='H1GV',fontName='Georgia',fontSize=21,leading=25,textColor=INK,spaceBefore=3,spaceAfter=9))
styles.add(ParagraphStyle(name='H2GV',fontName='Arial-Bold',fontSize=12,leading=16,textColor=ORANGE,spaceBefore=8,spaceAfter=5))
styles.add(ParagraphStyle(name='BodyGV',fontName='Arial',fontSize=9,leading=13,textColor=INK,spaceAfter=4))
styles.add(ParagraphStyle(name='SmallGV',fontName='Arial',fontSize=7.5,leading=10,textColor=MUTED))
styles.add(ParagraphStyle(name='CellGV',fontName='Arial',fontSize=7.8,leading=10,textColor=INK))
styles.add(ParagraphStyle(name='CellHeadGV',fontName='Arial-Bold',fontSize=7.8,leading=10,textColor=INK))
styles.add(ParagraphStyle(name='SampleGV',fontName='Georgia',fontSize=16,leading=20,textColor=INK,spaceAfter=2))
styles.add(ParagraphStyle(name='SampleSansGV',fontName='Arial',fontSize=11,leading=15,textColor=INK))

story=[]
def P(text,style='BodyGV'): return Paragraph(text,styles[style])
def section(title,desc=None):
    story.append(P(title,'H1GV'))
    if desc: story.append(P(desc,'Sub'))
def table(data,widths,header=True, rowHeights=None):
    t=Table(data,colWidths=widths,repeatRows=1 if header else 0,rowHeights=rowHeights,hAlign='LEFT')
    cmds=[('VALIGN',(0,0),(-1,-1),'MIDDLE'),('LEFTPADDING',(0,0),(-1,-1),6),('RIGHTPADDING',(0,0),(-1,-1),6),('TOPPADDING',(0,0),(-1,-1),5),('BOTTOMPADDING',(0,0),(-1,-1),5),('LINEBELOW',(0,0),(-1,-1),.35,colors.HexColor('#d7cfc1'))]
    if header: cmds += [('BACKGROUND',(0,0),(-1,0),colors.HexColor('#e7dfd1')),('LINEBELOW',(0,0),(-1,0),.7,ORANGE)]
    t.setStyle(TableStyle(cmds)); story.append(t)
def swatch(hexcode):
    return Table([['']],colWidths=[13*mm],rowHeights=[5*mm],style=TableStyle([('BACKGROUND',(0,0),(-1,-1),colors.HexColor(hexcode)),('BOX',(0,0),(-1,-1),.4,colors.HexColor('#8b8378'))]))

# 1 Summary and type families
story += [Spacer(1,12*mm),P('GINGER VELOCITY · STYLE REFERENCE','H2GV'),P('Шрифты и цвета сайта','TitleGV'),P('Краткий справочник по страницам сайта и калькулятору. Значения собраны из CSS и импортов Google Fonts в index.html, about.html, services.html, concepts.html и calculator.html.','Sub'),Spacer(1,6*mm)]
section('01 · Шрифтовые семейства','Стили общих страниц совпадают. В калькуляторе используется отдельный базовый набор системных размеров и шрифтов.')
fonts=[
 [P('Семейство','CellHeadGV'),P('Роль и страницы','CellHeadGV'),P('Начертания / статус','CellHeadGV')],
 [P('Playfair Display','CellGV'),P('Английские заголовки, цитаты, названия концепций. Общие страницы сайта.','CellGV'),P('Google Fonts, 400–700. Активный английский serif stack.','CellGV')],
 [P('Lora','CellGV'),P('Русские заголовки и serif-акценты сайта. Русские заголовки калькулятора.','CellGV'),P('Google Fonts, 400–700, normal и italic. Активна в ru.','CellGV')],
 [P('DM Sans','CellGV'),P('Основной текст EN, отдельные описания, подписи и брендовый мелкий текст.','CellGV'),P('Google Fonts, 400–700. В некоторых местах fallback Arial.','CellGV')],
 [P('IBM Plex Sans','CellGV'),P('Основной текст RU сайта и калькулятора; часть подписей и описаний.','CellGV'),P('Google Fonts, 400–700. Активна в ru.','CellGV')],
 [P('Manrope','CellGV'),P('Логотипная типографика/брендовый текст, элементы управления, кнопки и счётчики.','CellGV'),P('Google Fonts, 400–800. Отдельные UI-правила.','CellGV')],
 [P('Georgia / Times New Roman','CellGV'),P('Запасной serif на EN-сайте; раннее базовое правило калькулятора и fallback.','CellGV'),P('Системные шрифты. В браузере вид зависит от ОС.','CellGV')],
 [P('system-ui / Arial','CellGV'),P('Запасной sans на сайте; интерфейс калькулятора и fallback-стек.','CellGV'),P('Системные шрифты ОС.','CellGV')],
]
table(fonts,[43*mm,77*mm,65*mm])
story.append(Spacer(1,6*mm))
story.append(P('Примечание: HTML загружает Playfair Display через Google Fonts, но русская версия заголовков переопределена на Lora. Размеры ниже показывают CSS-размеры, а не размер файла шрифта.','SmallGV'))
story.append(PageBreak())

# 2 samples
section('02 · Примеры на двух языках','Образцы показывают визуальные роли. В PDF встроены Georgia и Arial для корректной кириллицы; веб-гарнитуры сайта при этом загружаются из Google Fonts.')
for label,serif,sans,ui in [
 ('ENGLISH · SITE', 'A hospitality concept built to last.', 'From first idea to daily operations.', 'EXPLORE THE CONCEPTS  ·  READ THE STORY'),
 ('РУССКИЙ · САЙТ', 'Гостеприимный проект, созданный надолго.', 'От первой идеи до ежедневной работы.', 'ГОТОВЫЕ КОНЦЕПЦИИ  ·  ЧИТАТЬ ИСТОРИЮ'),
]:
    story.append(P(label,'H2GV'))
    story.append(P(serif,'SampleGV'))
    story.append(P('Заголовки и акцентные цитаты · Playfair Display (EN) / Lora (RU), serif','SmallGV'))
    story.append(Spacer(1,2*mm))
    story.append(P(sans,'SampleSansGV'))
    story.append(P('Основной текст · DM Sans (EN) / IBM Plex Sans (RU), sans-serif','SmallGV'))
    story.append(Spacer(1,2*mm))
    story.append(P(ui,'SampleSansGV'))
    story.append(P('Интерфейс и отдельные элементы бренда · Manrope','SmallGV'))
    story.append(Spacer(1,6*mm))
section('03 · Размеры шрифта','Сайт ниже включает index, about, services и concepts. Основной набор CSS-размеров общий для этих страниц; responsive clamp меняется по ширине экрана.')
site_sizes=[
 [P('Размер CSS','CellHeadGV'),P('Где используется','CellHeadGV')],
 [P('8–9 px','CellGV'),P('Мелкая подпись бренда, карусельная метка на мобильном.','CellGV')],
 [P('10 px','CellGV'),P('Eyebrow/kicker, метаданные проектов, короткие подписи.','CellGV')],
 [P('11 px','CellGV'),P('Некоторые кнопки и мелкие элементы навигации, цены услуг.','CellGV')],
 [P('12 px','CellGV'),P('Описание карточек, кнопки, модалки и отдельные короткие тексты.','CellGV')],
 [P('14–15 px','CellGV'),P('Навигация/описания слайдов и обычный основной текст некоторых блоков.','CellGV')],
 [P('16–20 px','CellGV'),P('Текст секций, абзацы, hero, отдельные акцентные описания.','CellGV')],
 [P('22–24 px','CellGV'),P('Номера/названия карточек и заголовки проектов.','CellGV')],
 [P('32–38 px','CellGV'),P('Модальные заголовки и крупные результаты/заголовки блоков.','CellGV')],
 [P('clamp(18–22 px)','CellGV'),P('Трек-рекорд, текстовая антиква по адаптивному размеру.','CellGV')],
 [P('clamp(23–38 px)','CellGV'),P('Названия карточек услуг и групп.','CellGV')],
 [P('clamp(29–78 px)','CellGV'),P('Заголовки проектов, секций и контактного блока; наибольшее значение зависит от viewport.','CellGV')],
 [P('clamp(48–105 px)','CellGV'),P('Главный заголовок hero. На узком экране отдельное правило задаёт 54 px.','CellGV')],
]
table(site_sizes,[35*mm,150*mm])
story.append(PageBreak())

# Calculator sizes
section('04 · Размеры в калькуляторе','calculator.html: список включает интерфейс формы, результаты, кнопки, таблицу и навигацию к сайту. При встраивании на главную калькулятор наследует тёмную палитру сайта.')
calc_sizes=[
 [P('Размер CSS','CellHeadGV'),P('Где используется','CellHeadGV')],
 [P('12 px','CellGV'),P('Метки, мелкие кнопки, подписи. На мобильном сегментные переключатели.','CellGV')],
 [P('13 px','CellGV'),P('Подписи полей, FX-метаданные, часть кнопок.','CellGV')],
 [P('14 px','CellGV'),P('Вторичные описания, системные controls, переключатели валюты.','CellGV')],
 [P('15 px','CellGV'),P('Основной абзац и таблица; чекбоксы/легенда; пожелания на мобильном.','CellGV')],
 [P('16 px','CellGV'),P('Поля ввода, select и CTA-кнопки.','CellGV')],
 [P('17 px','CellGV'),P('Базовый текст, подписи/пожелания.','CellGV')],
 [P('23 px','CellGV'),P('Заголовок-вердикт результата.','CellGV')],
 [P('27 px','CellGV'),P('Базовый h1 до позднего адаптивного переопределения.','CellGV')],
 [P('clamp(35–64 px)','CellGV'),P('Главный заголовок калькулятора на больших экранах, с поздним стеком Georgia / Times.','CellGV')],
]
table(calc_sizes,[39*mm,146*mm])
story.append(Spacer(1,6*mm))
story.append(P('Семейства калькулятора: body/основной текст — DM Sans (EN), IBM Plex Sans (RU); h1 — Georgia (EN fallback) и Lora (RU); controls, кнопки, поля и таблицы в базовых правилах — system-ui. Все эти стеки имеют браузерные запасные варианты.','BodyGV'))
story.append(P('Подключения Google Fonts: сайт — DM Sans, IBM Plex Sans, Lora, Manrope, Playfair Display. Отдельный calculator.html — IBM Plex Sans, Lora и Manrope. При доступе к сети браузер загружает гарнитуры с Google Fonts; PDF отражает CSS-конфигурацию проекта.','SmallGV'))
story.append(PageBreak())

# colors core
section('05 · Цветовая система сайта','Основные токены и дополнительные цвета, реально указанные в стилях сайта. Форматы с альфа-каналом оставлены в CSS-записи, например #ffffff40.')
site_colors=[
 ('#191815','Основной тёмный текст / footer'),('#f3f0e9','Основной светлый фон / светлый текст на тёмном'),('#e7dfd1','Кремовая поверхность / карточки'),('#77736b','Приглушённый текст'),('#a95732','Фирменный терракотовый акцент'),('#1d1c19','Фон секции калькулятора'),('#272520','Внутренняя поверхность результата калькулятора'),('#292722','Тёмная текстовая секция'),('#d96732','Яркая контактная секция'),('#f5f1e9','Поверхность проекта'),('#25221f','Фоновый цвет hero'),('#3b2a20','Тёмно-коричневая навигация светлых страниц'),('#e7a27e','Светлый терракотовый акцент'),('#d99570','Акцент результата калькулятора'),('#d99b79','Ссылки навигации калькулятора'),('#e28a5e','Состояние фокуса поля'),('#ffe0cd','Светлая метка на контактном фоне'),('#fff0e9','Текст контактов'),('#e4e0d9','Текст hero'),('#d6d0c6','Текст footer'),('#aaa59a','Приглушённый текст на тёмной секции'),('#8d887f','Мелкая подпись на тёмной секции'),('#b9b4aa','Подписи полей'),('#bcb7ad','Описание результата'),('#c6c0b4','Текст абзаца на тёмной секции'),('#c8c2b9','Подпись checkbox'),('#c9c3b9','Метрика калькулятора'),('#d8d2c8','Надпись переключателя валюты'),('#ddd7cc','Текст switches'),('#171612','Hero/тёмный фон и тема страницы'),('#28251f','Toast'),('#211f1b','Поле ввода на тёмной теме'),('#302b25','Note на тёмной теме'),('#bbb','Светлая граница поля модалки'),('#fff','Белый цвет текста / поля')]
color_rows=[[P('Цвет','CellHeadGV'),P('HEX','CellHeadGV'),P('Назначение','CellHeadGV')]]
for hx,role in site_colors:
    color_rows.append([swatch(hx),P(hx,'CellGV'),P(role,'CellGV')])
table(color_rows,[22*mm,35*mm,128*mm])
story.append(PageBreak())

section('06 · Палитры калькулятора','Самостоятельно открытая страница имеет светлую и тёмную темы. При встраивании в сайт используются последние переопределения, совпадающие с тёмной палитрой основного раздела калькулятора.')
palettes=[
 ('Отдельная страница · светлая',['#faf7f2|Фон','#1d1a17|Основной текст','#6b625a|Вторичный текст','#ffffff|Карточка','#e6dfd5|Линии','#c4501b|Акцент','#2f7d4f|Позитивный результат','#b7791f|Предупреждение','#b3261e|Негативный результат']),
 ('Отдельная страница · тёмная',['#17140f|Фон','#f2ece4|Основной текст','#a39888|Вторичный текст','#221d17|Карточка','#3a3228|Линии','#ee7c47|Акцент','#59b87f|Позитивный результат','#e0a949|Предупреждение','#ef6b62|Негативный результат']),
 ('Встроенная тема сайта · тёмная',['#1d1c19|Фон','#f3f0e9|Основной текст','#aaa59a|Вторичный текст','#272520|Карточка','#ffffff2b|Линии с прозрачностью','#a95732|Акцент','#72a17b|Позитивный результат','#c49a62|Предупреждение','#c8786f|Негативный результат'])]
for title,items in palettes:
    story.append(P(title,'H2GV'))
    rows=[[P('Цвет','CellHeadGV'),P('Код','CellHeadGV'),P('Роль','CellHeadGV')]]
    for x in items:
        hx,role=x.split('|',1); rows.append([swatch(hx),P(hx,'CellGV'),P(role,'CellGV')])
    table(rows,[22*mm,35*mm,128*mm]); story.append(Spacer(1,5*mm))

# Supplemental overlay and transparency tokens
story.append(PageBreak())
section('07 · Прозрачность, границы и состояния','Ниже — дополнительные CSS-значения, которые задают прозрачность, тени, разделители и состояния интерфейса. Если значение короткое или RGBA, код приведён без изменения.')
extras=[
 ('#ffffff20','Белый с прозрачностью, выбранный переключатель валюты'),('#ffffff27','Граница метрик'),('#ffffff2b','Граница встроенного калькулятора / разделитель'),('#ffffff2c','Граница раскрытого контента'),('#ffffff30','Граница поля калькулятора'),('#ffffff35','Граница переключателя валюты'),('#ffffff3b','Граница сегментного переключателя'),('#ffffff40','Разделитель шапки на фото'),('#ffffff50','Вторичная кнопка'),('#ffffff70','Кнопки языка / меню'),('#17161255','Полупрозрачный фон кнопок в hero'),('#0009','Оверлей модального окна'),('#0b0b0bdd','Затемнение hero'),('#0b0b0b92','Градиент затемнения hero'),('#0b0b0b0c','Лёгкая прозрачная часть градиента hero'),('#100e0bc4','Нижний градиент hero'),('#19181524','Тень карточки раскрытия'),('rgba(25,24,21,.16)','Основные тонкие границы сайта'),('rgba(169,87,50,.1)','Состояние наведения кнопки карточки'),('rgba(255,255,255,.22)','Фон кнопки раскрытия'),('rgba(59,42,32,.2)','Разделитель шапки на светлой странице'),('rgba(59,42,32,.32)','Контур кнопок шапки на светлой странице'),('#c4bcb0','Неактивная точка слайдера')]
rows=[[P('Цвет','CellHeadGV'),P('Код','CellHeadGV'),P('Применение','CellHeadGV')]]
for hx,role in extras:
    match=re.match(r'#([0-9a-fA-F]{6})',hx)
    colorcode='#'+match.group(1) if match else '#888888'
    rows.append([swatch(colorcode),P(hx,'CellGV'),P(role,'CellGV')])
table(rows,[22*mm,43*mm,120*mm])
story.append(Spacer(1,5*mm))
story.append(P('Источник значений: CSS и подключения шрифтов в файлах страниц репозитория GingerVelocity на дату подготовки справочника. Цвета могут быть записаны в short hex, восьмизначном HEX с alpha или в rgba(). Значение alpha обозначает прозрачность; например #ffffff40 приблизительно соответствует 25% непрозрачности белого.','SmallGV'))


story.append(PageBreak())
section('08 · Полный список уникальных цветов','Сводный список уникальных цветовых значений из общих страниц и calculator.html. HEX с alpha и rgba оставлены в исходной записи.')
all_values=['#17140f','#17161255','#19181524','#1d1a17','#211f1b','#221d17','#25221f','#28251f','#2f7d4f','#302b25','#3a3228','#59b87f','#6b625a','#72a17b','#a39888','#b3261e','#b7791f','#c4501b','#c49a62','#c8786f','#e0a949','#e6dfd5','#ee7c47','#ef6b62','#f2ece4','#faf7f2','#ffffff20','#ffffff27','#ffffff2b','#ffffff2c','#ffffff30','#ffffff35','#ffffff3b','#ffffff40','#ffffff50','#ffffff70','#fff9','#0009','#0b0b0b0c','#0b0b0b92','#0b0b0bdd','#100e0bc4','#171612','#191815','#1d1c19','#272520','#292722','#d96732','#d99570','#d99b79','#d8d2c8','#c8c2b9','#bcb7ad','#b9b4aa','#c6c0b4','#c9c3b9','#d6d0c6','#ddd7cc','#ded5c5','#e28a5e','#e4e0d9','#e7a27e','#e7dfd1','#f3f0e9','#f5f1e9','#ffe0cd','#fff','#fff0e9','#bbb','#c4bcb0','rgba(25,24,21,.16)','rgba(169,87,50,.1)','rgba(255,255,255,.22)','rgba(59,42,32,.2)','rgba(59,42,32,.32)','#3b2a20','#625e56','#77736b','#8d887f','#E6DFD3','#a95732','#aaa59a']
allrows=[[P('Цвет','CellHeadGV'),P('CSS-значение','CellHeadGV'),P('Формат','CellHeadGV')]]
for value in all_values:
    m=re.match(r'#([0-9a-fA-F]{6})',value)
    fill='#'+m.group(1) if m else '#77736b'
    box=Table([['']],colWidths=[12*mm],rowHeights=[4.5*mm],style=TableStyle([('BACKGROUND',(0,0),(-1,-1),colors.HexColor(fill)),('BOX',(0,0),(-1,-1),.4,colors.HexColor('#8b8378'))]))
    kind='RGBA с alpha' if value.startswith('rgba') else ('HEX с alpha' if value.startswith('#') and len(value)>7 else 'HEX')
    allrows.append([box,P(value,'CellGV'),P(kind,'CellGV')])
table(allrows,[21*mm,52*mm,112*mm])

def footer(canvas,doc):
    canvas.saveState(); w,h=A4
    canvas.setStrokeColor(colors.HexColor('#d7cfc1')); canvas.setLineWidth(.45); canvas.line(14*mm,13*mm,w-14*mm,13*mm)
    canvas.setFont('Arial',7); canvas.setFillColor(MUTED)
    canvas.drawString(14*mm,8*mm,'GINGER VELOCITY  ·  FONT & COLOR REFERENCE')
    canvas.drawRightString(w-14*mm,8*mm,str(doc.page))
    canvas.restoreState()

doc=SimpleDocTemplate(OUT,pagesize=A4,rightMargin=14*mm,leftMargin=14*mm,topMargin=15*mm,bottomMargin=18*mm,title='Ginger Velocity fonts and colors',author='Ginger Velocity')
doc.build(story,onFirstPage=footer,onLaterPages=footer)
print(os.path.abspath(OUT))
