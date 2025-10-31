// Componenti icona personalizzati per sostituire lucide-react
// Ogni icona accetta opzionalmente className e lo unisce alla classe base "icon"
const Phone = ({ className }: { className?: string }) => (
  <span className={["icon", className].filter(Boolean).join(" ")}>📞</span>
);
const Mail = ({ className }: { className?: string }) => (
  <span className={["icon", className].filter(Boolean).join(" ")}>✉️</span>
);
const MapPin = ({ className }: { className?: string }) => (
  <span className={["icon", className].filter(Boolean).join(" ")}>📍</span>
);
const Clock = ({ className }: { className?: string }) => (
  <span className={["icon", className].filter(Boolean).join(" ")}>⏰</span>
);
const Sparkles = ({ className }: { className?: string }) => (
  <span className={["icon", className].filter(Boolean).join(" ")}>✨</span>
);
const CheckCircle2 = ({ className }: { className?: string }) => (
  <span className={["icon", className].filter(Boolean).join(" ")}>✅</span>
);
const Droplets = ({ className }: { className?: string }) => (
  <span className={["icon", className].filter(Boolean).join(" ")}>💧</span>
);
const Building2 = ({ className }: { className?: string }) => (
  <span className={["icon", className].filter(Boolean).join(" ")}>🏢</span>
);
const Factory = ({ className }: { className?: string }) => (
  <span className={["icon", className].filter(Boolean).join(" ")}>🏭</span>
);
const Trash2 = ({ className }: { className?: string }) => (
  <span className={["icon", className].filter(Boolean).join(" ")}>🗑️</span>
);
const Package = ({ className }: { className?: string }) => (
  <span className={["icon", className].filter(Boolean).join(" ")}>📦</span>
);
const Wind = ({ className }: { className?: string }) => (
  <span className={["icon", className].filter(Boolean).join(" ")}>💨</span>
);
const Flower2 = ({ className }: { className?: string }) => (
  <span className={["icon", className].filter(Boolean).join(" ")}>🌸</span>
);
const Bug = ({ className }: { className?: string }) => (
  <span className={["icon", className].filter(Boolean).join(" ")}>🐛</span>
);
const Rat = ({ className }: { className?: string }) => (
  <span className={["icon", className].filter(Boolean).join(" ")}>🐀</span>
);

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-3">
              <img 
                src="/images/LOGO PULITORINOHD.png" 
                alt="Logo Pulitorino SRLS" 
                className="h-32 object-contain"
              />
              <div>
                <p className="text-emerald-100 text-sm">Servizi di Pulizia Professionale a Torino</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 text-sm">
              <a href="tel:3447403012" className="flex items-center gap-2 hover:text-emerald-100 transition-colors">
                <Phone />
                <span className="font-medium">344 7403012</span>
              </a>
              <a href="tel:01106448142" className="flex items-center gap-2 hover:text-emerald-100 transition-colors">
                <Phone />
                <span className="font-medium">011 0644814</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-50 to-teal-50 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Il Partner Ideale per la Pulizia e l'Igiene
              </h2>
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                Giovane e dinamica azienda torinese specializzata in pulizia condominiale, industriale e movimentazione cassonetti.
                Offriamo servizi completi, puntuali e personalizzati per garantire ambienti sempre puliti, igienici e accoglienti.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#contact"
                  className="bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-emerald-700 transition-all transform hover:scale-105 shadow-lg"
                >
                  Richiedi Sopralluogo Gratuito
                </a>
                <a
                  href="#services"
                  className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-all border-2 border-emerald-600"
                >
                  I Nostri Servizi
                </a>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-2xl">
              <img 
                 src="/images/pulizia1.jpg" 
                 alt="Servizi di pulizia professionale" 
                 className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">I Nostri Servizi Principali</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Soluzioni professionali per ogni esigenza di pulizia e manutenzione
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Pulizia Condominiale */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all border border-gray-100 hover:border-emerald-200">
              <div className="mb-6 overflow-hidden rounded-lg h-48">
                <img 
                  src="/images/Sgombero-box.jpg" 
                  alt="Sgombero e Pulizia Condominiale" 
                  className="w-full h-full object-cover transition-transform hover:scale-105"
                />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Pulizia Condominiale e Sgomberi</h3>
              <p className="text-gray-600 leading-relaxed">
                Pulizia e manutenzione ordinaria di scale, pianerottoli, ingressi, cortili e aree comuni.
                Servizi di sgombero box e cantine. Manteniamo il tuo condominio sempre in perfetto stato.
              </p>
            </div>

            {/* Pulizia Industriale */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all border border-gray-100 hover:border-emerald-200">
              <div className="mb-6 overflow-hidden rounded-lg h-48">
                <img 
                  src="/images/giardinaggio1.webp" 
                  alt="Servizi di Giardinaggio" 
                  className="w-full h-full object-cover transition-transform hover:scale-105"
                />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Pulizia Industriale e Giardinaggio</h3>
              <p className="text-gray-600 leading-relaxed">
                Pulizia professionale di capannoni, magazzini, uffici e stabilimenti produttivi con macchinari e prodotti specifici. Servizi di giardinaggio e manutenzione aree verdi.
              </p>
            </div>

            {/* Movimentazione Cassonetti */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all border border-gray-100 hover:border-emerald-200">
              <div className="mb-6 overflow-hidden rounded-lg h-48">
                <img 
                  src="/images/bidone1.jpg" 
                  alt="Movimentazione Cassonetti" 
                  className="w-full h-full object-cover transition-transform hover:scale-105"
                />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Movimentazione Cassonetti</h3>
              <p className="text-gray-600 leading-relaxed">
                Gestione precisa della movimentazione dei cassonetti condominiali, assicurando un servizio regolare e senza disagi.
              </p>
            </div>

            {/* Lavaggio Cassonetti */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all border border-gray-100 hover:border-emerald-200">
              <div className="rounded-lg overflow-hidden mb-6">
                <img src="/images/lavbidoni.png" alt="Lavaggio Cassonetti" className="w-full h-48 object-cover transform hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Lavaggio Cassonetti</h3>
              <p className="text-gray-600 leading-relaxed">
                Lavaggio e sanificazione dei cassonetti, eliminando cattivi odori e garantendo il massimo livello di igiene.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Altri Servizi Professionali</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Il tuo partner per una gamma completa di interventi di pulizia e manutenzione
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { icon: Package, text: "Sgomberi di cantine, solai, box e appartamenti" },
              { icon: Wind, text: "Pulizia vetrate e infissi interni/esterni" },
              { icon: Sparkles, text: "Deceratura e ceratura marmi e pavimentazioni pregiate" },
              { icon: Flower2, text: "Giardinaggio e manutenzione aree verdi" },
              { icon: Bug, text: "Disinfestazione da insetti e parassiti" },
              { icon: Rat, text: "Derattizzazione sicura ed efficace" }
            ].map((service, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 flex items-start gap-4 hover:shadow-lg transition-all">
                <div className="bg-emerald-100 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="w-6 h-6 text-emerald-600"><service.icon /></span>
                </div>
                <p className="text-gray-700 font-medium pt-2">{service.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Perché Scegliere Pulitorino</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { title: "Professionalità", description: "Personale qualificato e macchinari all'avanguardia per ogni tipo di intervento" },
              { title: "Puntualità", description: "Rispettiamo orari e necessità dei clienti con un servizio sempre regolare" },
              { title: "Personalizzazione", description: "Soluzioni su misura per condomini, aziende e privati" }
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="w-8 h-8 text-emerald-600"><CheckCircle2 /></span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-emerald-600 to-teal-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Richiedi un Sopralluogo Gratuito</h2>
            <p className="text-xl text-emerald-100 mb-12 leading-relaxed">
              Vuoi conoscere la soluzione ideale per il tuo stabile, condominio o azienda?<br />
              Offriamo sopralluoghi gratuiti e senza impegno con preventivo chiaro e personalizzato.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-8">
                <h3 className="text-2xl font-bold mb-6">Contatti</h3>
                <div className="space-y-4 text-left">
                  <a href="tel:3447403012" className="flex items-center gap-3 hover:text-emerald-200 transition-colors">
                    <Phone className="w-5 h-5" />
                    <span className="text-lg">344 7403012</span>
                  </a>
                  <a href="tel:0110644814" className="flex items-center gap-3 hover:text-emerald-200 transition-colors">
                    <Phone className="w-5 h-5" />
                    <span className="text-lg">011 0644814</span>
                  </a>
                  <a href="mailto:info.pulitorinosrls@gmail.com" className="flex items-center gap-3 hover:text-emerald-200 transition-colors">
                    <Mail className="w-5 h-5" />
                    <span className="text-lg">info.pulitorinosrls@gmail.com</span>
                  </a>
                </div>
              </div>

              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-8">
                <h3 className="text-2xl font-bold mb-6">Sede e Orari</h3>
                <div className="space-y-4 text-left">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 flex-shrink-0 mt-1" />
                    <span className="text-lg">Via Scalenghe 4/c – Torino</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-lg font-medium">Lunedì – Venerdì</p>
                      <p className="text-emerald-100">9:00 – 13:00 / 14:00 – 18:00</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <a
                href="mailto:info.pulitorinosrls@gmail.com"
                className="inline-block bg-white text-emerald-600 px-10 py-4 rounded-lg font-bold text-lg hover:bg-emerald-50 transition-all transform hover:scale-105 shadow-lg"
              >
                Contattaci Ora
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-emerald-500" />
              <span className="font-bold text-white">Pulitorino SRLS</span>
            </div>
            <div className="text-center md:text-right">
              <p>P.IVA: 13288390019</p>
              <p className="text-sm mt-1">© 2024 Pulitorino SRLS. Tutti i diritti riservati.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
