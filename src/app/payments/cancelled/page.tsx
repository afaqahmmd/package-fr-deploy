import { CancelledPayment } from "@/src/components/payment-response/cancelled-payment";

export const metadata = {
  title: "Payment Cancelled",
  description: "You have cancelled your payment transaction",
};

export default function CancelledPaymentPage() {
  return <CancelledPayment />;
}
