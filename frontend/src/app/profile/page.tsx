import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

import { OrdersList } from "@/components/profile/orders-list";
import { ProfileSettingsForm } from "@/components/profile/profile-settings-form";
import { authOptions } from "@/lib/authOptions";
import { getDictionary } from "@/lib/dictionaries";
import { getServerLang } from "@/lib/i18n";
import { findUserByEmail } from "@/lib/users";

export default async function ProfilePage() {
  const lang = await getServerLang();
  const t = getDictionary(lang);
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login?callbackUrl=/profile");
  }
  const user = session.user.email ? await findUserByEmail(session.user.email) : null;
  const displayName = user?.name || session.user.name || "";
  const displayEmail = session.user.email || "";

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 md:px-6">
      <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <h1 className="text-3xl font-semibold text-white">{t.profile.title}</h1>
        <p className="mt-2 text-slate-300">
          {t.profile.signedInAs} {session.user.email}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/api/auth/signout"
            className="rounded-full border border-white/20 px-4 py-2 text-sm text-white"
          >
            {t.profile.signOut}
          </Link>
          <Link
            href="/products"
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#0b0d10]"
          >
            {t.profile.backShop}
          </Link>
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <h2 className="text-xl font-semibold text-white">{t.profile.personalTitle}</h2>
        <p className="mt-2 text-sm text-slate-300">{t.profile.personalHint}</p>
        <ProfileSettingsForm initialName={displayName} initialEmail={displayEmail} lang={lang} />
      </section>

      <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <h2 className="text-xl font-semibold text-white">{t.profile.myOrders}</h2>
        <div className="mt-4">
          <OrdersList />
        </div>
      </section>
    </div>
  );
}
