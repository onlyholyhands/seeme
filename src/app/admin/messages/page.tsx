import React from "react";
import { prisma } from "@/lib/db";
import { updateSubmissionStatusAction, deleteSubmissionAction } from "@/lib/actions";
import { ActionButton } from "@/components/admin/ActionButton";

export default async function AdminMessagesPage() {
  const messages = await prisma.contactSubmission.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Contact Submissions</h1>
        <p className="text-sm text-[#8a8f98] mt-1">
          Review messages and inquiries submitted via the public contact endpoint.
        </p>
      </div>

      <div className="space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className="p-6 rounded-2xl bg-[#0f1115] border border-[#1f222a] space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1f222a] pb-4">
              <div>
                <div className="flex items-center gap-3">
                  <span className="text-base font-bold text-[#F4F5F0]">{msg.name}</span>
                  <span
                    className={`text-xs font-mono px-2 py-0.5 rounded ${
                      msg.status === "new"
                        ? "bg-blue-500/10 text-blue-400"
                        : msg.status === "replied"
                        ? "bg-green-500/10 text-green-400"
                        : "bg-[#ffffff0a] text-[#8a8f98]"
                    }`}
                  >
                    {msg.status}
                  </span>
                </div>
                <div className="text-xs text-[#8a8f98] font-mono mt-0.5">
                  <a href={`mailto:${msg.email}`} className="hover:text-blue-400">
                    {msg.email}
                  </a>{" "}
                  · {new Date(msg.createdAt).toLocaleString()}
                </div>
              </div>

              <div className="flex items-center gap-2">
                {msg.status !== "read" && (
                  <ActionButton
                    action={updateSubmissionStatusAction.bind(null, msg.id, "read")}
                    label="Mark Read"
                    pendingLabel="..."
                    successMessage="Message marked as read."
                    errorMessage="Failed to update message status."
                    className="px-2.5 py-1 text-xs rounded bg-[#16181f] border border-[#2a2e39] text-[#c5c8cf] hover:text-white transition"
                  />
                )}

                {msg.status !== "replied" && (
                  <ActionButton
                    action={updateSubmissionStatusAction.bind(null, msg.id, "replied")}
                    label="Mark Replied"
                    pendingLabel="..."
                    successMessage="Message marked as replied."
                    errorMessage="Failed to update message status."
                    className="px-2.5 py-1 text-xs rounded bg-[#16181f] border border-[#2a2e39] text-green-400 hover:text-green-300 transition"
                  />
                )}

                <ActionButton
                  action={deleteSubmissionAction.bind(null, msg.id)}
                  label="Delete"
                  pendingLabel="..."
                  successMessage="Message deleted."
                  errorMessage="Failed to delete message."
                  className="px-2.5 py-1 text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded transition"
                />
              </div>
            </div>

            {msg.subject && (
              <div className="text-sm font-semibold text-[#F4F5F0]">
                Subject: {msg.subject}
              </div>
            )}

            <div className="text-sm text-[#c5c8cf] whitespace-pre-wrap leading-relaxed bg-[#14161c] p-4 rounded-xl border border-[#1f222a]">
              {msg.message}
            </div>
          </div>
        ))}

        {messages.length === 0 && (
          <div className="p-12 text-center rounded-2xl bg-[#0f1115] border border-[#1f222a] text-[#8a8f98] text-sm">
            No contact submissions received yet.
          </div>
        )}
      </div>
    </div>
  );
}
