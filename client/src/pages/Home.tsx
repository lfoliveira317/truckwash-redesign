import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Clock, Droplets, MapPin, ShieldCheck, Truck, Zap, Phone, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[800px] flex items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-truck-wash.jpg" 
            alt="Truck Wash Hero" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="container relative z-10 pt-20">
          <div className="max-w-3xl space-y-8 animate-in slide-in-from-left-10 duration-1000 fade-in">
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/50 px-4 py-1 text-sm font-mono tracking-wider uppercase backdrop-blur-sm">
                Professionel Lastbilvask
              </Badge>
              <div className="h-px w-20 bg-primary/50" />
            </div>
            
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.9] text-white tracking-tight">
              DANMARKS <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">HURTIGSTE</span> <br />
              <span className="text-primary">KVALITETSVASK</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-xl leading-relaxed font-light border-l-2 border-primary/50 pl-6">
              Vi har topmoderne vaskefaciliteter, der sikrer dig en yderst professionel lastbilvask med fokus på miljø og effektivitet.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="h-14 px-8 text-lg font-display font-bold tracking-wide bg-primary text-primary-foreground hover:bg-primary/90 rounded-sm shadow-[0_0_20px_rgba(var(--primary),0.3)] hover:shadow-[0_0_30px_rgba(var(--primary),0.5)] transition-all duration-300 group">
                BLIV MEDLEM
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-display font-bold tracking-wide border-white/20 text-white hover:bg-white/10 hover:border-white/40 rounded-sm backdrop-blur-sm">
                FIND VASKEHAL
              </Button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-12 border-t border-white/10 mt-12">
              <div className="space-y-1">
                <div className="text-3xl font-display font-bold text-white flex items-baseline gap-1">
                  5:45 <span className="text-sm text-muted-foreground font-normal">min</span>
                </div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Gns. Ventetid</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-display font-bold text-primary flex items-baseline gap-1">
                  94%
                </div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Vandgenanvendelse</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-display font-bold text-white flex items-baseline gap-1">
                  24/7
                </div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Selv Vask Åbent</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions Grid (Bento Box) */}
      <section className="py-20 bg-background relative z-20 -mt-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                title: "Bliv Medlem", 
                desc: "Opret dig som kunde på 30 sekunder. Ingen gebyr eller binding.",
                icon: ShieldCheck,
                action: "Opret Nu",
                color: "bg-blue-500/10 text-blue-500"
              },
              { 
                title: "Book Vask", 
                desc: "Book en vask med reference eller certifikat nemt og hurtigt.",
                icon: Clock,
                action: "Book Tid",
                color: "bg-primary/10 text-primary"
              },
              { 
                title: "Benyt Selv Vask", 
                desc: "Vask udenfor vores bemandede åbningstid ved at tilmelde dit køretøj.",
                icon: Droplets,
                action: "Læs Mere",
                color: "bg-cyan-500/10 text-cyan-500"
              },
              { 
                title: "Find Vaskehal", 
                desc: "Find den nærmeste Truck Wash vaskehal i hele Danmark.",
                icon: MapPin,
                action: "Se Kort",
                color: "bg-purple-500/10 text-purple-500"
              }
            ].map((item, i) => (
              <Card key={i} className="bg-card border-white/5 hover:border-primary/50 transition-all duration-300 group cursor-pointer overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardContent className="p-8 flex flex-col h-full justify-between relative z-10">
                  <div className="space-y-4">
                    <div className={cn("w-12 h-12 rounded-sm flex items-center justify-center mb-4", item.color)}>
                      <item.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-display font-bold text-white group-hover:text-primary transition-colors">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="mt-8 flex items-center text-sm font-bold text-white group-hover:translate-x-2 transition-transform duration-300">
                    {item.action} <ArrowRight className="ml-2 w-4 h-4 text-primary" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-secondary/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
        
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="space-y-4">
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/50 px-4 py-1 text-sm font-mono tracking-wider uppercase">
                Vores Services
              </Badge>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white">
                PREMIUM <span className="text-primary">BEHANDLING</span> <br />
                TIL DIT KØRETØJ
              </h2>
            </div>
            <p className="text-muted-foreground max-w-md text-right md:text-left">
              Vi tilbyder en række specialiserede services for at sikre, at dit køretøj ikke bare bliver rent, men også vedligeholdes optimalt.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="group relative h-[500px] rounded-sm overflow-hidden border border-white/10">
              <img 
                src="/images/service-undercarriage.jpg" 
                alt="Undervognsskyl" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90" />
              
              <div className="absolute bottom-0 left-0 w-full p-8 space-y-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="w-12 h-1 bg-primary mb-4" />
                <h3 className="text-3xl font-display font-bold text-white">UNDERVOGNSSKYL</h3>
                <p className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  Undervognsskyl er til dig, der vil gøre det bedste for at vedligeholde dit køretøj. Foregår med op til 3000 liter renset genbrugsvand.
                </p>
                <Button variant="link" className="text-primary p-0 h-auto font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                  Læs Mere <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Service 2 */}
            <div className="group relative h-[500px] rounded-sm overflow-hidden border border-white/10">
              <div className="absolute inset-0 bg-secondary" /> {/* Fallback if no image */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent mix-blend-overlay" />
              
              <div className="absolute inset-0 flex flex-col justify-center items-center p-8 text-center space-y-6 z-10">
                <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500">
                  <Zap className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-3xl font-display font-bold text-white">SPECIALSÆBE</h3>
                <p className="text-muted-foreground max-w-xs">
                  Til et meget beskidt køretøj tilbyder vi to-komponent ekstrem-sæbe, som fjerner alt bremsestøv og insekter.
                </p>
                <div className="pt-4">
                  <span className="text-xs font-mono text-primary border border-primary/30 px-3 py-1 rounded-full bg-primary/10">
                    AUTOMATISK DOSERING
                  </span>
                </div>
              </div>
            </div>

            {/* Service 3 */}
            <div className="group relative h-[500px] rounded-sm overflow-hidden border border-white/10">
              <div className="absolute inset-0 bg-black" />
              <div className="absolute inset-0 bg-[url('/images/eco-water-process.jpg')] bg-cover bg-center opacity-50 group-hover:opacity-30 transition-opacity duration-500" />
              
              <div className="absolute bottom-0 left-0 w-full p-8 space-y-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="w-12 h-1 bg-blue-500 mb-4" />
                <h3 className="text-3xl font-display font-bold text-white">SPOT FREE</h3>
                <p className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  Prøv vores spot free med 100% rent vand – fri for salt, kalk og mineraler. Det er den mest optimale afslutning.
                </p>
                <Button variant="link" className="text-blue-500 p-0 h-auto font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                  Læs Mere <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vehicle Types Section */}
      <section className="py-24 bg-background border-y border-white/5">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/50 px-4 py-1 text-sm font-mono tracking-wider uppercase">
              Alle Typer
            </Badge>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white">
              VI VASKER <span className="text-primary">ALLE KØRETØJER</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Uanset størrelsen på dit køretøj, har vi faciliteterne til at klare opgaven.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "Lastbil", "Modultog", "Trækker", "Sættevogn", 
              "Busser", "Tankvogne", "Kassevogn", "Autocamper"
            ].map((vehicle, i) => (
              <div key={i} className="group relative bg-card border border-white/10 p-8 rounded-sm hover:border-primary/50 transition-all duration-300 flex flex-col items-center justify-center gap-4 cursor-default">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Truck className="w-10 h-10 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                <span className="font-display font-bold text-lg text-white tracking-wide group-hover:text-primary transition-colors duration-300">{vehicle}</span>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="outline" className="border-white/10 hover:bg-white/5 text-muted-foreground hover:text-white">
              Se Alle Køretøjer <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Eco Section */}
      <section className="py-24 bg-black relative overflow-hidden">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full opacity-20" />
            <img 
              src="/images/eco-water-process.jpg" 
              alt="Eco Process" 
              className="relative rounded-sm border border-white/10 shadow-2xl z-10"
            />
            
            {/* Floating Stats Card */}
            <div className="absolute -bottom-8 -right-8 bg-card border border-white/10 p-6 rounded-sm shadow-xl z-20 max-w-xs hidden md:block">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                  <Droplets className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Miljøbesparelse</div>
                  <div className="font-bold text-white">Høj Effektivitet</div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span>Vandgenanvendelse</span>
                  <span className="text-green-500 font-bold">94%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 w-[94%]" />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/50 px-4 py-1 text-sm font-mono tracking-wider uppercase">
                Miljøvenlig Vask
              </Badge>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white leading-tight">
                VI PASSER PÅ <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">MILJØET</span> MENS VI VASKER
              </h2>
            </div>
            
            <p className="text-muted-foreground text-lg leading-relaxed">
              Vores moderne og miljøvenlige vaskehal byder mange forskellige lastbiler velkomne. Vi opsamler, udrenser og genanvender vandet for at minimere spild.
            </p>

            <div className="space-y-6 pt-4">
              {[
                { title: "Vi opsamler vandet", desc: "Alt spildevand opsamles i lukkede systemer." },
                { title: "Vi udrenser vandet", desc: "Avanceret filtrering fjerner olie, tungmetaller og snavs." },
                { title: "Vi genanvender vandet", desc: "Op til 94% af vandet bruges igen i næste vask." }
              ].map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-secondary border border-white/10 flex items-center justify-center text-sm font-bold text-primary">
                      {i + 1}
                    </div>
                    {i < 2 && <div className="w-px h-full bg-white/10 my-2" />}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">{step.title}</h4>
                    <p className="text-sm text-muted-foreground">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section id="locations" className="py-24 bg-background relative">
        <div className="absolute inset-0 bg-[url('/images/location-map-bg.jpg')] bg-cover bg-center opacity-20 mix-blend-screen pointer-events-none" />
        
        <div className="container relative z-10">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/50 px-4 py-1 text-sm font-mono tracking-wider uppercase">
              Find Os
            </Badge>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white">
              VORES <span className="text-primary">LOKATIONER</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Vi har vaskehaller strategisk placeret i hele Danmark, så du altid er tæt på en professionel vask.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { city: "Hvidovre", address: "Stamholmen 219, 2650 Hvidovre", hours: "08:00 - 16:00" },
              { city: "Taastrup", address: "Letland Alle 2, 2630 Taastrup", hours: "07:00 - 18:00" },
              { city: "Glostrup", address: "Fabriksparken 18, 2600 Glostrup", hours: "07:00 - 17:00" },
              { city: "Køge", address: "Centervej 4, 4600 Køge", hours: "07:00 - 17:00" },
              { city: "Aarhus C", address: "Østhavnsvej 35, 8000 Aarhus C", hours: "08:00 - 17:00" },
              { city: "Roskilde", address: "Industrivej 45, 4000 Roskilde", hours: "08:00 - 18:00" },
            ].map((loc, i) => (
              <Card key={i} className="bg-card/50 backdrop-blur-sm border-white/10 hover:border-primary/50 transition-all duration-300 group">
                <CardContent className="p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <h3 className="text-2xl font-display font-bold text-white group-hover:text-primary transition-colors">{loc.city}</h3>
                    <MapPin className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                      <span>{loc.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 shrink-0" />
                      <span>Man - Fre: {loc.hours}</span>
                    </div>
                    <div className="flex items-center gap-2 text-primary font-medium pt-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      Selv Vask - Åbent 24/7
                    </div>
                  </div>

                  <Button variant="outline" className="w-full mt-4 border-white/10 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300">
                    Naviger Hertil
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-secondary/20">
        <div className="container max-w-4xl">
          <div className="bg-card border border-white/10 rounded-sm p-8 md:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-3xl font-display font-bold text-white">KONTAKT OS</h3>
                  <p className="text-muted-foreground">
                    Har du spørgsmål eller ønsker du en firmaaftale? Udfyld formularen, så vender vi tilbage hurtigst muligt.
                  </p>
                </div>
                
                <div className="space-y-4 pt-4">
                  <div className="flex items-center gap-4 text-sm">
                    <div className="w-10 h-10 rounded-sm bg-background border border-white/10 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-muted-foreground">Ring til os</div>
                      <div className="font-bold text-white">(+45) 43 71 78 86</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="w-10 h-10 rounded-sm bg-background border border-white/10 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-muted-foreground">Send en mail</div>
                      <div className="font-bold text-white">cph@truckwash.dk</div>
                    </div>
                  </div>
                </div>
              </div>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Navn</label>
                  <input type="text" className="w-full bg-background border border-white/10 rounded-sm px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="Dit navn" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email</label>
                  <input type="email" className="w-full bg-background border border-white/10 rounded-sm px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="Din email" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Telefon</label>
                  <input type="tel" className="w-full bg-background border border-white/10 rounded-sm px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="Dit telefonnummer" />
                </div>
                <Button className="w-full font-display font-bold tracking-wide bg-primary text-primary-foreground hover:bg-primary/90 rounded-sm h-12 mt-2">
                  SEND BESKED
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-truck-wash.jpg')] bg-cover bg-center mix-blend-overlay opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70" />
        
        <div className="container relative z-10 text-center space-y-8">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-primary-foreground">
            KLAR TIL EN RENERE FLÅDE?
          </h2>
          <p className="text-primary-foreground/80 text-xl max-w-2xl mx-auto">
            Opret dig som kunde i dag og få adgang til Danmarks mest effektive lastbilvask. Ingen binding, ingen gebyrer.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Button size="lg" className="h-16 px-10 text-lg font-display font-bold bg-white text-primary hover:bg-white/90 shadow-xl">
              OPRET KONTO NU
            </Button>
            <Button size="lg" variant="outline" className="h-16 px-10 text-lg font-display font-bold border-white text-white hover:bg-white/20">
              KONTAKT OS
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
