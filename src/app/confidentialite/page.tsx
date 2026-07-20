import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { Header } from "@/components/public/header";
import { Footer } from "@/components/public/footer";
import { PageHero } from "@/components/public/page-hero";

export const metadata: Metadata = buildMetadata({
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité de La cuisine à partager de Marjorie : données collectées, finalités, durée de conservation et vos droits (RGPD).",
  path: "/confidentialite",
  noindex: true,
});

export default function ConfidentialitePage() {
  const { contact, legal } = siteConfig;
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHero
          eyebrow="Vos données"
          title="Politique de confidentialité"
          intro="Voici, en toute transparence, comment vos données sont traitées et protégées."
        />
        <section className="bg-paper pb-24 pt-4 lg:pb-32">
          <div className="container-narrow space-y-10 text-stone-600">
            <p className="text-sm text-stone-400">Dernière mise à jour : juillet 2026.</p>

            <div>
              <h2 className="font-display text-2xl text-ink">Responsable du traitement</h2>
              <p className="mt-3 leading-relaxed">
                {legal.publisher} ({legal.brand}), {contact.city}, Belgique. Contact :{" "}
                <a
                  href={`mailto:${legal.dpoEmail}`}
                  className="font-medium text-brown-700 underline-offset-4 hover:underline"
                >
                  {legal.dpoEmail}
                </a>
                .
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-ink">Données collectées via le site</h2>
              <p className="mt-3 leading-relaxed">
                Via le formulaire de contact, nous collectons uniquement les informations que vous
                nous transmettez : nom et prénom, email, téléphone (facultatif), nombre de
                participants (facultatif), la nature de votre demande et le contenu de votre
                message. Aucune donnée n&apos;est collectée à votre insu.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-ink">Réservations en ligne</h2>
              <p className="mt-3 leading-relaxed">
                Les réservations d&apos;ateliers et de stages s&apos;effectuent sur la boutique du
                site principal ({siteConfig.mainSite.label}), qui dispose de sa propre politique de
                confidentialité et de ses propres conditions. Ce site vitrine ne traite aucune
                donnée de paiement.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-ink">Finalités &amp; base légale</h2>
              <p className="mt-3 leading-relaxed">
                Les données du formulaire servent exclusivement à répondre à votre demande
                (question sur un atelier, stage, teambuilding, location, bon cadeau). La base
                légale est votre consentement et l&apos;exécution de mesures précontractuelles
                prises à votre demande.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-ink">Destinataires</h2>
              <p className="mt-3 leading-relaxed">
                Vos données sont destinées à la seule {legal.publisher}. L&apos;acheminement des
                emails est assuré par notre sous-traitant Resend (service d&apos;envoi
                transactionnel), qui agit pour notre compte et ne réutilise pas vos données.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-ink">Durée de conservation</h2>
              <p className="mt-3 leading-relaxed">
                Les données du formulaire sont conservées le temps nécessaire au traitement de
                votre demande, puis archivées jusqu&apos;à 3 ans après notre dernier contact avant
                suppression.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-ink">Vos droits</h2>
              <p className="mt-3 leading-relaxed">
                Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de rectification,
                d&apos;effacement, d&apos;opposition, de limitation et de portabilité de vos
                données. Pour les exercer, écrivez à{" "}
                <a
                  href={`mailto:${legal.dpoEmail}`}
                  className="font-medium text-brown-700 underline-offset-4 hover:underline"
                >
                  {legal.dpoEmail}
                </a>
                . Vous pouvez également introduire une réclamation auprès de l&apos;Autorité de
                protection des données belge (www.autoriteprotectiondonnees.be).
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-ink">Cookies</h2>
              <p className="mt-3 leading-relaxed">
                Ce site n&apos;utilise aucun cookie de suivi ni de publicité. Aucun bandeau cookies
                n&apos;est donc nécessaire. Si une mesure d&apos;audience était ajoutée, elle le
                serait via une solution respectueuse de la vie privée et sans cookie.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-ink">Sécurité &amp; hébergement</h2>
              <p className="mt-3 leading-relaxed">
                Le site est hébergé par {legal.host.name} et servi exclusivement en HTTPS. Des
                en-têtes de sécurité (CSP, HSTS, etc.) sont en place pour protéger la transmission
                de vos données.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
