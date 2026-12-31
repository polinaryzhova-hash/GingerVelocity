/**
 * Append one object per item. Never change an id after publication.
 * @typedef {{topic:string, title:string, status:string, summary:string, impact:string, sourceLabels?:string[]}} LegalCopy
 * @type {Array<{
 *   id:string, // unique lowercase slug [a-z0-9-]+, linked as #legal-<id>
 *   country:'VN'|'TH',
 *   published:string, // YYYY-MM-DD
 *   effective:string|null, // YYYY-MM-DD or null if unspecified
 *   source?:string, // single official document URL
 *   sources?:string[], // official document first, then clarifications
 *   en:LegalCopy, ru:LegalCopy
 * }>}
 */
const legalWatch = [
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
