import { listUsers } from "@/lib/repo";
import { requireAdmin } from "@/lib/auth";
import { money } from "@/lib/format";
import { PageHead } from "@/components/admin/PageHead";
import { adminSetRole } from "@/app/actions/admin";
import { ResetPassword } from "@/components/admin/ResetPassword";

export default async function Users() {
  const me = await requireAdmin();
  const users = listUsers();
  return (
    <div className="p-5 sm:p-8 max-w-[1200px]">
      <PageHead title="Customers" sub={`${users.length} accounts.`} />
      <div className="panel overflow-x-auto">
        <table className="w-full text-[15px] min-w-[860px]">
          <thead>
            <tr className="text-left text-sm text-ink-soft border-b border-[#EADDE0]">
              <th className="font-medium p-4">Name</th><th className="font-medium">Contact</th><th className="font-medium">Cards</th><th className="font-medium">Paid</th><th className="font-medium">Joined</th><th className="font-medium">Role</th><th />
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={String(u.id)} className="border-b border-[#F1E7E9] last:border-0 align-top">
                <td className="p-4 font-semibold">{String(u.name)}</td>
                <td className="py-4"><p>{String(u.email)}</p>{u.phone ? <p className="text-sm text-ink-soft">{String(u.phone)}</p> : null}</td>
                <td className="py-4">{Number(u.invitations)}</td>
                <td className="py-4">{money(Number(u.spent_pkr), "PKR")}</td>
                <td className="py-4 text-sm text-ink-soft">{new Date(String(u.created_at)).toLocaleDateString("en-GB", { dateStyle: "medium" })}</td>
                <td className="py-4">
                  {u.id === me.id ? <span className="text-sm text-ink-soft">Admin (you)</span> : (
                    <form action={adminSetRole}>
                      <input type="hidden" name="id" value={String(u.id)} />
                      <input type="hidden" name="role" value={u.role === "admin" ? "customer" : "admin"} />
                      <button className="text-sm text-anaar hover:underline">{u.role === "admin" ? "Admin, remove" : "Make admin"}</button>
                    </form>
                  )}
                </td>
                <td className="py-4 pr-4"><ResetPassword id={String(u.id)} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
