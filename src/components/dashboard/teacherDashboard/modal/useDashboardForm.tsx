import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

// 1. Define your full schema
const formSchema = z.object({
  title: z.string().min(2, { message: "Business name must be at least 2 characters." }),
  topic: z.string().min(1, { message: "Category is required." }),
  selectClass: z.string().min(5, { message: "Description must be at least 5 characters." }),
  resource: z.string().min(5, { message: "Phone is required." }),
  email: z.string().email({ message: "Invalid email address." }),
  address: z.string().min(3, { message: "Address is required." }),
});

// 2. Infer TypeScript type from schema
type ProfileFormType = z.infer<typeof formSchema>;

// 3. Custom Hook
const useDashboardForm = () => {
  const form = useForm<ProfileFormType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      topic: "",
      selectClass: "",
      resource: "",
      email: "",
      address: "",
    },
  });

  const onSubmit = (values: ProfileFormType) => {
    console.log("Form Data:", values);
  };

  return { form, onSubmit };
};

export default useDashboardForm;