"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import z from "zod";
import {
  useGetAdminBannersQuery,
  useCreateBannerMutation,
  useUpdateBannerMutation,
  useDeleteBannerMutation,
} from "@/redux/features/admin/banners/adminBannerApi";
import { bannerSchema } from "../schemas/bannerSchema";

export type BannerFormValues = z.infer<typeof bannerSchema>;

const DEFAULT_VALUES: BannerFormValues = {
  message: "",
  author: "",
  order: "0",
  isActive: true,
};

export const useNotificationBanners = () => {
  const { data: banners = [], isFetching, refetch } = useGetAdminBannersQuery();
  const [createBanner, { isLoading: isCreating }] = useCreateBannerMutation();
  const [updateBanner] = useUpdateBannerMutation();
  const [deleteBanner, { isLoading: isDeleting }] = useDeleteBannerMutation();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const form = useForm<BannerFormValues>({
    resolver: zodResolver(bannerSchema),
    defaultValues: DEFAULT_VALUES,
  });

  const openForm = () => {
    form.reset(DEFAULT_VALUES);
    setIsFormOpen(true);
  };

  const closeForm = () => setIsFormOpen(false);

  const onSubmit = async (data: BannerFormValues) => {
    try {
      await createBanner({
        message: data.message,
        author: data.author || undefined,
        order: data.order ? Number(data.order) : 0,
        isActive: data.isActive,
      }).unwrap();
      toast.success("Banner created successfully.");
      closeForm();
    } catch {
      toast.error("Failed to create banner. Please try again.");
    }
  };

  const toggleActive = async (id: string, isActive: boolean) => {
    try {
      await updateBanner({ id, body: { isActive: !isActive } }).unwrap();
    } catch {
      toast.error("Failed to update banner status.");
    }
  };

  const handleConfirmDelete = async () => {
    if (!pendingDeleteId) return;
    try {
      await deleteBanner(pendingDeleteId).unwrap();
      toast.success("Banner deleted successfully.");
    } catch {
      toast.error("Failed to delete banner. Please try again.");
    } finally {
      setPendingDeleteId(null);
    }
  };

  return {
    banners,
    isFetching,
    refetch,
    form,
    isFormOpen,
    openForm,
    closeForm,
    onSubmit,
    isCreating,
    toggleActive,
    pendingDeleteId,
    setPendingDeleteId,
    handleConfirmDelete,
    isDeleting,
  };
};
