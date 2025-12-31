import { FailedPayment } from "@/src/components/payment-response/failed-payment";

export const metadata = {
  title: "Payment Failed",
  description: "Your payment could not be processed",
};

export default function FailedPaymentPage() {
  return <FailedPayment />;
}
