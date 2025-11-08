const periods = ["Transmission", "Settlement", "Retry", "Cancelled"];
const statuses = ["Waiting", "Completed", "Failed", "Retrying", "Cancelled"];
const operations = ["Buy", "Sell"];
const symbols = ["NA", "TD", "BMO", "SHOP", "RY", "ENB", "CNQ", "SU", "MG", "BCE", "CM", "BNS"] as const;
const descriptions = {
  NA: "NATIONAL BANK OF CDA",
  TD: "TORONTO DOMINION BANK",
  BMO: "BANK OF MONTREAL",
  SHOP: "SHOPIFY INC",
  RY: "ROYAL BANK OF CANADA",
  ENB: "ENBRIDGE INC",
  CNQ: "CANADIAN NATURAL RESOURCES",
  SU: "SUNCOR ENERGY INC",
  MG: "MAGNA INTERNATIONAL INC",
  BCE: "BELL CANADA ENTERPRISES",
  CM: "CANADIAN IMPERIAL BANK",
  BNS: "BANK OF NOVA SCOTIA",
};

function randomDate(start: Date, end: Date) {
  const d = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return d.toISOString();
}

export const MOCK_ORDERS = Array.from({ length: 1000 }).map((_, i) => {
  const symbol = symbols[Math.floor(Math.random() * symbols.length)] as keyof typeof descriptions;
  const operation = operations[Math.floor(Math.random() * operations.length)];
  const period = periods[Math.floor(Math.random() * periods.length)];
  const status = statuses[Math.floor(Math.random() * statuses.length)];
  const qty = Math.floor(Math.random() * 300) + 1;
  const price = (Math.random() * 200 + 10).toFixed(2);

  return {
    id: `${i + 1}`,
    account: `1000${(Math.random() * 9999).toFixed(0).padStart(4, "0")}`,
    period,
    operation,
    symbol,
    description: descriptions[symbol],
    qty,
    price: parseFloat(price),
    status,
    date: randomDate(new Date("2023-01-01"), new Date("2023-12-31")),
  };
});