import type { DropDownOption } from "@/components/common/form-fields/DropDown";
import { GuestType } from "@/types";

export const SAVED_GUEST_TYPE_OPTIONS: DropDownOption[] = [
  {
    label: "Adult",
    value: GuestType.ADULT,
  },
  {
    label: "Child",
    value: GuestType.CHILD,
  },
];
