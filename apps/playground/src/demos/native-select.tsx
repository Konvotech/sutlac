import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@konvotech/sutlac/components/native-select";
import { Row } from "./row.js";

export function NativeSelectDemo() {
  return (
    <Row>
      <NativeSelect aria-label="Status" defaultValue="">
        <NativeSelectOption value="" disabled>
          Select status
        </NativeSelectOption>
        <NativeSelectOption value="todo">Todo</NativeSelectOption>
        <NativeSelectOption value="in-progress">In progress</NativeSelectOption>
        <NativeSelectOption value="done">Done</NativeSelectOption>
      </NativeSelect>
      <NativeSelect aria-label="Department" size="sm" defaultValue="design">
        <NativeSelectOptGroup label="Product">
          <NativeSelectOption value="design">Design</NativeSelectOption>
          <NativeSelectOption value="engineering">Engineering</NativeSelectOption>
        </NativeSelectOptGroup>
        <NativeSelectOptGroup label="Operations">
          <NativeSelectOption value="sales">Sales</NativeSelectOption>
          <NativeSelectOption value="support">Support</NativeSelectOption>
        </NativeSelectOptGroup>
      </NativeSelect>
      <NativeSelect aria-label="Disabled" disabled>
        <NativeSelectOption>Disabled</NativeSelectOption>
      </NativeSelect>
    </Row>
  );
}
