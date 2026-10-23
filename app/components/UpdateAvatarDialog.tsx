import React, { useState } from "react";
import { CircleUserRound } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";
import { DropdownMenuItem } from "~/components/ui/dropdown-menu";
import { toastError } from "~/lib/api";
import { authRequest, useAuth } from "~/stores/useAuth";
import { toast } from "sonner";
import {
  imageToBase64,
  isValidImageFile,
  isValidFileSize,
} from "~/lib/imageUtils";

const UpdateAvatarDialog = () => {
  const { user, updateUser } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!isValidImageFile(file)) {
      toast.error("Please select a valid image file (JPEG, PNG)");
      return;
    }

    if (!isValidFileSize(file)) {
      toast.error("File size must be less than 5MB");
      return;
    }

    setSelectedFile(file);

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  const handleUpdateAvatar = async () => {
    if (!selectedFile) {
      toast.error("Please select an image file");
      return;
    }

    setIsLoading(true);
    try {
      const base64Image = await imageToBase64(selectedFile);

      const updatedUser = await authRequest<{ avatar: string }>("/api/user/update-user", {
        method: "POST",
        body: { avatar: base64Image },
      });

      updateUser({ avatar: updatedUser.avatar });
      toast.success("Avatar updated successfully!");
      setIsOpen(false);
      setSelectedFile(null);
      setPreviewUrl(null);
    } catch (error) {
      toastError(error, "Failed to update avatar");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setIsOpen(false);
    setSelectedFile(null);
    setPreviewUrl(null);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <DropdownMenuItem
          className="flex gap-3 cursor-pointer"
          onSelect={(e) => e.preventDefault()}
        >
          <CircleUserRound /> Change photo
        </DropdownMenuItem>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Change photo</DialogTitle>
          <DialogDescription>
            JPEG or PNG, up to 5 MB.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="avatar">Photo</Label>
            <Input
              id="avatar"
              type="file"
              accept="image/png,image/jpeg"
              onChange={handleFileSelect}
              disabled={isLoading}
            />
          </div>
          {previewUrl && (
            <img
              src={previewUrl}
              alt="Preview of your new photo"
              className="size-24 rounded-full object-cover"
            />
          )}
        </div>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={handleCancel}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleUpdateAvatar}
            disabled={isLoading || !selectedFile}
          >
            {isLoading ? "Uploading..." : "Upload"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateAvatarDialog;
