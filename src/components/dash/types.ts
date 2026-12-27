import type { Content, Plan } from "@/lib/types";

export type EditorInv = { id: string; slug: string; link?: string | null; waCompany?: boolean; title: string; plan: Plan; status: "draft" | "live" | "paused"; views: number; content: Content };
export type EditorGuest = { id: string; token: string; name: string; phone: string; seats: number; eventIds: string[]; opens: number; lastOpenedAt: string | null;
  rsvp?: { attending: string; count: number; message: string; createdAt: string }; wa?: { status: string; error: string | null } };
export type EditorRsvp = { id: string; guestId: string | null; name: string; attending: string; count: number; eventIds: string[]; message: string; createdAt: string };
export type EditorOrder = { ref: string; status: string; amount: number; currency: string; plan: string; setup: boolean; created_at: string; admin_note: string };
export type EditorWish = { id: string; name: string; message: string; hidden: boolean; createdAt: string };
export type PayInfo = {
  bank_name: string; bank_title: string; bank_account: string; bank_iban: string; jazzcash: string; jazzcash_title: string; easypaisa: string; easypaisa_title: string;
  intl_instructions: string; whatsapp: string; guest_plan_pkr: number; guest_plan_usd: number; setup_pkr: number; setup_usd: number;
  sale?: { code: string; pkr: number; usd: number } | null;
};
