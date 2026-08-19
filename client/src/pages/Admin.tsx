import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Program, Event, Partner, TeamMember, ImpactStat, FormSubmission } from "@shared/schema";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const ADMIN_TOKEN_KEY = "ymf_admin_token";

function getToken() {
  return sessionStorage.getItem(ADMIN_TOKEN_KEY) ?? "";
}

async function adminRequest(method: string, url: string, data?: unknown) {
  const res = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      "x-admin-token": getToken(),
    },
    body: data ? JSON.stringify(data) : undefined,
    credentials: "include",
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${res.status}: ${text}`);
  }
  return res.json();
}

// ─── Login ──────────────────────────────────────────────────────────────────

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        setError("Invalid password. Please try again.");
        return;
      }
      const data = await res.json();
      sessionStorage.setItem(ADMIN_TOKEN_KEY, data.token);
      onLogin();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f2f2f2] px-4">
      <div className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-sm">
        <div className="mb-8 flex flex-col gap-2">
          <span className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1px] text-[#022082]">YMF Admin</span>
          <h1 className="[font-family:'Lato',Helvetica] text-2xl font-medium text-[#121212]">Sign in to manage content</h1>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="password"
            placeholder="Admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            data-testid="input-admin-password"
            className="w-full rounded-xl border border-[#1212120d] bg-[#f2f2f2] px-4 py-3 [font-family:'Lato',Helvetica] text-sm text-[#121212] outline-none focus:border-[#022082] focus:ring-1 focus:ring-[#022082]"
            required
          />
          {error && (
            <p className="[font-family:'Lato',Helvetica] text-sm text-red-500">{error}</p>
          )}
          <button
            type="submit"
            disabled={loading}
            data-testid="button-admin-login"
            className="rounded-full bg-[#022082] px-6 py-3 [font-family:'Lato',Helvetica] text-sm font-medium text-white transition-colors hover:bg-[#022082]/90 disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}

// ─── Generic list + form helpers ────────────────────────────────────────────

type TabKey = "programs" | "events" | "partners" | "team" | "stats";
type AllTabKey = TabKey | "gallery" | "submissions";

const TABS: { key: AllTabKey; label: string }[] = [
  { key: "programs", label: "Programs" },
  { key: "events", label: "Events" },
  { key: "gallery", label: "Gallery" },
  { key: "partners", label: "Partners" },
  { key: "team", label: "Team" },
  { key: "stats", label: "Impact Stats" },
  { key: "submissions", label: "Submissions" },
];

// ─── Field definitions per section ──────────────────────────────────────────

type FieldDef = { key: string; label: string; type?: "text" | "select" | "textarea" | "json_array" | "upload_array" | "upload_single"; options?: string[] };

const PROGRAM_FIELDS: FieldDef[] = [
  { key: "name", label: "Name" },
  { key: "description", label: "Description", type: "textarea" },
  { key: "audience", label: "Audience" },
  { key: "date", label: "Date (e.g. Batch 01 — Open)" },
  { key: "status", label: "Status", type: "select", options: ["upcoming", "open", "past", "planned"] },
  { key: "category", label: "Category", type: "select", options: ["students", "professionals", "founders", "corporate", "all"] },
  { key: "duration", label: "Duration (optional, e.g. 6 Weeks)" },
  { key: "format", label: "Format", type: "select", options: ["In-Person", "Online", "Hybrid", "On Request"] },
  { key: "location", label: "Location (optional, e.g. Islamabad)" },
  { key: "price", label: "Investment / Price (optional, e.g. Free)" },
  { key: "highlights", label: "What You'll Get — one item per line", type: "json_array" },
  { key: "curriculum", label: "Topics Covered — one item per line", type: "json_array" },
];

const EVENT_FIELDS: FieldDef[] = [
  { key: "name", label: "Name" },
  { key: "description", label: "Description", type: "textarea" },
  { key: "type", label: "Type", type: "select", options: ["workshop", "meetup", "bootcamp", "buildathon", "summit", "networking", "other"] },
  { key: "date", label: "Date" },
  { key: "location", label: "Location" },
  { key: "status", label: "Status", type: "select", options: ["upcoming", "past"] },
  { key: "recap", label: "Recap (optional)", type: "textarea" },
  { key: "images", label: "Gallery Photos — one URL per line (or upload below)", type: "upload_array" },
];

const PARTNER_FIELDS: FieldDef[] = [
  { key: "name", label: "Name" },
  { key: "category", label: "Category", type: "select", options: ["technology", "venue", "community", "university", "corporate", "media", "ecosystem"] },
  { key: "url", label: "Website URL (optional)" },
  { key: "logo", label: "Partner Logo", type: "upload_single" },
];

const TEAM_FIELDS: FieldDef[] = [
  { key: "name", label: "Name" },
  { key: "role", label: "Role / Title" },
  { key: "memberType", label: "Type", type: "select", options: ["team", "advisor"] },
  { key: "image", label: "Image URL (optional)" },
  { key: "linkedin", label: "LinkedIn URL (optional)" },
];

const STAT_FIELDS: FieldDef[] = [
  { key: "value", label: "Value (e.g. 1,000+)" },
  { key: "label", label: "Label (e.g. Community Members)" },
];

const tabFields: Record<TabKey, FieldDef[]> = {
  programs: PROGRAM_FIELDS,
  events: EVENT_FIELDS,
  partners: PARTNER_FIELDS,
  team: TEAM_FIELDS,
  stats: STAT_FIELDS,
};

const tabApiPath: Record<TabKey, string> = {
  programs: "/api/programs",
  events: "/api/events",
  partners: "/api/partners",
  team: "/api/team",
  stats: "/api/impact-stats",
};

const tabAdminApiPath: Record<TabKey, string> = {
  programs: "/api/admin/programs",
  events: "/api/admin/events",
  partners: "/api/admin/partners",
  team: "/api/admin/team",
  stats: "/api/admin/impact-stats",
};

function getDisplayName(item: Record<string, unknown>): string {
  return (item.name as string) ?? (item.label as string) ?? String(item.id);
}

// ─── Drag handle icon ────────────────────────────────────────────────────────

function DragHandleIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-[#12121240]"
    >
      <rect x="4" y="3" width="2" height="2" rx="1" fill="currentColor" />
      <rect x="10" y="3" width="2" height="2" rx="1" fill="currentColor" />
      <rect x="4" y="7" width="2" height="2" rx="1" fill="currentColor" />
      <rect x="10" y="7" width="2" height="2" rx="1" fill="currentColor" />
      <rect x="4" y="11" width="2" height="2" rx="1" fill="currentColor" />
      <rect x="10" y="11" width="2" height="2" rx="1" fill="currentColor" />
    </svg>
  );
}

// ─── Sortable row ────────────────────────────────────────────────────────────

function SortableRow({
  item,
  onEdit,
  onDelete,
}: {
  item: Record<string, unknown>;
  onEdit: (item: Record<string, unknown>) => void;
  onDelete: (id: number) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: item.id as number,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 10 : undefined,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      data-testid={`row-item-${item.id}`}
      className="flex items-center gap-3 rounded-2xl border border-[#1212120d] bg-white px-5 py-4"
    >
      <button
        {...attributes}
        {...listeners}
        data-testid={`button-drag-${item.id}`}
        className="shrink-0 cursor-grab touch-none p-1 rounded hover:bg-[#f2f2f2] active:cursor-grabbing"
        title="Drag to reorder"
        type="button"
      >
        <DragHandleIcon />
      </button>

      <div className="flex flex-1 flex-col gap-0.5 min-w-0">
        <p className="[font-family:'Lato',Helvetica] text-sm font-medium text-[#121212] truncate">
          {getDisplayName(item)}
        </p>
        {item.status && (
          <p className="[font-family:'Lato',Helvetica] text-xs text-[#12121299]">
            {item.status as string}
            {item.category ? ` · ${item.category}` : ""}
            {item.date ? ` · ${item.date}` : ""}
          </p>
        )}
        {item.role && (
          <p className="[font-family:'Lato',Helvetica] text-xs text-[#12121299]">{item.role as string}</p>
        )}
        {item.value && (
          <p className="[font-family:'Lato',Helvetica] text-xs text-[#12121299]">{item.value as string}</p>
        )}
        {item.category && !item.status && (
          <p className="[font-family:'Lato',Helvetica] text-xs text-[#12121299]">{item.category as string}</p>
        )}
      </div>

      <div className="flex shrink-0 gap-2">
        <button
          onClick={() => onEdit(item)}
          data-testid={`button-edit-${item.id}`}
          className="rounded-full border border-[#1212120d] px-4 py-1.5 [font-family:'Lato',Helvetica] text-xs font-medium text-[#121212] transition-colors hover:bg-[#f2f2f2]"
        >
          Edit
        </button>
        <button
          onClick={() => {
            if (confirm(`Delete "${getDisplayName(item)}"?`)) {
              onDelete(item.id as number);
            }
          }}
          data-testid={`button-delete-${item.id}`}
          className="rounded-full border border-red-200 px-4 py-1.5 [font-family:'Lato',Helvetica] text-xs font-medium text-red-500 transition-colors hover:bg-red-50"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

// ─── Generic CRUD section ───────────────────────────────────────────────────

function CrudSection({ tab }: { tab: Exclude<TabKey, "submissions"> }) {
  const { toast } = useToast();
  const fields = tabFields[tab];
  const apiPath = tabApiPath[tab];
  const adminPath = tabAdminApiPath[tab];

  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState<Record<string, unknown> | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [localItems, setLocalItems] = useState<Record<string, unknown>[] | null>(null);

  async function uploadFile(fieldKey: string, file: File, mode: "append" | "replace" = "append", folder?: string) {
    setUploadingField(fieldKey);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const eid = folder ?? (editItem?.id != null ? String(editItem.id) : "new");
      const res = await fetch(`/api/admin/upload?eventId=${eid}`, {
        method: "POST",
        headers: { "x-admin-token": getToken() },
        body: fd,
      });
      if (!res.ok) throw new Error("Upload failed");
      const { url } = await res.json();
      setFormData((prev) => {
        if (mode === "replace") return { ...prev, [fieldKey]: url };
        const existing = prev[fieldKey]?.trim();
        return { ...prev, [fieldKey]: existing ? `${existing}\n${url}` : url };
      });
      toast({ title: "Uploaded successfully" });
    } catch {
      toast({ title: "Upload failed", description: "Could not upload the file.", variant: "destructive" });
    } finally {
      setUploadingField(null);
    }
  }

  const { data: serverItems = [], isLoading } = useQuery<Record<string, unknown>[]>({
    queryKey: [apiPath],
  });

  const items = localItems ?? serverItems;

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const createMutation = useMutation({
    mutationFn: (data: Record<string, unknown>) => adminRequest("POST", adminPath, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [apiPath] });
      setLocalItems(null);
      toast({ title: "Created successfully" });
      setShowForm(false);
      setFormData({});
    },
    onError: (e: Error) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Record<string, unknown> }) =>
      adminRequest("PATCH", `${adminPath}/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [apiPath] });
      setLocalItems(null);
      toast({ title: "Updated successfully" });
      setEditItem(null);
      setFormData({});
    },
    onError: (e: Error) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => adminRequest("DELETE", `${adminPath}/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [apiPath] });
      setLocalItems(null);
      toast({ title: "Deleted" });
    },
    onError: (e: Error) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const reorderMutation = useMutation({
    mutationFn: (ids: number[]) => adminRequest("PATCH", `${adminPath}/reorder`, { ids }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [apiPath] });
    },
    onError: (e: Error) => {
      setLocalItems(null);
      toast({ title: "Reorder failed", description: e.message, variant: "destructive" });
    },
  });

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = items.findIndex((i) => (i.id as number) === active.id);
    const newIndex = items.findIndex((i) => (i.id as number) === over.id);
    if (oldIndex === -1 || newIndex === -1) return;

    const reordered = arrayMove(items, oldIndex, newIndex);
    setLocalItems(reordered);
    reorderMutation.mutate(reordered.map((i) => i.id as number));
  }

  function openCreate() {
    setEditItem(null);
    setFormData({ sortOrder: String(items.length + 1) });
    setShowForm(true);
  }

  function openEdit(item: Record<string, unknown>) {
    setShowForm(false);
    setEditItem(item);
    const data: Record<string, string> = {};
    for (const f of fields) {
      const val = item[f.key];
      if ((f.type === "json_array" || f.type === "upload_array") && Array.isArray(val)) {
        data[f.key] = val.join("\n");
      } else {
        data[f.key] = val != null ? String(val) : "";
      }
    }
    setFormData(data);
  }

  function handleChange(key: string, value: string) {
    setFormData((prev) => ({ ...prev, [key]: value }));
  }

  function buildPayload(): Record<string, unknown> {
    const payload: Record<string, unknown> = {};
    for (const f of fields) {
      const v = formData[f.key];
      if (v === "" || v === undefined) {
        payload[f.key] = null;
      } else if (f.type === "json_array" || f.type === "upload_array") {
        payload[f.key] = v.split("\n").map((s) => s.trim()).filter(Boolean);
      } else {
        payload[f.key] = v;
      }
    }
    if (!editItem) {
      payload.sortOrder = items.length + 1;
    }
    return payload;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload = buildPayload();
    if (editItem) {
      updateMutation.mutate({ id: editItem.id as number, data: payload });
    } else {
      createMutation.mutate(payload);
    }
  }

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <span className="[font-family:'Lato',Helvetica] text-sm text-[#12121299]">
          {items.length} {items.length === 1 ? "item" : "items"}
          {items.length > 1 && (
            <span className="ml-2 text-xs text-[#12121240]">· drag to reorder</span>
          )}
        </span>
        <button
          onClick={openCreate}
          data-testid={`button-add-${tab}`}
          className="rounded-full bg-[#022082] px-5 py-2.5 [font-family:'Lato',Helvetica] text-sm font-medium text-white transition-colors hover:bg-[#022082]/90"
        >
          + Add New
        </button>
      </div>

      {(showForm || editItem) && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#022082]/20 bg-white p-6 flex flex-col gap-4"
        >
          <h3 className="[font-family:'Lato',Helvetica] text-base font-medium text-[#121212]">
            {editItem ? "Edit Item" : "New Item"}
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {fields.map((f) => (
              <div key={f.key} className={f.type === "textarea" || f.type === "json_array" || f.type === "upload_array" ? "sm:col-span-2" : ""}>
                <label className="mb-1 block [font-family:'Lato',Helvetica] text-xs font-medium text-[#12121299]">
                  {f.label}
                </label>
                {f.type === "textarea" ? (
                  <textarea
                    value={formData[f.key] ?? ""}
                    onChange={(e) => handleChange(f.key, e.target.value)}
                    rows={3}
                    data-testid={`input-${f.key}`}
                    className="w-full rounded-xl border border-[#1212120d] bg-[#f2f2f2] px-4 py-2.5 [font-family:'Lato',Helvetica] text-sm text-[#121212] outline-none focus:border-[#022082] focus:ring-1 focus:ring-[#022082] resize-none"
                  />
                ) : f.type === "json_array" ? (
                  <textarea
                    value={formData[f.key] ?? ""}
                    onChange={(e) => handleChange(f.key, e.target.value)}
                    rows={5}
                    placeholder="One item per line"
                    data-testid={`input-${f.key}`}
                    className="w-full rounded-xl border border-[#1212120d] bg-[#f2f2f2] px-4 py-2.5 [font-family:'Lato',Helvetica] text-sm text-[#121212] outline-none focus:border-[#022082] focus:ring-1 focus:ring-[#022082] resize-none"
                  />
                ) : f.type === "upload_array" ? (
                  <div className="flex flex-col gap-2">
                    <textarea
                      value={formData[f.key] ?? ""}
                      onChange={(e) => handleChange(f.key, e.target.value)}
                      rows={4}
                      placeholder="One photo URL per line"
                      data-testid={`input-${f.key}`}
                      className="w-full rounded-xl border border-[#1212120d] bg-[#f2f2f2] px-4 py-2.5 [font-family:'Lato',Helvetica] text-sm text-[#121212] outline-none focus:border-[#022082] focus:ring-1 focus:ring-[#022082] resize-none"
                    />
                    {editItem ? (
                      <label
                        data-testid={`button-upload-${f.key}`}
                        className={`flex w-fit cursor-pointer items-center gap-2 rounded-full border border-[#022082]/30 bg-white px-4 py-2 [font-family:'Lato',Helvetica] text-xs font-medium text-[#022082] transition-colors hover:bg-[#022082]/5 ${uploadingField === f.key ? "pointer-events-none opacity-60" : ""}`}
                      >
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/gif"
                          className="sr-only"
                          disabled={uploadingField === f.key}
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) { uploadFile(f.key, file); e.target.value = ""; }
                          }}
                        />
                        {uploadingField === f.key ? "Uploading…" : "↑ Upload Photo"}
                      </label>
                    ) : (
                      <p className="[font-family:'Lato',Helvetica] text-xs text-[#12121299]">
                        Save this event first, then edit it to upload photos directly.
                      </p>
                    )}
                  </div>
                ) : f.type === "upload_single" ? (
                  <div className="flex flex-col gap-2">
                    {formData[f.key] && (
                      <img
                        src={formData[f.key]}
                        alt="Preview"
                        className="h-12 w-auto object-contain rounded-lg border border-[#1212120d] bg-[#f2f2f2] p-1"
                      />
                    )}
                    <input
                      type="text"
                      value={formData[f.key] ?? ""}
                      onChange={(e) => handleChange(f.key, e.target.value)}
                      placeholder="Image URL"
                      data-testid={`input-${f.key}`}
                      className="w-full rounded-xl border border-[#1212120d] bg-[#f2f2f2] px-4 py-2.5 [font-family:'Lato',Helvetica] text-sm text-[#121212] outline-none focus:border-[#022082] focus:ring-1 focus:ring-[#022082]"
                    />
                    <label
                      data-testid={`button-upload-${f.key}`}
                      className={`flex w-fit cursor-pointer items-center gap-2 rounded-full border border-[#022082]/30 bg-white px-4 py-2 [font-family:'Lato',Helvetica] text-xs font-medium text-[#022082] transition-colors hover:bg-[#022082]/5 ${uploadingField === f.key ? "pointer-events-none opacity-60" : ""}`}
                    >
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/svg+xml"
                        className="sr-only"
                        disabled={uploadingField === f.key}
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) { uploadFile(f.key, file, "replace", "partners"); e.target.value = ""; }
                        }}
                      />
                      {uploadingField === f.key ? "Uploading…" : "↑ Upload Logo"}
                    </label>
                  </div>
                ) : f.type === "select" ? (
                  <select
                    value={formData[f.key] ?? ""}
                    onChange={(e) => handleChange(f.key, e.target.value)}
                    data-testid={`select-${f.key}`}
                    className="w-full rounded-xl border border-[#1212120d] bg-[#f2f2f2] px-4 py-2.5 [font-family:'Lato',Helvetica] text-sm text-[#121212] outline-none focus:border-[#022082] focus:ring-1 focus:ring-[#022082]"
                  >
                    <option value="">Select…</option>
                    {f.options?.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    value={formData[f.key] ?? ""}
                    onChange={(e) => handleChange(f.key, e.target.value)}
                    data-testid={`input-${f.key}`}
                    className="w-full rounded-xl border border-[#1212120d] bg-[#f2f2f2] px-4 py-2.5 [font-family:'Lato',Helvetica] text-sm text-[#121212] outline-none focus:border-[#022082] focus:ring-1 focus:ring-[#022082]"
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              data-testid="button-save"
              className="rounded-full bg-[#022082] px-5 py-2.5 [font-family:'Lato',Helvetica] text-sm font-medium text-white transition-colors hover:bg-[#022082]/90 disabled:opacity-60"
            >
              {isSubmitting ? "Saving…" : "Save"}
            </button>
            <button
              type="button"
              onClick={() => { setShowForm(false); setEditItem(null); setFormData({}); }}
              className="rounded-full border border-[#1212120d] px-5 py-2.5 [font-family:'Lato',Helvetica] text-sm font-medium text-[#121212] transition-colors hover:bg-[#f2f2f2]"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {isLoading ? (
        <p className="[font-family:'Lato',Helvetica] text-sm text-[#12121299]">Loading…</p>
      ) : items.length === 0 ? (
        <p className="[font-family:'Lato',Helvetica] text-sm text-[#12121299]">No items yet. Add one above.</p>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={(items as Record<string, unknown>[]).map((i) => i.id as number)}
            strategy={verticalListSortingStrategy}
          >
            <div className="flex flex-col gap-2">
              {(items as Record<string, unknown>[]).map((item) => (
                <SortableRow
                  key={item.id as number}
                  item={item}
                  onEdit={openEdit}
                  onDelete={(id) => deleteMutation.mutate(id)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </div>
  );
}

// ─── Gallery section ─────────────────────────────────────────────────────────

function GallerySection() {
  const { toast } = useToast();
  const { data: events = [], isLoading } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);

  async function removePhoto(event: Event, photoUrl: string) {
    const newImages = (event.images ?? []).filter((u) => u !== photoUrl);
    try {
      await adminRequest("PATCH", `/api/admin/events/${event.id}`, { images: newImages });
      queryClient.invalidateQueries({ queryKey: ["/api/events"] });
      toast({ title: "Photo removed" });
    } catch (e) {
      toast({ title: "Error", description: String(e), variant: "destructive" });
    }
  }

  async function uploadPhoto(event: Event, file: File) {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch(`/api/admin/upload?eventId=${event.id}`, {
        method: "POST",
        headers: { "x-admin-token": getToken() },
        body: fd,
      });
      if (!res.ok) throw new Error("Upload failed");
      const { url } = await res.json();
      const newImages = [...(event.images ?? []), url];
      await adminRequest("PATCH", `/api/admin/events/${event.id}`, { images: newImages });
      queryClient.invalidateQueries({ queryKey: ["/api/events"] });
      toast({ title: "Photo uploaded" });
    } catch {
      toast({ title: "Upload failed", description: "Could not upload the photo.", variant: "destructive" });
    } finally {
      setUploading(false);
    }
  }

  if (isLoading) return <p className="[font-family:'Lato',Helvetica] text-sm text-[#12121299]">Loading…</p>;
  if (events.length === 0) return <p className="[font-family:'Lato',Helvetica] text-sm text-[#12121299]">No events yet. Add events first, then manage their photos here.</p>;

  return (
    <div className="flex flex-col gap-3">
      <p className="[font-family:'Lato',Helvetica] text-xs text-[#12121299] mb-2">Click "Manage Photos" on any event to add or remove gallery photos.</p>
      {events.map((event) => {
        const isOpen = expandedId === event.id;
        const photos = event.images ?? [];
        return (
          <div key={event.id} className="rounded-2xl border border-[#1212120d] bg-white overflow-hidden">
            <div className="flex items-center gap-3 px-5 py-4">
              <div className="flex flex-1 flex-col gap-0.5 min-w-0">
                <p className="[font-family:'Lato',Helvetica] text-sm font-medium text-[#121212] truncate">{event.name}</p>
                <p className="[font-family:'Lato',Helvetica] text-xs text-[#12121299]">
                  {event.date} · {event.status} · {photos.length} photo{photos.length !== 1 ? "s" : ""}
                </p>
              </div>
              <button
                onClick={() => setExpandedId(isOpen ? null : event.id)}
                data-testid={`button-gallery-${event.id}`}
                className="shrink-0 rounded-full border border-[#1212120d] px-4 py-1.5 [font-family:'Lato',Helvetica] text-xs font-medium text-[#121212] transition-colors hover:bg-[#f2f2f2]"
              >
                {isOpen ? "Close" : "Manage Photos"}
              </button>
            </div>
            {isOpen && (
              <div className="border-t border-[#1212120d] px-5 py-4 flex flex-col gap-4">
                {photos.length === 0 ? (
                  <p className="[font-family:'Lato',Helvetica] text-sm text-[#12121299]">No photos yet. Upload one below.</p>
                ) : (
                  <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
                    {photos.map((photoUrl) => (
                      <div key={photoUrl} className="relative group rounded-xl overflow-hidden aspect-square bg-[#f2f2f2]">
                        <img src={photoUrl} alt="" className="h-full w-full object-cover" />
                        <button
                          onClick={() => {
                            if (confirm("Remove this photo?")) removePhoto(event, photoUrl);
                          }}
                          className="absolute top-1 right-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity"
                          title="Remove photo"
                          type="button"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <label
                  data-testid={`button-upload-gallery-${event.id}`}
                  className={`flex w-fit cursor-pointer items-center gap-2 rounded-full border border-[#022082]/30 bg-white px-4 py-2 [font-family:'Lato',Helvetica] text-xs font-medium text-[#022082] transition-colors hover:bg-[#022082]/5 ${uploading ? "pointer-events-none opacity-60" : ""}`}
                >
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    className="sr-only"
                    disabled={uploading}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) { uploadPhoto(event, file); e.target.value = ""; }
                    }}
                  />
                  {uploading ? "Uploading…" : "↑ Upload Photo"}
                </label>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Submissions section ─────────────────────────────────────────────────────

const SUBMISSION_FORM_TYPES: { key: string; label: string }[] = [
  { key: "all", label: "All" },
  { key: "join_community", label: "Join Community" },
  { key: "program_application", label: "Program Application" },
  { key: "partner", label: "Partner" },
  { key: "book_training", label: "Book Training" },
  { key: "event_registration", label: "Event Registration" },
];

function formatFormType(type: string): string {
  return SUBMISSION_FORM_TYPES.find((t) => t.key === type)?.label ?? type;
}

function formatSubmittedAt(iso: string): string {
  try {
    return new Date(iso).toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

function SubmissionsSection() {
  const [filterType, setFilterType] = useState("all");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const { data: submissions = [], isLoading } = useQuery<FormSubmission[]>({
    queryKey: ["/api/submissions"],
    queryFn: () => adminRequest("GET", "/api/submissions"),
  });

  const filtered =
    filterType === "all"
      ? submissions
      : submissions.filter((s) => s.type === filterType);

  const selected =
    selectedId != null ? submissions.find((s) => s.id === selectedId) : null;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {SUBMISSION_FORM_TYPES.map((t) => (
          <button
            key={t.key}
            onClick={() => {
              setFilterType(t.key);
              setSelectedId(null);
            }}
            data-testid={`filter-${t.key}`}
            className={`shrink-0 rounded-full px-4 py-1.5 [font-family:'Lato',Helvetica] text-xs font-medium transition-colors ${
              filterType === t.key
                ? "bg-[#022082] text-white"
                : "border border-[#1212120d] bg-[#f2f2f2] text-[#121212] hover:bg-[#e8e8e8]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <span className="[font-family:'Lato',Helvetica] text-sm text-[#12121299]">
        {filtered.length} {filtered.length === 1 ? "submission" : "submissions"}
      </span>

      {selected && (
        <div className="rounded-2xl border border-[#022082]/20 bg-[#f0f3ff] p-6 flex flex-col gap-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1px] text-[#022082]">
                {formatFormType(selected.type)}
              </span>
              <p className="[font-family:'Lato',Helvetica] text-xs text-[#12121299] mt-0.5">
                Submitted {formatSubmittedAt(selected.submittedAt)}
              </p>
            </div>
            <button
              onClick={() => setSelectedId(null)}
              data-testid="button-close-submission"
              className="shrink-0 rounded-full border border-[#1212120d] bg-white px-4 py-1.5 [font-family:'Lato',Helvetica] text-xs font-medium text-[#121212] transition-colors hover:bg-[#f2f2f2]"
            >
              Close
            </button>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {Object.entries(selected.data as Record<string, unknown>).map(([k, v]) => (
              <div key={k}>
                <p className="[font-family:'Lato',Helvetica] text-xs font-medium text-[#12121299] capitalize mb-0.5">
                  {k.replace(/([A-Z])/g, " $1").replace(/_/g, " ").trim()}
                </p>
                <p
                  data-testid={`submission-field-${k}`}
                  className="[font-family:'Lato',Helvetica] text-sm text-[#121212] break-words"
                >
                  {String(v ?? "—")}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {isLoading ? (
        <p className="[font-family:'Lato',Helvetica] text-sm text-[#12121299]">Loading…</p>
      ) : filtered.length === 0 ? (
        <p className="[font-family:'Lato',Helvetica] text-sm text-[#12121299]">No submissions yet.</p>
      ) : (
        <div className="flex flex-col gap-2">
          {filtered.map((s) => {
            const d = s.data as Record<string, unknown>;
            const name = String(
              d.fullName ?? d.name ?? d.contactName ?? d.organizationName ?? "—"
            );
            const email = String(d.email ?? d.contactEmail ?? "—");
            const isOpen = selectedId === s.id;
            return (
              <button
                key={s.id}
                onClick={() => setSelectedId((prev) => (prev === s.id ? null : s.id))}
                data-testid={`row-submission-${s.id}`}
                className={`w-full text-left flex items-center gap-4 rounded-2xl border px-5 py-4 transition-colors ${
                  isOpen
                    ? "border-[#022082]/30 bg-[#eef1ff]"
                    : "border-[#1212120d] bg-white hover:bg-[#f8f8f8]"
                }`}
              >
                <div className="flex flex-1 flex-col gap-0.5 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="[font-family:'Lato',Helvetica] text-sm font-medium text-[#121212] truncate">
                      {name}
                    </span>
                    <span className="rounded-full bg-[#022082]/10 px-2.5 py-0.5 [font-family:'Lato',Helvetica] text-xs font-medium text-[#022082] shrink-0">
                      {formatFormType(s.type)}
                    </span>
                  </div>
                  <p className="[font-family:'Lato',Helvetica] text-xs text-[#12121299]">
                    {email} · {formatSubmittedAt(s.submittedAt)}
                  </p>
                </div>
                <span className="[font-family:'Lato',Helvetica] text-xs text-[#12121299] shrink-0">
                  {isOpen ? "▲" : "▼"}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── Main admin panel ────────────────────────────────────────────────────────

export default function Admin(): JSX.Element {
  const [authed, setAuthed] = useState(() => !!sessionStorage.getItem(ADMIN_TOKEN_KEY));
  const [activeTab, setActiveTab] = useState<AllTabKey>("programs");

  if (!authed) {
    return <LoginScreen onLogin={() => setAuthed(true)} />;
  }

  return (
    <div className="min-h-screen bg-[#f2f2f2]">
      <header className="sticky top-0 z-10 border-b border-[#1212120d] bg-white px-6 py-4">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/" className="[font-family:'Lato',Helvetica] text-sm font-bold text-[#022082]">YMF</a>
            <span className="text-[#1212120d]">|</span>
            <span className="[font-family:'Lato',Helvetica] text-sm font-medium text-[#121212]">Admin Panel</span>
          </div>
          <button
            onClick={() => { sessionStorage.removeItem(ADMIN_TOKEN_KEY); setAuthed(false); }}
            data-testid="button-logout"
            className="[font-family:'Lato',Helvetica] text-xs text-[#12121299] hover:text-[#121212] transition-colors"
          >
            Sign out
          </button>
        </div>
      </header>

      <div className="mx-auto w-full max-w-5xl px-6 py-8">
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              data-testid={`tab-${t.key}`}
              className={`shrink-0 rounded-full px-5 py-2 [font-family:'Lato',Helvetica] text-sm font-medium transition-colors ${
                activeTab === t.key
                  ? "bg-[#022082] text-white"
                  : "border border-[#1212120d] bg-white text-[#121212] hover:bg-[#f2f2f2]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="mb-6 [font-family:'Lato',Helvetica] text-xl font-medium text-[#121212]">
            {TABS.find((t) => t.key === activeTab)?.label}
          </h2>
          {activeTab === "gallery" ? (
            <GallerySection />
          ) : activeTab === "submissions" ? (
            <SubmissionsSection key="submissions" />
          ) : (
            <CrudSection key={activeTab} tab={activeTab as Exclude<TabKey, "submissions">} />
          )}
        </div>
      </div>
    </div>
  );
}
