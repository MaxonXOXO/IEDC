import { Section } from "@/components/section";
import { record } from "@/data/site";
import { RecordSheet } from "@/components/record-sheet";

export function Record() {
  return (
    <Section
      id="record"
      number="07"
      name="Record"
      title={
        <>
          The record:
          <br />
          sessions, reviews and the work in between.
        </>
      }
      intro={
        <p>Proceeding calendar and real campus session photographs.</p>
      }
      className="record"
    >
      <RecordSheet photos={record} initialDate={new Date().toISOString()} />
    </Section>
  );
}
