export type Category = "goods" | "services" | "works";
export type TenderStatus = "new" | "active" | "closing";

export type Tender = {
  id: string;
  title: string;
  customer: string;
  region: string;
  category: Category;
  amount: number;
  deadline: string;
  status: TenderStatus;
  method: string;
  description: string;
};
