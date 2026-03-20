import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/authOptions";
import { findUserByEmail } from "@/lib/users";
import ProfileForm from "@/app/profil/profile-form";

function formatDate(value: Date | string | undefined) {
  if (!value) return "N/A";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";
  return date.toLocaleString("fr-CA");
}

export default async function ProfilPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    redirect("/login");
  }

  const user = await findUserByEmail(session.user.email);

  return (
    <main className="sitePage">
      <header className="siteHeader">
        <h1>Mon profil</h1>
        <p>Informations du compte connecte</p>
        <Link href="/profil" className="headerProfileBtn active" aria-label="Profil">
          <Image src="/profil-icon.png" alt="Profil" className="navProfileIcon" width={32} height={32} />
        </Link>
        <nav className="topNav">
          <div className="topNavMain">
            <Link href="/">Accueil</Link>
            <Link href="/catalogue">Catalogue</Link>
            <Link href="/achat">Panier</Link>
            <Link href="/profil">Mon compte</Link>
            <Link href="/api/auth/signout">Deconnexion</Link>
          </div>
        </nav>
      </header>

      <section className="formWrap">
        <article className="card profileCard">
          <h2>Informations personnelles</h2>
          <p className="hint">
            Modifie ton nom, ton courriel et ton mot de passe. Pour changer le mot de passe, entre
            ton mot de passe actuel.
          </p>
          <div className="resumePanel">
            <p>
              <strong>Compte cree le :</strong> {formatDate(user?.createdAt)}
            </p>
          </div>
          <ProfileForm initialName={user?.name || ""} initialEmail={session.user.email} />
        </article>
      </section>
    </main>
  );
}
