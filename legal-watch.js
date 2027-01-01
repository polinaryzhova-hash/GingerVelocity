/**
 * Append one object per item. Never change an id after publication.
 * @typedef {{topic:string, title:string, status:string, summary:string, impact:string, sourceLabels?:string[]}} LegalCopy
 * @type {Array<{
 *   id:string, // unique lowercase slug [a-z0-9-]+, linked as #legal-<id>
 *   country:'VN'|'TH',
 *   published:string, // YYYY-MM-DD
 *   effective:string|null, // YYYY-MM-DD or null if unspecified
 *   planned?:boolean, // provisional start date
 *   source?:string, // single official document URL
 *   sources?:string[], // official document first, then clarifications
 *   en:LegalCopy, ru:LegalCopy
 * }>}
 */
const legalWatch = [
  {
    "id": "vn-minimum-wages-2027",
    "country": "VN",
    "published": "2027-01-01",
    "effective": "2027-01-01",
    "sources": [
      "https://chinhphu.vn/?classid=1&docid=220166&pageid=27160&typegroupid=4",
      "https://xaydungchinhsach.chinhphu.vn/tu-01-01-2027-luong-toi-thieu-vung-tang-muc-dong-bhxh-bhyt-bhtn-thay-doi-the-nao-11926122517354808.htm"
    ],
    "ru": {
      "topic": "Трудовое законодательство",
      "title": "Во Вьетнаме повышается минимальная зарплата",
      "status": "Вступило в силу",
      "summary": "С 1 января 2027 года действует Постановление № 399/2026/NĐ-CP от 2 ноября 2026 года. Месячный минимум: I зона – 5,70 млн донгов, II – 5,08 млн, III – 4,45 млн, IV – 4,04 млн.",
      "impact": "Ресторанам и отелям необходимо пересмотреть ФОТ, трудовые договоры, почасовые ставки и базу для обязательных страховых взносов. Ставка зависит от места расположения заведения.",
      "sourceLabels": [
        "Постановление № 399/2026/NĐ-CP",
        "Разъяснение о страховых взносах"
      ]
    },
    "en": {
      "topic": "Employment",
      "title": "Vietnam raises regional minimum wages",
      "status": "In force",
      "summary": "Decree No. 399/2026/NĐ-CP, issued on 2 November 2026, took effect on 1 January 2027. Monthly minimum wages are now VND 5.70 million (Region I), 5.08 million (II), 4.45 million (III) and 4.04 million (IV).",
      "impact": "Restaurants and hotels should review payroll, employment contracts, hourly rates and the applicable salary bases for compulsory insurance. The relevant region depends on the location of the establishment.",
      "sourceLabels": [
        "Official decree No. 399/2026/NĐ-CP",
        "Official guidance on insurance contributions"
      ]
    }
  },
  {
    "id": "th-nightlife-excise-2027",
    "country": "TH",
    "published": "2026-12-29",
    "effective": "2027-01-01",
    "planned": true,
    "sources": [
      "https://www.thaigov.go.th/uploads/document/212/2026/12/pdf/20261229170003_5075.pdf#page=5"
    ],
    "ru": {
      "topic": "Налогообложение",
      "title": "Таиланд планирует сохранить льготный акциз 5% для ночных заведений на 2027 год",
      "status": "Анонсировано",
      "summary": "Минфин представил кабмину продление льготной ставки акциза с обычных 10% до 5% для зарегистрированных развлекательных заведений категории 17.01, включая соответствующие требованиям ночные клубы, пабы, бары и коктейльные лаунжи. Планируемый период – с 1 января по 31 декабря 2027 года. Публикацию окончательного нормативного акта пока не удалось подтвердить.",
      "impact": "Владельцы ночных заведений могут сохранить существенную налоговую льготу. Она не распространяется автоматически на все рестораны. Перед изменением расчётов следует проверить категорию заведения и окончательный нормативный акт.",
      "sourceLabels": [
        "Итоги заседания кабинета министров Таиланда, 29 декабря 2026 года, с. 5"
      ]
    },
    "en": {
      "topic": "Taxation",
      "title": "Thailand plans to retain the 5% excise tax rate for nightlife venues in 2027",
      "status": "Announced",
      "summary": "The Cabinet’s 29 December meeting summary confirms that the Ministry of Finance plans to extend the reduced excise rate from the standard 10% to 5% for registered entertainment venues under category 17.01, including qualifying nightclubs, pubs, bars and cocktail lounges, through 31 December 2027. The planned start date is 1 January 2027. Publication of the implementing regulation has not yet been verified.",
      "impact": "Affected nightlife operators may retain a significant tax benefit. Ordinary restaurants are not automatically eligible. Confirm the applicable classification and final implementing regulation before adjusting tax calculations.",
      "sourceLabels": [
        "Thai Cabinet meeting summary, 29 December 2026, p. 5"
      ]
    }
  },
  {
    "id": "vn-vat-2027",
    "country": "VN",
    "published": "2026-12-31",
    "effective": "2027-01-01",
    "sources": [
      "https://chinhphu.vn/default.aspx?classid=1&docid=214209&orggroupid=1&pageid=27160",
      "https://xaydungchinhsach.chinhphu.vn/tu-1-1-2027-ket-thuc-chinh-sach-giam-2-thue-gia-tri-gia-tang-119261228121252129.htm"
    ],
    "ru": {
      "topic": "Налогообложение",
      "title": "С 1 января 2027 года НДС возвращается с 8% до 10%.",
      "status": "Принято",
      "summary": "Заканчивается временная налоговая льгота.",
      "impact": "Ресторанам, кафе и отелям нужно обновить ставки в кассах и электронных счетах, пересмотреть цены и финансовые планы. При неизменных конечных ценах выручка без НДС снизится. Изменение касается только товаров и услуг, ранее облагавшихся по ставке 8%."
    },
    "en": {
      "topic": "Taxation",
      "title": "VAT returns from 8% to 10% on 1 January 2027.",
      "status": "Adopted",
      "summary": "The temporary VAT reduction expires.",
      "impact": "Restaurants, cafés and hotels should update their POS and e-invoicing settings, review prices and financial forecasts. Keeping VAT-inclusive prices unchanged will reduce net sales revenue. The change only applies to goods and services previously eligible for 8% VAT."
    }
  },
  {
    "id": "vn-foreign-employment-393-2026",
    "country": "VN",
    "published": "2026-12-27",
    "effective": "2026-12-05",
    "sources": [
      "https://congbao.chinhphu.vn/van-ban/nghi-dinh-so-393-2026-nd-cp-470855.htm",
      "https://chinhsachonline.chinhphu.vn/thoi-han-cap-giay-phep-lao-dong-cho-nguoi-nuoc-ngoai-95310.htm"
    ],
    "ru": {
      "topic": "Трудоустройство",
      "title": "Новые правила трудоустройства иностранных сотрудников.",
      "status": "Действует",
      "summary": "С 5 декабря действует постановление № 393/2026/NĐ-CP.",
      "impact": "При найме иностранного шеф-повара, управляющего или другого специалиста подавайте заявку на разрешение не ранее чем за 60 дней и не позднее чем за 10 рабочих дней до выхода на работу. Рассмотрение полного пакета занимает до 10 рабочих дней. Ранее выданные действующие разрешения сохраняют силу до окончания срока. Проверьте документы команды и соответствие должностей разрешениям."
    },
    "en": {
      "topic": "Employment",
      "title": "Updated rules for employing foreign staff.",
      "status": "In force",
      "summary": "Decree No. 393/2026/NĐ-CP has been effective since 5 December.",
      "impact": "When hiring a foreign chef, manager or other specialist, submit the work permit application no more than 60 days and at least 10 working days before their start date. Processing a complete application takes up to 10 working days. Existing valid permits remain effective until expiry. Review staff documentation and ensure actual roles match their permits."
    }
  },
  {
    "id": "th-employee-welfare-fund-2027",
    "country": "TH",
    "published": "2026-12-31",
    "effective": "2027-01-01",
    "sources": [
      "https://ratchakitcha.soc.go.th/documents/135427.pdf",
      "https://www.thaigov.go.th/th/news/170175",
      "https://www.dfdl.com/insights/legal-and-tax-updates/thailand-employee-welfare-fund-2027-update/"
    ],
    "ru": {
      "topic": "Трудовое законодательство",
      "title": "Новые обязательные взносы в Employee Welfare Fund",
      "status": "Принято",
      "summary": "Для предприятий с 10 и более сотрудниками, подпадающих под действие закона, вводятся взносы в фонд социальной поддержки работников. Работодатель и сотрудник перечисляют по 0,25% от зарплаты.",
      "impact": "Владельцам ресторанов, баров и отелей необходимо учесть дополнительные отчисления в ФОТ, обновить расчёт зарплат и проверить, распространяется ли на предприятие освобождение от взносов, например при наличии соответствующего provident fund.",
      "sourceLabels": [
        "Королевский указ B.E. 2569",
        "Правительство Таиланда",
        "Обзор DFDL"
      ]
    },
    "en": {
      "topic": "Employment",
      "title": "Mandatory Employee Welfare Fund contributions begin",
      "status": "Adopted",
      "summary": "Covered businesses with 10 or more employees must contribute to the Employee Welfare Fund. Employers and employees each contribute 0.25% of wages.",
      "impact": "Restaurant, bar and hotel operators should update payroll calculations, budget for the additional employer contribution and verify whether any exemptions apply, such as a qualifying provident fund.",
      "sourceLabels": [
        "Royal Decree B.E. 2569",
        "Thai Government announcement",
        "DFDL legal update"
      ]
    }
  },
  {
    "id": "th-tourist-entry-fee-450",
    "country": "TH",
    "published": "2026-12-26",
    "effective": null,
    "sources": [
      "https://www.thaigov.go.th/uploads/document/212/2026/12/pdf/20261215164125_3053.pdf#page=8",
      "https://www.thaigov.go.th/th/news/172632",
      "https://thailand.prd.go.th/en/content/category/detail/id/2078/iid/572606"
    ],
    "ru": {
      "topic": "Туризм",
      "title": "Таиланд готовится ввести туристический сбор в размере 450 батов",
      "status": "Проект, ещё не вступил в силу",
      "summary": "15 декабря правительство одобрило проект единого сбора с иностранных туристов. В первую очередь он будет применяться к прибывающим самолётом, через 180 дней после официальной публикации документа. Условия для наземных и морских прибытий пересматриваются. Проект предусматривает страховое покрытие и повторный въезд в течение 30 дней без дополнительной оплаты.",
      "impact": "Отелям и заведениям, ориентированным на туристов, стоит отслеживать дату введения сбора и учитывать его в оценке расходов гостей. Пока взимать этот сбор с клиентов не требуется.",
      "sourceLabels": [
        "Итоги заседания кабинета министров, 15 декабря, п. 6",
        "Правительство Таиланда, 26 декабря",
        "Департамент по связям с общественностью, 28 декабря"
      ]
    },
    "en": {
      "topic": "Tourism",
      "title": "Thailand prepares to introduce a THB 450 tourist entry fee",
      "status": "Draft, not yet in force",
      "summary": "On 15 December, the Cabinet approved a draft introducing a uniform fee for foreign tourists. Air arrivals would be charged first, 180 days after publication in the Royal Gazette. Land and sea arrangements remain under review. The proposal includes insurance coverage and repeat entry within 30 days without an additional fee.",
      "impact": "Hotels and tourist-oriented venues should monitor the implementation date and consider the fee when assessing guest travel costs. The fee is not currently payable under the draft.",
      "sourceLabels": [
        "Cabinet meeting summary, 15 December, section 6",
        "Thai Government, 26 December",
        "Government Public Relations Department, 28 December"
      ]
    }
  }
];
