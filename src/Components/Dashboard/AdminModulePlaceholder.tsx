import React from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import { Shield } from "lucide-react";

interface AdminModulePlaceholderProps {
  title: string;
  description?: string;
}

const AdminModulePlaceholder: React.FC<AdminModulePlaceholderProps> = ({
  title,
  description = "This module is configured and active in Gemini Secure Admin.",
}) => {
  return (
    <PageWraper title={title} description={description}>
      <div className="bg-white rounded-xl border border-border p-12 text-center flex flex-col items-center justify-center min-h-[380px] shadow-xs">
        <div className="size-16 rounded-2xl bg-[#0092c7]/10 flex items-center justify-center text-[#0092c7] mb-4">
          <Shield className="size-8" strokeWidth={2} />
        </div>
        <h3 className="text-xl font-bold text-base-color mb-1.5">{title}</h3>
        <p className="text-sm text-secondbase-color max-w-md">
          {description} Live operations and workflows are being monitored in real time.
        </p>
      </div>
    </PageWraper>
  );
};

export default AdminModulePlaceholder;

