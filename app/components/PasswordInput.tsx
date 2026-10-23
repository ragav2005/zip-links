import { Eye, EyeOff } from "lucide-react";
import { useState, type ComponentProps } from "react";
import { Input } from "~/components/ui/input";

const PasswordInput = (props: Omit<ComponentProps<typeof Input>, "type">) => {
  const [isVisible, setIsVisible] = useState(false);
  const Icon = isVisible ? EyeOff : Eye;

  return (
    <div className="relative">
      <Input
        {...props}
        type={isVisible ? "text" : "password"}
        className="pr-12"
      />
      <button
        type="button"
        aria-label={isVisible ? "Hide password" : "Show password"}
        className="absolute inset-y-0 right-0 flex w-11 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
        onClick={() => setIsVisible(!isVisible)}
      >
        <Icon className="size-5" />
      </button>
    </div>
  );
};

export default PasswordInput;
