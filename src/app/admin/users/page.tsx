import { listUsers } from "@/lib/repo";
import { requireStaff } from "@/lib/auth";
import { roleName } from "@/lib/roles";
import { money } from "@/lib/format";
import { PageHead } from "@/components/admin/PageHead";
import { ResetPassword } from "@/components/admin/ResetPassword";

export default async function Users() {
  const me = await requireStaff("customers");
  const users = listUsers();
  return (
    <div className="admin-page">
      <PageHead title="Customers" help={<>Everyone who made an account. You see their contact details, how many cards they made and how much they paid. The owner can reset a customer&apos;s password here if they forget it. To give someone admin access, use Team instead.</>} sub={`${users.length} accounts.`} />
      <div className="panel overflow-x-auto">
        <table className="w-full text-[15px] min-w-[860px]">
          <thead>
            <tr className="text-left text-sm text-ink-soft border-b border-[#E2D8C2]">
              <th className="font-medium p-4">Name</th><th className="font-medium">Contact</th><th className="font-medium">Cards</th><th className="font-medium">Paid</th><th className="font-medium">Joined</th><th className="font-medium">Role</th><th />
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={String(u.id)} className="border-b border-[#F3E6E0] last:border-0 align-top">
                <td className="p-4 font-semibold">{String(u.name)}</td>
                <td className="py-4"><p>{String(u.email)}</p>{u.phone ? <p className="text-sm text-ink-soft">{String(u.phone)}</p> : null}</td>
                <td className="py-4">{Number(u.invitations)}</td>
                <td className="py-4">{money(Number(u.spent_pkr), "PKR")}</td>
                <td className="py-4 text-sm text-ink-soft">{new Date(String(u.created_at)).toLocaleDateString("en-GB", { dateStyle: "medium" })}</td>
                <td className="py-4">
                  <span className="text-sm text-ink-soft">{u.id === me.id ? `${roleName(String(u.role))} (you)` : roleName(String(u.role))}</span>
                </td>
                <td className="py-4 pr-4">{me.role === "admin" && <ResetPassword id={String(u.id)} />}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
