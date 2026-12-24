import type { Tender } from "./types";

export const demoTenders: Tender[] = [
  { id: "DEMO-001", title: "Поставка компьютерной техники", customer: "Отдел образования города Актобе", region: "Актобе", category: "goods", amount: 2500000, deadline: "2027-01-18", status: "new", method: "Открытый конкурс", description: "Демонстрационная карточка. Требуется поставка компьютерной техники согласно технической спецификации." },
  { id: "DEMO-002", title: "Услуги по техническому обслуживанию зданий", customer: "Коммунальное учреждение", region: "Актюбинская область", category: "services", amount: 1850000, deadline: "2027-01-12", status: "closing", method: "Запрос ценовых предложений", description: "Демонстрационная карточка для проверки пользовательского интерфейса." },
  { id: "DEMO-003", title: "Текущий ремонт помещений", customer: "Государственное учреждение", region: "Актобе", category: "works", amount: 7800000, deadline: "2027-01-25", status: "active", method: "Открытый конкурс", description: "Демонстрационная закупка работ. Состав, объёмы и условия уточняются по документации." },
  { id: "DEMO-004", title: "Поставка хозяйственных товаров", customer: "Школа № 00 (демо)", region: "Кандыагаш", category: "goods", amount: 850000, deadline: "2027-01-09", status: "closing", method: "Запрос ценовых предложений", description: "Демонстрационные данные. Не является реальным объявлением." }
];
