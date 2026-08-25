"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Plus, Trash2 } from "lucide-react";
import DataTable from "@/components/shared/DataTable";
import SubmitButton from "@/components/shared/SubmitButton";
import CustomModal from "@/components/shared/CustomModal";
import CustomFormField, { FormFieldType } from "@/components/shared/CustomFormField";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { ApiBanner } from "@/redux/features/admin/banners/adminBannerApi";
import { useNotificationBanners } from "../_hooks/useNotificationBanners";

export function NotificationsTab() {
  const {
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
  } = useNotificationBanners();

  const columns: ColumnDef<ApiBanner, any>[] = [
    {
      accessorKey: "message",
      header: "Message",
      cell: ({ row }) => (
        <div className="max-w-md">
          <p className="text-xs font-semibold text-gray-800">{row.original.message}</p>
          {row.original.author && (
            <p className="text-[10px] text-gray-400 font-medium mt-0.5">— {row.original.author}</p>
          )}
        </div>
      ),
    },
    {
      accessorKey: "order",
      header: "Order",
      cell: ({ getValue }) => <span className="text-xs text-gray-500">{getValue<number>()}</span>,
    },
    {
      accessorKey: "isActive",
      header: "Status",
      cell: ({ row }) => (
        <SubmitButton
          type="button"
          clickFn={() => toggleActive(row.original._id, row.original.isActive)}
          className={`h-auto px-2.5 py-1 text-[11px] font-semibold rounded-full shadow-none border-0 ${
            row.original.isActive
              ? "bg-green-100 text-green-700 hover:bg-green-200"
              : "bg-gray-100 text-gray-500 hover:bg-gray-200"
          }`}
        >
          {row.original.isActive ? "Active" : "Inactive"}
        </SubmitButton>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <SubmitButton
          type="button"
          clickFn={() => setPendingDeleteId(row.original._id)}
          className="text-gray-400 hover:text-red-500 transition-colors p-1.5 hover:bg-red-50 rounded cursor-pointer bg-transparent border-0 shadow-none h-auto"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </SubmitButton>
      ),
    },
  ];

  return (
    <>
      <DataTable<ApiBanner>
        title="Notification Banners"
        onRefresh={refetch}
        isRefreshing={isFetching}
        columns={columns}
        data={banners}
        searchPlaceholder="Search banners..."
        emptyMessage={isFetching ? "Loading banners…" : "No banners yet."}
        headerAction={
          <SubmitButton
            type="button"
            clickFn={openForm}
            className="h-8 px-3 flex items-center gap-1.5 text-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Banner
          </SubmitButton>
        }
      />

      <CustomModal
        isOpen={isFormOpen}
        onClose={closeForm}
        title="Add Notification Banner"
        description="This message scrolls across the banner shown above the storefront navbar."
        className="bg-white"
      >
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <CustomFormField
            fieldType={FormFieldType.TEXTAREA}
            control={form.control}
            name="message"
            label="Message"
            placeholder="e.g. Free shipping on all orders over $50,000"
          />
          <CustomFormField
            fieldType={FormFieldType.INPUT}
            control={form.control}
            name="author"
            label="Author (optional)"
            placeholder="e.g. SARAH M."
          />
          <CustomFormField
            fieldType={FormFieldType.INPUT}
            type="number"
            control={form.control}
            name="order"
            label="Display Order"
            placeholder="0"
          />
          <CustomFormField
            fieldType={FormFieldType.CHECKBOX}
            control={form.control}
            name="isActive"
            label="Show on storefront"
          />

          <SubmitButton type="submit" isLoading={isCreating} loadingText="Saving..." className="mt-2">
            Save Banner
          </SubmitButton>
        </form>
      </CustomModal>

      <AlertDialog open={!!pendingDeleteId} onOpenChange={(open) => !open && setPendingDeleteId(null)}>
        <AlertDialogContent className="bg-white">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Banner</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The banner will be permanently removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              disabled={isDeleting}
              className="bg-red-500 hover:bg-red-600 text-white"
            >
              {isDeleting ? "Deleting…" : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
