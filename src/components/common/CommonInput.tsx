import { cn } from "@/lib/utils";
import { UseFormRegisterReturn } from "react-hook-form";
import { ErrorSpan } from "./ErrorSpan";

type Props = {
  registeration?: UseFormRegisterReturn;
  containerClassName?: string;
  error?: string;
} & React.HTMLProps<HTMLInputElement>;

export function CommonInput({
  registeration,
  containerClassName,
  className,
  ...props
}: Props) {
  return (
    <div className={containerClassName}>
      <input
        className={cn("px-3 py-2 rounded-lg border", className)}
        {...props}
        {...registeration}
      />
      {props.error && <ErrorSpan error={props.error} />}
    </div>
  );
}
