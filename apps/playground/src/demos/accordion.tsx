import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@konvotech/sutlac/components/accordion";

const faqs = [
  {
    value: "install",
    question: "How do I install sutlac?",
    answer: "Add the ui-v tag of the repository as a git dependency, then import styles.css.",
  },
  {
    value: "peers",
    question: "Which peers are optional?",
    answer:
      "Only the components that need them: calendar, carousel, chart, code-block and a few more.",
  },
  {
    value: "theme",
    question: "Can I change the colours?",
    answer: "Yes. Every token is a CSS variable you can override after the import.",
  },
];

export function AccordionDemo() {
  return (
    <Accordion defaultValue={["install"]} className="max-w-md">
      {faqs.map((faq) => (
        <AccordionItem key={faq.value} value={faq.value}>
          <AccordionTrigger>{faq.question}</AccordionTrigger>
          <AccordionContent>{faq.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
