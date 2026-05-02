"use client"
import { z } from "zod";
import { useState, useEffect } from "react";
import { type UserWithoutPassword } from "@/db/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { updateUser } from "@/server/users";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useId } from "react";

const formSchema = z.object({
  username: z.string().min(2).max(50),
  email: z.string().email(),
});

type FormData = z.infer<typeof formSchema>;

interface EditUserFormProps {
  user: UserWithoutPassword;
  onSuccess?: () => void;
}

export default function EditUserForm({ user, onSuccess }: EditUserFormProps) {
  const router = useRouter();
  const formId = useId();
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ username?: string; email?: string }>({});
  const [formData, setFormData] = useState<FormData>({
    username: user.username,
    email: user.email,
  });

  useEffect(() => {
    setFormData({
      username: user.username,
      email: user.email,
    });
  }, [user]);

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    try {
      const validatedData = formSchema.parse(formData);
      const result = await updateUser(user.id, validatedData);

      if (result.error) {
        throw new Error(result.error);
      }

      toast.success("User updated successfully");
      onSuccess?.();
      router.refresh();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: { [key: string]: string } = {};
        error.issues.forEach((issue) => {
          const field = issue.path[0] as string;
          fieldErrors[field] = issue.message;
        });
        setErrors(fieldErrors as any);
      } else {
        toast.error("Failed to update user");
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" id={formId}>
      <div className="space-y-2">
        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          Username
        </label>
        <Input
          placeholder="Bruce Wayne"
          value={formData.username}
          onChange={(e) => handleChange("username", e.target.value)}
        />
        {errors.username && (
          <p className="text-sm font-medium text-destructive">{errors.username}</p>
        )}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          Email
        </label>
        <Input
          placeholder="bruce@wayne.com"
          value={formData.email}
          onChange={(e) => handleChange("email", e.target.value)}
        />
        {errors.email && (
          <p className="text-sm font-medium text-destructive">{errors.email}</p>
        )}
      </div>

      <Button disabled={isLoading} type="submit">
        {isLoading ? (
          <Loader2 className="size-4 animate-spin mr-2" />
        ) : (
          "Update User"
        )}
      </Button>
    </form>
  );
}
