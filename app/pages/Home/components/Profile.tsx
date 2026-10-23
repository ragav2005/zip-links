import EditNameDialog from "~/components/EditNameDialog";
import LogoutAlertDialog from "~/components/LogoutAlertDialog";
import UpdateAvatarDialog from "~/components/UpdateAvatarDialog";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { useAuth } from "~/stores/useAuth";

const Profile = () => {
  const { user } = useAuth();

  if (!user) return null;

  const initials =
    user.name
      .split(" ")
      .filter(Boolean)
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "U";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Account menu"
        className="cursor-pointer rounded-full"
      >
        <Avatar className="size-10">
          <AvatarImage src={user.avatar} alt="" className="object-cover" />
          <AvatarFallback className="bg-accent font-semibold">
            {initials}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-64" align="end" sideOffset={8}>
        <DropdownMenuLabel className="font-normal">
          <span className="block truncate font-semibold">{user.name}</span>
          <span className="block truncate text-muted-foreground">
            {user.email}
          </span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <EditNameDialog />
          <UpdateAvatarDialog />
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <LogoutAlertDialog />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default Profile;
