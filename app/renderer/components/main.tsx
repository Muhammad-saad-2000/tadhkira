import { Toaster } from "@/components/ui/sonner";
import Break from "./break";
import Settings from "./settings";

export default function Main() {
  const params = new URLSearchParams(location.search);
  const page = params.get("page");

  // The card window is transparent, so it gets nothing but the card.
  if (page === "break") {
    document.body.style.backgroundColor = "transparent";
    return <Break />;
  }

  return (
    <>
      <Settings />
      <Toaster dir="rtl" />
    </>
  );
}
