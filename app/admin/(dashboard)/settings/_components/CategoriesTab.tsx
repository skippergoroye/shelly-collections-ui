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
import { ApiCategory } from "@/redux/features/admin/categories/adminCategoryApi";
import { useCategorySettings } from "../_hooks/useCategorySettings";

export function CategoriesTab() {
  const {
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
  } = useCategorySettings();

  const columns: ColumnDef<ApiCategory, unknown>[] = [
    {
      accessorKey: "name",
      header: "Category",
      cell: ({ getValue }) => (
        <span className="text-xs font-semibold text-gray-800">{getValue<string>()}</span>
      ),
    },
    {
      accessorKey: "createdAt",
      header: "Created",
      cell: ({ getValue }) => (
        <span className="text-xs text-gray-500">
          {new Date(getValue<string>()).toLocaleDateString()}
        </span>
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
      <DataTable<ApiCategory>
        title="Product Categories"
        onRefresh={refetch}
        isRefreshing={isFetching}
        columns={columns}
        data={categories}
        searchPlaceholder="Search categories..."
        emptyMessage={isFetching ? "Loading categories…" : "No categories yet."}
        headerAction={
          <SubmitButton
            type="button"
            clickFn={openForm}
            className="h-8 px-3 flex items-center gap-1.5 text-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Category
          </SubmitButton>
        }
      />

      <CustomModal
        isOpen={isFormOpen}
        onClose={closeForm}
        title="Add Product Category"
        description="Categories appear in the storefront nav and in the product form's category dropdown."
        className="bg-white"
      >
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <CustomFormField
            fieldType={FormFieldType.INPUT}
            control={form.control}
            name="name"
            label="Category Name"
            placeholder="e.g. Slippers"
          />

          <SubmitButton type="submit" isLoading={isCreating} loadingText="Saving..." className="mt-2">
            Save Category
          </SubmitButton>
        </form>
      </CustomModal>

      <AlertDialog open={!!pendingDeleteId} onOpenChange={(open) => !open && setPendingDeleteId(null)}>
        <AlertDialogContent className="bg-white">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Category</AlertDialogTitle>
            <AlertDialogDescription>
              {pendingDeleteName
                ? `"${pendingDeleteName}" will be permanently removed. Categories still used by a product cannot be deleted.`
                : "This action cannot be undone."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={(e) => {
                // Kept mounted so a rejected delete can surface its reason.
                e.preventDefault();
                handleConfirmDelete();
              }}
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
