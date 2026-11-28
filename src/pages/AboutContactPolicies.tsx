import React, { useState } from 'react';
import { Check, ChevronDown, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { RouteId } from '../types';
import { HERO_IMAGE } from '../data/catalog';

export const AboutPage: React.FC<{ onNavigate: (route: RouteId) => void }> = ({ onNavigate }) => {
  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 sm:py-14 pb-20 space-y-16">
      {/* Split Story */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4E53]">
            Our Story · Founded in Dhaka
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-[#2A2024] leading-tight">
            Crafted for the woman who wears heritage on her own terms.
          </h1>
          <p className="text-base text-[#5C4E53] leading-relaxed">
            Bindle was born in a sunlit Banani studio out of a frustration every Bangladeshi saree lover knows: between stiff starch-heavy daily cottons and prohibitively priced bridal silks, there was little designed for women aged 22–40 who wear sarees to offices, exhibitions, campus addas, and intimate dawaats.
          </p>
          <p className="text-base text-[#5C4E53] leading-relaxed">
            Working directly with 18 family-run looms in Pathrail (Tangail) and Sonargaon (Narayanganj), we co-develop softened 80-count cottons, breathable slub linens, and lightweight muslins—dyed in small batches of Berry, Dusty Rose, Ink Blue, and Forest Green.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="min-h-[44px] px-6 py-2.5 bg-[#733F50] text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px]"
          >
            Explore Current Looms
          </button>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/3] rounded-[4px] overflow-hidden border border-[#E3D9CB]">
            <img
              src={HERO_IMAGE}
              alt="Bindle Dhaka heritage courtyard campaign"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            eyebrow: '01 · Direct Weaver Partnerships',
            title: 'Fair loom wages, transparent margins',
            body: 'We pre-fund yarn and pay weavers upon completion in Tangail and Narayanganj, keeping retail prices honest between ৳1,500 and ৳3,500.',
          },
          {
            eyebrow: '02 · Climate-First Textiles',
            title: 'Designed for Dhaka humidity',
            body: 'Every cotton and linen batch is pre-softened without harsh chemical sizing so pleats settle quickly and breathe through summer and monsoon.',
          },
          {
            eyebrow: '03 · Zero-Pressure Wardrobe',
            title: 'Quiet colour, lasting borders',
            body: 'Instead of fleeting metallic prints, we weave muted antique gold zari selvedges that pair effortlessly with blouses you already own.',
          },
        ].map((v) => (
          <div key={v.title} className="p-6 bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] space-y-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#733F50]">
              {v.eyebrow}
            </p>
            <h2 className="font-editorial text-2xl text-[#2A2024]">{v.title}</h2>
            <p className="text-sm text-[#5C4E53] leading-relaxed">{v.body}</p>
          </div>
        ))}
      </section>

      {/* Timeline & Press */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-[#E3D9CB]">
        <div className="lg:col-span-7 space-y-5">
          <h2 className="font-editorial text-3xl text-[#2A2024]">Our Journey</h2>
          <div className="space-y-4">
            {[
              { year: '2023', note: 'First 40 Tangail cotton sarees dyed in Berry and Ink Blue from a two-table Dhaka studio.' },
              { year: '2024', note: 'Expanded to Sonargaon muslin & Narayanganj soft jamdani clusters with 64-district delivery.' },
              { year: '2025', note: 'Opened the Banani Road 11 appointment showroom and launched bilingual Bengali/English care guides.' },
              { year: '2026', note: 'Over 12,000 drapes delivered across Bangladesh with a 98% repeat customer satisfaction score.' },
            ].map((item) => (
              <div key={item.year} className="flex gap-4 pb-4 border-b border-[#E3D9CB]">
                <span className="font-editorial text-xl font-semibold text-[#733F50] tabular-nums shrink-0">
                  {item.year}
                </span>
                <p className="text-sm text-[#5C4E53] leading-relaxed">{item.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] p-6 space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4E53]">
            Studio Team &amp; Press
          </p>
          <h3 className="font-editorial text-2xl text-[#2A2024]">As Featured In</h3>
          <ul className="space-y-2.5 text-sm text-[#2A2024]">
            <li className="pb-2 border-b border-[#E3D9CB]">The Daily Star Lifestyle — “Young Dhaka’s Quiet Saree Revival”</li>
            <li className="pb-2 border-b border-[#E3D9CB]">ICE Today — “Everyday Handloom Under ৳3,500”</li>
            <li>Prothom Alo Naksha — “বাংলার তাঁতে সমসাময়িক রঙ”</li>
          </ul>
          <p className="text-xs text-[#5C4E53] pt-2">
            Founded by Samira Chowdhury (Textile Design) &amp; Nafisa Karim (Operations), Dhaka.
          </p>
        </div>
      </section>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const faqs = [
    {
      q: 'Does every Bindle saree include a blouse piece?',
      a: 'Yes. Every saree comes as 5.5 metres plus a coordinated 0.8-metre unstitched blouse piece (6.3m total).',
    },
    {
      q: 'How long does delivery take outside Dhaka?',
      a: 'Inside Dhaka takes 1–2 business days (৳70). All other 63 districts arrive in 3–5 business days (৳130). Orders above ৳2,500 qualify for free delivery.',
    },
    {
      q: 'Can I pay with Cash on Delivery or bKash?',
      a: 'Yes, we accept Cash on Delivery nationwide as well as bKash, Nagad, and Visa/Mastercard.',
    },
    {
      q: 'Can I visit the Banani studio to feel the fabrics?',
      a: 'Absolutely! Our Banani Road 11 studio welcomes walk-ins Saturday through Thursday, 10:00 AM to 8:00 PM.',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && phoneOrEmail.trim() && message.trim()) {
      setSent(true);
      setName('');
      setPhoneOrEmail('');
      setMessage('');
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 sm:py-14 pb-20 space-y-14">
      <div className="max-w-2xl space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4E53]">
          Dhaka Studio &amp; Concierge
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-[#2A2024]">
          Contact Us
        </h1>
        <p className="text-base text-[#5C4E53]">
          Need help picking a weave for Eid, gifting, or custom bridal trousseau inquiries? Write to us or drop by Banani.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form */}
        <div className="lg:col-span-7 bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] p-6 sm:p-8">
          <h2 className="font-editorial text-2xl text-[#2A2024] mb-4">Send a Studio Note</h2>
          {sent ? (
            <div className="p-5 bg-[#526B59]/10 border border-[#526B59]/30 rounded-[3px] flex items-center gap-3 text-sm text-[#526B59]">
              <Check className="w-5 h-5 shrink-0" />
              <span>Thank you! Our Banani stylist team will reply via WhatsApp or email within 2 studio hours.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-semibold text-[#2A2024] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-[#E3D9CB] rounded-[3px] text-sm focus:border-[#733F50] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-contact" className="block text-xs font-semibold text-[#2A2024] mb-1.5">
                    Phone (+880) or Email *
                  </label>
                  <input
                    id="c-contact"
                    type="text"
                    required
                    value={phoneOrEmail}
                    onChange={(e) => setPhoneOrEmail(e.target.value)}
                    placeholder="+880 1XXX-XXXXXX"
                    className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-[#E3D9CB] rounded-[3px] text-sm focus:border-[#733F50] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="c-msg" className="block text-xs font-semibold text-[#2A2024] mb-1.5">
                  Message *
                </label>
                <textarea
                  id="c-msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about the saree, occasion, or order number..."
                  className="w-full p-3.5 bg-white border border-[#E3D9CB] rounded-[3px] text-sm focus:border-[#733F50] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="min-h-[44px] px-6 py-2.5 bg-[#733F50] hover:bg-[#582939] text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px]"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Studio Info & Map Card */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] p-6 space-y-4">
            <h2 className="font-editorial text-2xl text-[#2A2024]">Banani Flagship Studio</h2>
            <div className="space-y-3 text-sm text-[#5C4E53]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#733F50] mt-0.5 shrink-0" />
                House 24, Road 11, Block F, Banani, Dhaka 1213 (2nd Floor above courtyard)
              </p>
              <p className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#733F50] shrink-0" />
                +880 1711-002450
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#733F50] shrink-0" />
                care@bindle.com.bd
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#733F50] shrink-0" />
                Saturday – Thursday · 10:00 AM – 8:00 PM
              </p>
            </div>
            <a
              href="https://wa.me/8801711002450"
              target="_blank"
              rel="noreferrer"
              className="w-full min-h-[44px] px-4 py-2.5 bg-[#526B59] text-white text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px] inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Architectural Banani Studio Map Visual */}
          <div className="bg-[#EFE6D8] border border-[#E3D9CB] rounded-[4px] p-5 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-[#2A2024]">
              <span>Banani Road 11 · Dhaka</span>
              <span className="text-[#314B70]">23.7937° N, 90.4066° E</span>
            </div>
            <div className="h-32 rounded-[3px] bg-[#FAF6F0] border border-[#E3D9CB] relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-x-0 top-1/2 h-3 bg-[#E3D9CB]/70 -translate-y-1/2" />
              <div className="absolute inset-y-0 left-1/3 w-3 bg-[#E3D9CB]/70" />
              <div className="relative z-10 px-3 py-1.5 bg-[#733F50] text-[#F5EFE6] text-xs font-semibold rounded-[3px] shadow-sm">
                Bindle Studio · House 24
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Accordion */}
      <section className="pt-4">
        <h2 className="font-editorial text-3xl text-[#2A2024] mb-5">Frequently Asked Questions</h2>
        <div className="divide-y divide-[#E3D9CB] border-y border-[#E3D9CB]">
          {faqs.map((faq, idx) => (
            <div key={faq.q}>
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                className="w-full py-4 flex items-center justify-between text-left text-base font-medium text-[#2A2024]"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === idx && (
                <p className="pb-4 text-sm text-[#5C4E53] leading-relaxed">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export const PoliciesPage: React.FC<{ initialSection?: string }> = ({ initialSection }) => {
  const sections = [
    {
      id: 'shipping',
      title: 'Shipping & 64-District Delivery',
      body: 'Orders placed before 2:00 PM are dispatched the same day from our Dhaka studio. Inside Dhaka Metro delivery arrives within 1–2 business days for a flat ৳70 fee. Nationwide delivery across all 64 districts arrives within 3–5 business days for ৳130. Orders totalling ৳2,500 or above ship completely free nationwide.',
    },
    {
      id: 'returns',
      title: '7-Day Easy Returns & Exchange',
      body: 'If a saree does not suit your shade or occasion, you may request an exchange or store credit within 7 days of delivery. Please keep the saree unwashed, unfolded from the stitched border, and with the original Bindle paper seal intact. Inside Dhaka pickup is ৳70; courier return from outside Dhaka is supported via Steadfast or RedX.',
    },
    {
      id: 'payment',
      title: 'Payment Methods (COD, bKash, Nagad & Cards)',
      body: 'We offer Cash on Delivery across all 64 districts with zero extra surcharge. You may also pay directly via bKash or Nagad Merchant (01711-002450) or Visa/Mastercard.',
    },
    {
      id: 'care',
      title: 'Fabric Care Guide',
      body: 'Tangail Cotton & Linen: Gentle cold hand wash separately on first wash; dry in shade and steam press while slightly damp. Muslin & Soft Jamdani: Dry clean recommended; store folded in unbleached cotton cloth away from direct sunlight. Silk Blends: Dry clean only.',
    },
    {
      id: 'privacy',
      title: 'Privacy Policy',
      body: 'Bindle collects only the contact and shipping details needed to deliver your sarees and share requested studio updates. We never sell or share customer phone numbers with third-party marketers.',
    },
    {
      id: 'terms',
      title: 'Terms of Service',
      body: 'Slight weave irregularities and subtle dye variations are natural hallmarks of authentic handloom craftsmanship. All listed prices are inclusive of VAT in Bangladeshi Taka (BDT).',
    },
  ];

  const [active, setActive] = useState(initialSection || 'shipping');

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 sm:py-14 pb-20">
      <div className="max-w-2xl mb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4E53]">
          Customer Transparency
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-[#2A2024] mt-1">
          Policies &amp; Care Guide
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] p-4 space-y-1">
          {sections.map((sec) => (
            <a
              key={sec.id}
              href={`#policy-${sec.id}`}
              onClick={() => setActive(sec.id)}
              className={`block px-3 py-2 rounded-[3px] text-sm transition-colors ${
                active === sec.id
                  ? 'bg-[#733F50] text-[#F5EFE6] font-medium'
                  : 'text-[#2A2024] hover:bg-white'
              }`}
            >
              {sec.title}
            </a>
          ))}
        </aside>

        <div className="lg:col-span-8 space-y-8">
          {sections.map((sec) => (
            <section
              key={sec.id}
              id={`policy-${sec.id}`}
              className="p-6 sm:p-8 bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] space-y-3"
            >
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#2A2024]">{sec.title}</h2>
              <p className="text-base text-[#5C4E53] leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};
