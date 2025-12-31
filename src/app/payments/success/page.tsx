import { SuccessPayment } from "@/src/components/payment-response/success-payment";

export const metadata = {
  title: "Payment Successful",
  description: "Your payment has been processed successfully",
};

export default function SuccessPaymentPage() {
  return <SuccessPayment />;
}
