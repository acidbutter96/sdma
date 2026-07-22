import type { CheckoutDraft } from "@/types/checkout";

export function hasRequiredCheckoutFields(draft: CheckoutDraft) {
  return Boolean(
    draft.customer.name.trim() &&
      draft.customer.email.trim() &&
      draft.address?.zipCode.trim() &&
      draft.address?.street.trim() &&
      draft.address?.number.trim() &&
      draft.address?.neighborhood.trim() &&
      draft.address?.city.trim() &&
      draft.address?.state.trim(),
  );
}
