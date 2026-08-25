"use client";

import { PageHeader } from "@/components/common/PageHeader";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { NotificationsTab } from "./_components/NotificationsTab";
import { CategoriesTab } from "./_components/CategoriesTab";

const SettingsPage = () => {
  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Settings" description="Manage storefront configuration and preferences." />

      <Tabs defaultValue="notifications" className="flex flex-col">
        <TabsList className="flex flex-wrap items-center gap-2 bg-transparent p-0 h-auto justify-start mb-3">
          {[
            { value: "notifications", label: "Notifications" },
            { value: "categories", label: "Categories" },
            { value: "general", label: "General" },

            { value: "security", label: "Security" },
          ].map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="rounded-full border border-gray-200 bg-white px-4 py-1.5 text-sm font-medium text-gray-500 shadow-none transition-all
                data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:border-primary
                hover:border-primary/40 hover:text-primary"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="general">
          <p className="text-sm text-gray-400 font-medium py-10 text-center">Coming soon.</p>
        </TabsContent>

        <TabsContent value="notifications">
          <NotificationsTab />
        </TabsContent>

        <TabsContent value="categories">
          <CategoriesTab />
        </TabsContent>

        <TabsContent value="security">
          <p className="text-sm text-gray-400 font-medium py-10 text-center">Coming soon.</p>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SettingsPage;
