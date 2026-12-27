# Konto og deling i drift

Kontoer og delingslenker bruker Supabase. Nettstedet må publiseres på HTTPS; `file://` støtter ikke innlogging. Supabase sin publishable key i `supabase-config.js` er beregnet på klientbruk. Ikke legg service-role-nøkler eller Google-klienthemmeligheter i nettstedets filer.

## Supabase-oppsett

1. Kontroller at `supabase-config.js` peker på riktig Supabase-prosjekt og inneholder prosjektets URL og publishable key.
2. Kjør hele `supabase/schema.sql` én gang i prosjektets SQL Editor. Dette oppretter tabellene, RLS-reglene og funksjonene for deling og kontosletting.
3. I **Authentication → URL Configuration**, sett **Site URL** til nettstedets HTTPS-adresse og legg til samme adresse (inkludert eventuell undermappe) som tillatt redirect-URL.
4. I **Authentication → Providers**, aktiver e-post/passord. Bestem om e-postbekreftelse skal kreves, og konfigurer en verifisert SMTP-leverandør før reell lansering.
5. For Google-innlogging: aktiver Google-provider, registrer Supabase sin callback-URL (`https://<prosjekt>.supabase.co/auth/v1/callback`) som autorisert redirect-URI i Google Cloud, og legg OAuth-klient-ID og -hemmelighet inn i Supabase. Ikke legg hemmeligheten i klientkoden.
6. Publiser siden på HTTPS. Test kontoopprettelse og bekreftelse, innlogging/utlogging, passordtilbakestilling, lagring, deling i et privat nettleservindu, tilbakekalling og kontosletting.

Delingslenker bruker tilfeldige 256-bits tokens; bare SHA-256-hashen lagres i databasen. Lenken viser resultatoppsummeringen uten e-post eller fritekstsvar, og utløper etter 30 dager. Delingsfunksjonen krever at databasefunksjonen i `supabase/schema.sql` er installert.
