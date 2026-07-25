import { Button } from "@/components/ui/Button/Button";

export function Primary() {
  return <Button variant="primary">Add to Bag</Button>;
}

export function Secondary() {
  return <Button variant="secondary">View Details</Button>;
}

export function Ghost() {
  return <Button variant="ghost">Cancel</Button>;
}

export function Danger() {
  return <Button variant="danger">Remove Item</Button>;
}

export function Disabled() {
  return (
    <Button variant="primary" disabled>
      Sold Out
    </Button>
  );
}
