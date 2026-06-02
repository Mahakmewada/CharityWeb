export type BookingAppointmentData = {
  appointmentId: string;
  appointmentDate: string;
  appointmentTime: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
  consent: boolean;
  planType: "MONTHLY" | "YEARLY";
  couponCode: string;
  appliedCoupon: null | {
    code: string;
    type: "FIXED" | "PERCENTAGE";
    value: number;
    discountAmount: number;
  };
  paymentIntentId: string;
  paymentStatus: string;
  paymentMethod: "ONLINE" | "IN_PERSON" | "";
  finalAmount: number;
};
