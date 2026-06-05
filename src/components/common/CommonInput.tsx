import { cn } from "@/lib/utils";
import { UseFormRegisterReturn } from "react-hook-form";
import { ErrorSpan } from "./ErrorSpan";

type Props = {
  registeration?: UseFormRegisterReturn;
  error?: string;
} & React.HTMLProps<HTMLInputElement>;

export function CommonInput({ registeration, ...props }: Props) {
  return (
    <div>
      <input
        className={cn("px-3 py-2 rounded-lg border", props.className)}
        {...props}
        {...registeration}
      />
      {props.error && <ErrorSpan error={props.error} />}
    </div>
  );
}
