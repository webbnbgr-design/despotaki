import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { 
  Scale, 
  Shield, 
  FileText, 
  MessageSquare, 
  Phone, 
  Mail, 
  MapPin, 
  Award, 
  ChevronRight,
  Menu,
  X,
  Gavel,
  BookOpen,
  Users
} from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Αρχική', href: '#home' },
    { name: 'Η Δικηγόρος', href: '#lawyer' },
    { name: 'Υπηρεσίες', href: '#services' },
    { name: 'Διαμεσολάβηση', href: '#mediation' },
    { name: 'Επικοινωνία', href: '#contact' },
  ];

  const services = [
    {
      title: 'Διαμεσολάβηση (Mediation)',
      description: 'Εξωδικαστική επίλυση αστικών και εμπορικών διαφορών με την εγκυρότητα της Διαπιστευμένης Διαμεσολαβήτριας.',
      icon: <Users className="w-8 h-8 text-brand-gold" />
    },
    {
      title: 'Υπερχρεωμένα Νοικοκυριά',
      description: 'Στρατηγική διαχείριση και ρυθμίσεις οφειλών για φυσικά πρόσωπα, με στόχο την προστασία της περιουσίας.',
      icon: <Shield className="w-8 h-8 text-brand-gold" />
    },
    {
      title: 'Αστικό & Εμπορικό Δίκαιο',
      description: 'Πλήρης δικαστική και εξώδικη εκπροσώπηση, σύνταξη συμβάσεων και νομική υποστήριξη επιχειρήσεων.',
      icon: <FileText className="w-8 h-8 text-brand-gold" />
    }
  ];

  return (
    <div className="min-h-screen bg-brand-paper">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <span className="text-xl md:text-2xl font-serif font-bold tracking-tight text-brand-navy">
              Δέσποινα Δεσποτάκη
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-brand-gold font-semibold">
              Δικηγόρος • Διαμεσολαβήτρια
            </span>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-brand-navy hover:text-brand-gold transition-colors tracking-wide luxury-underline"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-brand-navy"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col space-y-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-serif text-brand-navy border-b border-brand-paper pb-4"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute top-20 left-10 w-96 h-96 bg-brand-gold rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand-navy rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block text-brand-gold font-semibold tracking-widest uppercase text-sm mb-4"
            >
              Νομική Θωράκιση & Ακρίβεια
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl lg:text-8xl font-serif text-brand-navy leading-[1.1] mb-8"
            >
              Νομική θωράκιση και <br />
              <span className="italic text-brand-gold">εξωδικαστική</span> επίλυση.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-brand-charcoal/80 max-w-2xl leading-relaxed mb-10"
            >
              Στο δικηγορικό μας γραφείο στα Χανιά, συνδυάζουμε την άριστη γνώση της νομικής επιστήμης με τη σύγχρονη προσέγγιση της Διαμεσολάβησης.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a 
                href="#services" 
                className="bg-brand-navy text-white px-10 py-4 rounded-full font-medium hover:bg-brand-navy/90 transition-all shadow-lg hover:shadow-brand-navy/20 flex items-center justify-center gap-2 group"
              >
                Οι Υπηρεσίες μας
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#contact" 
                className="border border-brand-navy text-brand-navy px-10 py-4 rounded-full font-medium hover:bg-brand-navy hover:text-white transition-all flex items-center justify-center"
              >
                Επικοινωνήστε Μαζί μας
              </a>
            </motion.div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-brand-gold"
        >
          <div className="w-[1px] h-16 bg-gradient-to-b from-brand-gold to-transparent" />
        </motion.div>
      </section>

      {/* The Lawyer Section */}
      <section id="lawyer" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-[4/5] bg-brand-paper rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-navy/20 to-transparent flex items-center justify-center p-12">
                <div className="text-center">
                  <Scale className="w-24 h-24 text-brand-gold mx-auto mb-6 opacity-40" />
                  <p className="text-brand-navy/60 font-serif italic text-xl italic font-light">
                    "Η ορθή χρήση της γλώσσας και η βαθιά γνώση του νόμου είναι τα θεμέλια κάθε επιτυχημένης νομικής πράξης."
                  </p>
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6 p-8 bg-white/90 backdrop-blur-md rounded-2xl border border-brand-paper">
                <h3 className="text-2xl font-serif text-brand-navy mb-2">Δέσποινα Δεσποτάκη</h3>
                <p className="text-brand-gold font-medium text-sm tracking-widest uppercase">Δικηγόρος στα Χανιά</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-brand-gold font-semibold uppercase tracking-widest text-xs mb-4 block">Προφίλ</span>
              <h2 className="section-title">Η Δικηγόρος</h2>
              <div className="space-y-6 text-lg text-brand-charcoal/80 leading-relaxed">
                <p>
                  Με πολυετή εμπειρία στη μάχιμη δικηγορία και εξειδίκευση στο Αστικό Δίκαιο, η Δέσποινα Δεσποτάκη προσφέρει νομικές υπηρεσίες υψηλού επιπέδου με επίκεντρο τον άνθρωπο και τις ανάγκες του.
                </p>
                <p>
                  Το συγκριτικό πλεονέκτημα του γραφείου μας έγκειται στην <strong className="text-brand-navy">άριστη γνώση της νομικής επιστήμης και της ελληνικής γλώσσας</strong>. Αυτή η ακρίβεια επιτρέπει τη σύνταξη ορθών, νομικά θωρακισμένων δικογράφων και τη διεξαγωγή επιτυχημένων διαπραγματεύσεων.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-brand-paper p-3 rounded-xl">
                      <BookOpen className="w-6 h-6 text-brand-gold" />
                    </div>
                    <div>
                      <h4 className="font-serif text-xl text-brand-navy">Νομική Ακρίβεια</h4>
                      <p className="text-sm">Λεπτομερή σύνταξη και έλεγχος κάθε εγγράφου.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-brand-paper p-3 rounded-xl">
                      <Award className="w-6 h-6 text-brand-gold" />
                    </div>
                    <div>
                      <h4 className="font-serif text-xl text-brand-navy">Πιστοποίηση</h4>
                      <p className="text-sm">Διαπιστευμένη Διαμεσολαβήτρια.</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-brand-paper">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-brand-gold font-semibold uppercase tracking-widest text-xs mb-4 block">Εξειδίκευση</span>
            <h2 className="section-title">Τομείς Δραστηριότητας</h2>
            <p className="text-lg text-brand-charcoal/70">
              Προσφέρουμε εξειδικευμένες λύσεις σε σύνθετα νομικά ζητήματα, με έμφαση στην αποτελεσματικότητα και τη διασφάλιση των συμφερόντων σας.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card flex flex-col items-center text-center group"
              >
                <div className="mb-6 p-5 bg-white rounded-2xl shadow-sm text-brand-navy group-hover:scale-110 transition-transform duration-500">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-serif text-brand-navy mb-4">{service.title}</h3>
                <p className="text-brand-charcoal/70 leading-relaxed italic text-sm">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Awards */}
      <section className="py-20 border-y border-brand-gold/20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 opacity-80">
            <div className="flex items-center gap-4 group">
              <div className="p-4 bg-brand-gold/10 rounded-full group-hover:bg-brand-gold/20 transition-colors">
                <Award className="w-10 h-10 text-brand-gold" />
              </div>
              <div>
                <span className="text-2xl font-serif text-brand-navy block">Χρυσή Εταιρεία</span>
                <span className="text-[10px] uppercase tracking-widest text-brand-gold font-bold">Διάκριση Ποιότητας</span>
              </div>
            </div>
            <div className="w-px h-12 bg-brand-gold/20 hidden md:block" />
            <div className="text-center md:text-left">
              <span className="text-3xl font-serif text-brand-navy block italic">Άριστες Κριτικές</span>
              <span className="text-sm text-brand-charcoal/60">Κορυφαία επιλογή στα Χανιά βάσει αξιολογήσεων.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Mediation Detailed Section */}
      <section id="mediation" className="py-24">
        <div className="container mx-auto px-6">
          <div className="bg-brand-navy text-white rounded-[3rem] overflow-hidden shadow-2xl relative">
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
              <Gavel className="w-full h-full -rotate-12 translate-x-20 translate-y-20" />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 p-12 lg:p-24 relative z-10">
              <div className="lg:col-span-3">
                <span className="text-brand-gold font-semibold uppercase tracking-widest text-xs mb-4 block">Mediation</span>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-8 leading-tight">
                  Διαμεσολάβηση: <br />
                  <span className="text-brand-gold">Η εναλλακτική λύση</span>
                </h2>
                <div className="space-y-6 text-lg text-white/80 leading-relaxed">
                  <p>
                    Η Διαμεσολάβηση αποτελεί έναν σύγχρονο, γρήγορο και αξιόπιστο τρόπο επίλυσης διαφορών εκτός δικαστικών αιθουσών. Ως Διαπιστευμένη Διαμεσολαβήτρια, η Δέσποινα Δεσποτάκη καθοδηγεί τα μέρη στην εξεύρεση μιας κοινά αποδεκτής και συμφέρουσας λύσης.
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-medium">
                    <li className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-brand-gold" />
                      Εμπιστευτικότητα & Απόρρητο
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-brand-gold" />
                      Ταχύτητα Διαδικασίας
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-brand-gold" />
                      Μείωση Κόστους
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-brand-gold" />
                      Εκτελεστότητα Συμφωνίας
                    </li>
                  </ul>
                </div>
              </div>
              <div className="lg:col-span-2 flex items-center justify-center">
                <div className="text-center border border-brand-gold/30 p-10 rounded-3xl bg-white/5 backdrop-blur-md">
                  <MessageSquare className="w-16 h-16 text-brand-gold mx-auto mb-6" />
                  <h4 className="text-2xl font-serif mb-2">Συναινετική Επίλυση</h4>
                  <p className="text-white/60 text-sm italic font-light leading-relaxed">
                    «Στη διαμεσολάβηση, τα μέρη δεν είναι αντίπαλοι, αλλά συνεργάτες στην αναζήτηση της βέλτιστης λύσης.»
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-brand-gold font-semibold uppercase tracking-widest text-xs mb-4 block">Επικοινωνία</span>
              <h2 className="section-title">Στοιχεία Γραφείου</h2>
              <p className="text-lg text-brand-charcoal/70 mb-12 leading-relaxed">
                Είμαστε στη διάθεσή σας για οποιοδήποτε νομικό ζήτημα σας απασχολεί. Μπορείτε να επικοινωνήσετε μαζί μας τηλεφωνικά ή μέσω email για να προγραμματίσουμε μια συνάντηση στο γραφείο μας στα Χανιά.
              </p>

              <div className="space-y-8">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-brand-paper rounded-2xl flex items-center justify-center text-brand-navy group-hover:bg-brand-gold group-hover:text-white transition-all duration-300">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-brand-gold font-bold mb-1">Διεύθυνση</h4>
                    <p className="text-xl font-serif text-brand-navy">Ι. Σφακιανάκη 36Γ, Χανιά</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-brand-paper rounded-2xl flex items-center justify-center text-brand-navy group-hover:bg-brand-gold group-hover:text-white transition-all duration-300">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-brand-gold font-bold mb-1">Τηλέφωνο</h4>
                    <p className="text-xl font-serif text-brand-navy">697 811 0576</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-brand-paper rounded-2xl flex items-center justify-center text-brand-navy group-hover:bg-brand-gold group-hover:text-white transition-all duration-300">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-brand-gold font-bold mb-1">Email</h4>
                    <p className="text-xl font-serif text-brand-navy">ddesp@otenet.gr</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-brand-paper rounded-3xl p-1 lg:p-1"
            >
              <div className="w-full h-full min-h-[400px] bg-brand-navy/5 rounded-2xl relative overflow-hidden flex items-center justify-center border border-brand-gold/10">
                <div className="text-center p-8">
                  <MapPin size={64} className="text-brand-gold/30 mx-auto mb-6" />
                  <p className="text-brand-navy/60 font-serif text-lg">
                    Κεντρικό Γραφείο στα Χανιά <br />
                    <span className="text-sm italic">Ι. Σφακιανάκη 36Γ</span>
                  </p>
                </div>
                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-24 h-24 border-t-2 border-l-2 border-brand-gold/20 m-6" />
                <div className="absolute bottom-0 right-0 w-24 h-24 border-b-2 border-r-2 border-brand-gold/20 m-6" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-brand-paper">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <span className="text-xl font-serif font-bold text-brand-navy block">Δέσποινα Δεσποτάκη</span>
            <p className="text-xs text-brand-charcoal/50 uppercase tracking-widest mt-1">
              Δικηγόρος • Διαπιστευμένη Διαμεσολαβήτρια
            </p>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-xs text-brand-charcoal/40 font-medium">
              © {new Date().getFullYear()} • Όλα τα δικαιώματα διατηρούνται
            </p>
            <p className="text-[10px] text-brand-gold font-bold uppercase tracking-widest mt-2">
              Χανιά, Κρήτη
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
