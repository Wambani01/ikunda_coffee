// Payment options shown at checkout. No online payment is connected yet.
// To add M-Pesa, Airtel Money or another provider, connect its API in a server route first,
// then add it here with `enabled: true`.
export const paymentMethods = [
  { id: "confirm", label: "Arrange payment on WhatsApp", note: "We confirm your total and how to pay before anything is charged.", enabled: true },
  { id: "mpesa", label: "M-Pesa", note: "Online payment not yet available", enabled: false },
  { id: "airtel", label: "Airtel Money", note: "Online payment not yet available", enabled: false },
];
