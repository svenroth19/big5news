export default function Impressum() {
  return (
    <main className="max-w-[800px] mx-auto px-5 py-10 text-[#1E293B]">
      <h1 className="text-2xl font-bold mb-8">Impressum</h1>

      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-2">Big5News</h2>
        <p className="text-sm text-[#64748B]">
          <strong>Projektverantwortliche</strong><br />
          Sven Roth<br />
          Benjamin ten Busch<br />
        </p>
        <p className="text-sm text-[#64748B] mt-2">
          <strong>Betreuer / Lerncoach</strong><br />
          Yvo Hofer<br />
          ICT-LearnFactory AG, Deisswil
        </p>
      </section>

      <hr className="border-[#E2E8F0] my-6" />

      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-2">Zweck und Nutzung</h2>
        <p className="text-sm text-[#64748B]">
          Diese Website wurde im Rahmen des Moduls 294 an der ICT-LearnFactory AG als
          Schulprojekt erstellt. Sie dient ausschliesslich zu Lern und Demonstrationszwecken
          und ist nicht für den kommerziellen Einsatz bestimmt. Die Nutzung ist rein privat.
        </p>
      </section>

      <hr className="border-[#E2E8F0] my-6" />

      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-2">Datenquellen</h2>
        <p className="text-sm text-[#64748B]">
          Die sportlichen Daten werden über die externe API <strong>API-Football</strong> (api-football.com) bezogen.
          Highlight-Links führen zu Inhalten auf YouTube.
        </p>
      </section>

      <hr className="border-[#E2E8F0] my-6" />

      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-2">Haftungsausschluss</h2>
        <p className="text-sm text-[#64748B]">
          Da es sich um ein Schulprojekt handelt, übernimmt der Projektverantwortliche keine
          Gewähr für die Richtigkeit oder Aktualität der Inhalte. Prognosen sind rein
          rechnerische Schätzungen und keine Grundlage für Wettentscheide.
        </p>
      </section>

      <hr className="border-[#E2E8F0] my-6" />

      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-2">Urheberrecht</h2>
        <p className="text-sm text-[#64748B]">
          Alle selbst erstellten Inhalte sind urheberrechtlich geschützt. Vereins- und
          Ligalogos sind Eigentum der jeweiligen Rechteinhaber und werden ausschliesslich
          zu nicht-kommerziellen Informationszwecken verwendet.
        </p>
      </section>

      <p className="text-xs text-[#94A3B8] text-center mt-8">
        Big5News © 2026 – Schulprojekt Modul 294, ICT-LearnFactory AG
      </p>
    </main>
  );
}