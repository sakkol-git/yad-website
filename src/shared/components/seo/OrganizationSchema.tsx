export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["Organization", "NGO", "NonProfitOrganization"],
    "@id": "https://yadkh.org/#organization",
    name: "Youth Advancement for Development Organization",
    alternateName: ["YAD Cambodia", "YAD"],
    url: "https://yadkh.org",
    logo: {
      "@type": "ImageObject",
      url: "https://yadkh.org/assets/images/yad_logo.png",
      width: 512,
      height: 512,
    },
    image: "https://yadkh.org/assets/images/yad_logo.png",
    description:
      "Youth Advancement for Development (YAD) is a Cambodian NGO empowering youth to lead tomorrow through education, digital innovation, dormitory programs, and community development.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Phnom Penh",
      addressCountry: "KH",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+855-99-332-289",
        contactType: "customer support",
        email: "jc.acekh@gmail.com",
        availableLanguage: ["English", "Khmer"],
      },
    ],
    sameAs: [
      "https://www.facebook.com/profile.php?id=61571829685466",
      "https://t.me/Youthadvancementfordevelopment",
    ],
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Cambodia",
    },
    knowsAbout: ["Youth Empowerment", "Digital Innovation", "Education", "Community Development"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Programs and Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Dormitory and Youth Training Program",
            url: "https://yadkh.org/programs/dytp",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Empowering Youth Through Digital Innovation & IT Literacy/Skills",
            url: "https://yadkh.org/programs/digital-literacy",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Community Children & Youth Education and Enrichment Initiative",
            url: "https://yadkh.org/programs/community-education",
          },
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
