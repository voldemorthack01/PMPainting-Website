import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Inbox, LogOut } from "lucide-react";
import getDb, { type LeadMessage } from "@/lib/db";
import { logoutAction } from "@/app/actions";
import { ADMIN_COOKIE_NAME, verifySessionToken } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import AdminMessageRow from "@/components/AdminMessageRow";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get(ADMIN_COOKIE_NAME);

  if (!verifySessionToken(session?.value)) {
    redirect("/admin");
  }

  const db = getDb();
  const messages = db
    .prepare("SELECT * FROM messages ORDER BY id DESC")
    .all() as LeadMessage[];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-navy-900 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Inbox className="w-6 h-6 text-gold-400" />
            <h1 className="text-xl font-bold text-white">Leads &amp; Quotes Dashboard</h1>
          </div>
          <form action={logoutAction}>
            <Button
              type="submit"
              variant="outline"
              size="sm"
              className="border-white/30 text-white hover:bg-navy-800"
            >
              <LogOut className="w-4 h-4" /> Logout
            </Button>
          </form>
        </div>
      </header>

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="border-b border-slate-200 p-6 flex items-center justify-between">
            <h2 className="text-xl font-bold text-navy-900">Recent Quote Requests</h2>
            <span className="bg-navy-50 text-navy-900 px-3 py-1 rounded-full text-sm font-semibold">
              {messages.length} Total
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider w-32">
                    Date
                  </th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider w-48">
                    Client &amp; Suburb
                  </th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider w-52">
                    Contact
                  </th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider w-56">
                    Scope &amp; Guide Range
                  </th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Message
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {messages.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                      No enquiries received yet.
                    </td>
                  </tr>
                ) : (
                  messages.map((msg) => <AdminMessageRow key={msg.id} msg={msg} />)
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
