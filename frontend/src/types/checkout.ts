export type CheckoutCustomer = {
  name: string;
  email: string;
  phone?: string;
  instagram?: string;
};

export type CheckoutAddress = {
  zipCode: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
};

export type CheckoutDraft = {
  customer: CheckoutCustomer;
  address?: CheckoutAddress;
  notes?: string;
};
