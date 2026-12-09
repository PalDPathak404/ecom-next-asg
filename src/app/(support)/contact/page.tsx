import { ContactForm } from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-stone-900">Contact Us</h1>
      <p className="mt-2 text-stone-600">
        Have a question about an order or product? Send us a message below.
      </p>
      <ContactForm />
    </div>
  );
}
