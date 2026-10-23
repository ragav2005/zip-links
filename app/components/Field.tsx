import type { ReactNode } from "react";
import { Label } from "~/components/ui/label";
import { cn } from "~/lib/utils";

interface Props {
  id: string;
  label: string;
  optional?: boolean;
  hint?: ReactNode;
  error?: string | null;
  className?: string;
  children: ReactNode;
}

export const describeField = (
  id: string,
  error?: string | null,
  hasHint = false
) => ({
  id,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error
    ? `${id}-error`
    : hasHint
      ? `${id}-hint`
      : undefined,
});

const Field = ({
  id,
  label,
  optional,
  hint,
  error,
  className,
  children,
}: Props) => (
  <div className={cn("space-y-2", className)}>
    <Label htmlFor={id}>
      {label}
      {optional && (
        <span className="font-normal text-muted-foreground">(optional)</span>
      )}
    </Label>
    {children}
    {error ? (
      <p id={`${id}-error`} role="alert" className="text-sm text-danger">
        Error: {error}
      </p>
    ) : (
      hint && (
        <p id={`${id}-hint`} className="text-sm text-muted-foreground">
          {hint}
        </p>
      )
    )}
  </div>
);

export default Field;
