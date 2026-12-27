import { requireAdmin } from "@/lib/auth";
import { listTeam } from "@/lib/team";
import { ROLES, roleName } from "@/lib/roles";
import { PageHead } from "@/components/admin/PageHead";
import { MsgForm } from "@/components/admin/MsgForm";
import { addTeamMember, changeTeamRole } from "@/app/actions/team";

export default async function Team() {
  const me = await requireAdmin();
  const team = listTeam();
  return (
    <div className="admin-page">
      <PageHead title="Team" help={<>Give staff their own login instead of sharing yours. Each role only sees its own pages: <b>Manager</b> runs the shop, <b>Designer</b> works on designs and Dawatnamas, <b>Support</b> handles payments and customers. Only the Owner sees Settings, Team and Activity.</>} sub="Give people on your team access to the admin, each with only the parts they need." />
      <div className="grid xl:grid-cols-2 gap-4 items-start">
      <section className="panel p-5">
        <h2 className="font-semibold mb-1">Add someone</h2>
        <p className="text-sm text-ink-soft mb-4">They sign up on the site with their own email and password first. Then add that email here.</p>
        <MsgForm action={addTeamMember} button="Add to team" className="grid sm:grid-cols-[1fr_220px] gap-3">
          <label className="field"><span>Their email</span><input className="input" type="email" name="email" required /></label>
          <label className="field"><span>Role</span><select className="input" name="role" defaultValue="support">{ROLES.map(r => <option key={r.key} value={r.key}>{r.name}</option>)}</select></label>
        </MsgForm>
      </section>
      <section className="panel p-5 mt-4">
        <h2 className="font-semibold mb-3">Who has access</h2>
        <ul className="divide-y divide-[#F1E8DA]">
          {team.map(t => (
            <li key={t.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0"><p className="font-medium">{t.name}{t.id === me.id && <span className="text-ink-soft font-normal"> (you)</span>}</p><p className="text-sm text-ink-soft truncate">{t.email}</p></div>
              {t.id === me.id ? <span className="text-sm">{roleName(t.role)}</span> : (
                <form action={changeTeamRole} className="flex items-center gap-2">
                  <input type="hidden" name="id" value={t.id} />
                  <select name="role" defaultValue={t.role} className="input !py-1.5 !w-auto text-sm">
                    {ROLES.map(r => <option key={r.key} value={r.key}>{r.name}</option>)}
                    <option value="customer">Remove from team</option>
                  </select>
                  <button className="btn btn-ghost btn-sm">Change</button>
                </form>
              )}
            </li>
          ))}
        </ul>
      </section>
      <section className="panel p-5">
        <h2 className="font-semibold mb-3">What each role can do</h2>
        <dl className="grid gap-3 text-[15px]">{ROLES.map(r => <div key={r.key}><dt className="font-medium">{r.name}</dt><dd className="text-ink-soft">{r.about}</dd></div>)}</dl>
      </section>
      </div>
    </div>
  );
}
