import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/Components/ui/button";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { useAddGuardToCommunityMutation } from "@/redux/features/guard/guardApi";
import { CommunityGuardFormValues, communityGuardSchema } from "@/schemas/sitesFleet.schema";
import { ICommunityDetail } from "@/types";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
import { SfInlineFormShell } from "../shared/SitesFleetShared";
import GuardAssignmentFields from "../shared/GuardAssignmentFields";
import { SF_BTN_PRIMARY, SF_BTN_SECONDARY } from "../sitesFleetStyles";

interface AddCommunityGuardFormProps {
  community: ICommunityDetail;
  onClose: () => void;
}

const AddCommunityGuardForm: React.FC<AddCommunityGuardFormProps> = ({ community, onClose }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [addGuard] = useAddGuardToCommunityMutation();
  const form = useForm<CommunityGuardFormValues>({
    resolver: zodResolver(communityGuardSchema),
    defaultValues: { guardId: "", designation: "", assignedGate: "" },
  });

  const handleAdd = async (values: CommunityGuardFormValues) => {
    setIsSubmitting(true);
    const res = await tryCatchWrapper(
      addGuard,
      {
        body: {
          community_id: community.id,
          guard_id: Number(values.guardId),
          designation: values.designation,
          assigned_tactical_post: values.assignedGate,
        },
      },
      { toastLoadingMessage: "Adding guard..." }
    );
    setIsSubmitting(false);
    if (res?.success) onClose();
  };

  return (
    <SfInlineFormShell title="Add Guard" onClose={onClose}>
      <ReuseableForm form={form} onSubmit={handleAdd} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 items-start">
          <GuardAssignmentFields
            control={form.control}
            names={{ guardId: "guardId", designation: "designation", assignedGate: "assignedGate" }}
            gates={community.active_gatehouses ?? []}
            guardRequired
          />
        </div>
        <div className="flex justify-end gap-2">
          <Button type="button" onClick={onClose} className={SF_BTN_SECONDARY}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting} className={SF_BTN_PRIMARY}>
            Add Guard
          </Button>
        </div>
      </ReuseableForm>
    </SfInlineFormShell>
  );
};

export default AddCommunityGuardForm;
