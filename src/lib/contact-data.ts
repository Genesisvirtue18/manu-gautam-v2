export type ClinicLocation = {
  name: string;
  area: string;
  cityLine: string;
  mapsUrl: string;
};

export const clinics: ClinicLocation[] = [
  {
    name: "D-8, D Block, Sector 20",
    area: "Noida, Uttar Pradesh 201301",
    cityLine: "India",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=D-8%2C%20D%20Block%2C%20Sector%2020%2C%20Noida%2C%20Uttar%20Pradesh%20201301",
  },
  {
    name: "Metro Station, Dharamshila Rd, near Ashok Nagar",
    area: "Vasundhara Enclave, New Delhi",
    cityLine: "Delhi 110096, India",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Metro%20Station%2C%20Dharamshila%20Rd%2C%20near%20Ashok%20Nagar%2C%20Vasundhara%20Enclave%2C%20New%20Delhi%2C%20Delhi%20110096",
  },
];

export const contactInfo = {
  primaryPhone: "+91 9769761602",
  secondaryPhone: "+91 9960637033",
  primaryPhoneHref: "tel:+919769761602",
  secondaryPhoneHref: "tel:+919960637033",
  whatsappHref:
    "https://wa.me/919769761602?text=Hello%20Dr.%20Manu%20Gautam%27s%20clinic%2C%20I%20would%20like%20to%20book%20a%20consultation.",
  email: "dr.manugautam@gmail.com",
  socialLinks: {
    facebook: "https://www.facebook.com/drmanugautamortho/",
    youtube: "https://www.youtube.com/@DrManuGautam/videos",
    instagram: "https://www.instagram.com/drmanugautam/",
  },
  consultationHours: {
    weekdays: "Monday - Saturday",
    morning: "10 AM - 2 PM",
    evening: "5 PM - 8 PM",
    sunday: "Closed",
  },
  clinicSummary:
    "D-8, D Block, Sector 20, Noida, Uttar Pradesh 201301 and Metro Station, Dharamshila Rd, near Ashok Nagar, Vasundhara Enclave, New Delhi, Delhi 110096",
};
