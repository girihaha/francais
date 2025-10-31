import { useState } from 'react';
import { Send } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSealed, setIsSealed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSealed(true);
      setTimeout(() => {
        setFormData({ name: '', email: '', message: '' });
        setIsSealed(false);
      }, 2000);
    }, 1500);
  };

  return (
    <section className="py-24 bg-gradient-to-br from-deep-brown via-warm-brown to-[#2d1f14] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-serif text-ivory mb-4">
            Écrivez-nous
          </h2>
          <div className="w-32 h-px bg-gold mx-auto mb-8"></div>
          <p className="text-ivory/70 text-lg tracking-wide">
            Partagez votre message avec nous
          </p>
        </div>

        <div className="relative">
          <div className={`bg-beige p-12 shadow-2xl relative transition-all duration-1000 ${isSealed ? 'scale-95 opacity-50' : 'scale-100 opacity-100'}`}>
            <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-gold/10 to-transparent"></div>
            <div className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-t from-gold/10 to-transparent"></div>

            <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-gold/30"></div>
            <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-gold/30"></div>
            <div className="absolute bottom-8 left-8 w-16 h-16 border-b-2 border-l-2 border-gold/30"></div>
            <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-gold/30"></div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="text-right text-sm text-warm-brown/50 font-serif mb-8">
                Paris, {new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
              </div>

              <div>
                <label className="block text-sm text-warm-brown/70 mb-2 tracking-widest">
                  VOTRE NOM
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-transparent border-b-2 border-gold/30 focus:border-gold outline-none py-3 text-warm-brown font-serif text-lg transition-colors"
                  placeholder="Jean Dupont"
                />
              </div>

              <div>
                <label className="block text-sm text-warm-brown/70 mb-2 tracking-widest">
                  VOTRE EMAIL
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-transparent border-b-2 border-gold/30 focus:border-gold outline-none py-3 text-warm-brown font-serif text-lg transition-colors"
                  placeholder="jean.dupont@example.com"
                />
              </div>

              <div>
                <label className="block text-sm text-warm-brown/70 mb-2 tracking-widest">
                  VOTRE MESSAGE
                </label>
                <textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={6}
                  className="w-full bg-transparent border-2 border-gold/30 focus:border-gold outline-none p-4 text-warm-brown font-serif text-lg transition-colors resize-none"
                  placeholder="Cher Maison de Luxe..."
                  style={{ lineHeight: '1.8' }}
                />
              </div>

              <div className="text-right pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-3 bg-warm-brown text-ivory px-10 py-4 hover:bg-warm-brown/90 transition-all duration-300 group disabled:opacity-50 border border-gold/30"
                >
                  <span className="text-sm tracking-widest">
                    {isSubmitting ? 'ENVOI EN COURS...' : 'ENVOYER'}
                  </span>
                  <Send className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>

              <div className="text-center text-warm-brown/60 font-serif italic text-sm pt-4 border-t border-gold/20">
                Avec nos plus sincères salutations
              </div>
            </form>
          </div>

          {isSealed && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="animate-scaleIn">
                <div className="w-24 h-24 rounded-full bg-gold relative shadow-2xl">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-warm-brown text-2xl font-serif">M</div>
                  </div>
                  <div className="absolute inset-0 rounded-full border-4 border-gold animate-ping"></div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-12 text-center">
          <p className="text-ivory/50 text-sm tracking-wide mb-2">
            MAISON DE LUXE
          </p>
          <p className="text-ivory/40 text-xs tracking-widest">
            123 RUE SAINT-HONORÉ, 75001 PARIS
          </p>
        </div>
      </div>
    </section>
  );
}
