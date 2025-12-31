import { DeclinedPayment } from "@/src/components/payment-response/declined-payment";

export const metadata = {
  title: "Payment Declined",
  description: "Your payment has been declined",
};

export default function DeclinedPaymentPage() {
  return <DeclinedPayment />;
}
