"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import z from "zod";
import {
  useGetAdminCategoriesQuery,
  useCreateCategoryMutation,
  useDeleteCategoryMutation,
} from "@/redux/features/admin/categories/adminCategoryApi";
import { categorySchema } from "../schemas/categorySchema";

export type CategoryFormValues = z.infer<typeof categorySchema>;

const DEFAULT_VALUES: CategoryFormValues = { name: "" };

/**
 * The API rejects a duplicate name with 409 and a category still used by
 * products with 409 too, both carrying a message worth showing verbatim —
 * "Cannot delete "Boots": 3 product(s) still use it." is far more useful than
 * a generic failure toast.
 */
const apiMessage = (error: unknown, fallback: string): string => {
  const data = (error as { data?: { message?: string | string[] } })?.data;
  const message = data?.message;
  if (Array.isArray(message)) return message[0] ?? fallback;
  return message ?? fallback;
};

export const useCategorySettings = () => {
  const { data: categories = [], isFetching, refetch } = useGetAdminCategoriesQuery();
  const [createCategory, { isLoading: isCreating }] = useCreateCategoryMutation();
  const [deleteCategory, { isLoading: isDeleting }] = useDeleteCategoryMutation();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: DEFAULT_VALUES,
  });

  const openForm = () => {
    form.reset(DEFAULT_VALUES);
    setIsFormOpen(true);
  };

  const closeForm = () => setIsFormOpen(false);

  const onSubmit = async (data: CategoryFormValues) => {
    try {
      await createCategory({ name: data.name }).unwrap();
      toast.success(`"${data.name}" added.`);
      closeForm();
    } catch (error) {
      toast.error(apiMessage(error, "Failed to create category. Please try again."));
    }
  };

  const handleConfirmDelete = async () => {
    if (!pendingDeleteId) return;
    try {
      await deleteCategory(pendingDeleteId).unwrap();
      toast.success("Category deleted successfully.");
      setPendingDeleteId(null);
    } catch (error) {
      // Kept open on failure so the reason stays next to the action that caused it.
      toast.error(apiMessage(error, "Failed to delete category. Please try again."));
    }
  };

  const pendingDeleteName =
    categories.find((c) => c._id === pendingDeleteId)?.name ?? "";

  return {
    categories,
    isFetching,
    refetch,
    form,
    isFormOpen,
    openForm,
    closeForm,
    onSubmit,
    isCreating,
    pendingDeleteId,
    pendingDeleteName,
    setPendingDeleteId,
    handleConfirmDelete,
    isDeleting,
  };
};
