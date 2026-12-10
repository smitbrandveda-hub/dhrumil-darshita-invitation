/*
  QUICK EDIT FILE
  Replace the placeholder photo file at assets/couple.jpg with your own couple photo.
  Change event times and private venue details only after confirming them with the family.
  Do not add guest phone numbers, individual names or private addresses to this public file.
*/
window.WEDDING_CONFIG = {
  groom: "Dhrumil",
  bride: "Darshita",
  weddingDate: "2027-01-20T12:00:00+05:30",
  displayDate: "16–20 January 2027",
  generalVenue: "Karan Party Lawns, New 150 Feet Ring Road, Rajkot, Gujarat",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Karan+Party+Lawns+New+150+Feet+Ring+Road+Rajkot+Gujarat+India",
  // Add an organiser's WhatsApp number with country code digits only, e.g. 919876543210.
  // Leave blank until confirmed; RSVP then asks guests to reply to the person who sent the invite.
  rsvpWhatsAppNumber: "",
  groups: {
    family: {
      title: "A celebration with family",
      subtitle: "You are invited to share in our wedding celebrations.",
      events: ["lagan", "mehendi", "dandiya", "haldi-pooja", "haldi", "night-celebration", "janmang", "wedding"],
      showWeddingVenue: true
    },
    mehendi: {
      title: "An intimate Mehendi celebration",
      subtitle: "A little colour, a lot of love, and memories to cherish.",
      events: ["mehendi"],
      showWeddingVenue: false
    },
    dandiya: {
      title: "Dandiya & Sanji na Geet",
      subtitle: "Join us for an evening filled with music, dance and togetherness.",
      events: ["dandiya"],
      showWeddingVenue: false
    },
    haldi: {
      title: "Haldi & wedding festivities",
      subtitle: "Come celebrate the colours, rituals and joy of our wedding.",
      events: ["haldi-pooja", "haldi", "night-celebration"],
      showWeddingVenue: false
    },
    wedding: {
      title: "The Wedding Day",
      subtitle: "We would be honoured to have you with us on our special day.",
      events: ["janmang", "wedding"],
      showWeddingVenue: true
    }
  },
  events: [
    { id:"lagan", day:"16", month:"JAN", year:"2027", title:"Lagan Avkar", gujarati:"લગ્ન આવકાર", description:"The wedding celebrations begin with blessings and the traditional Lagan Avkar.", time:"Details to be shared personally", venue:"Details shared with invited family members" },
    { id:"mehendi", day:"17", month:"JAN", year:"2027", title:"Mehendi Celebration", gujarati:"મહેંદી", description:"An intimate gathering filled with colour, music and joyful moments.", time:"Time to be confirmed", venue:"At our residence · Address shared with invited guests" },
    { id:"dandiya", day:"18", month:"JAN", year:"2027", title:"Dandiya & Sanji na Geet", gujarati:"ડાંડીયા અને સાંજીનાં ગીત", description:"An evening of traditional songs, dandiya and celebration with the bride's family.", time:"Time to be confirmed", venue:"Darshita's residence · Address shared with invited guests" },
    { id:"haldi-pooja", day:"19", month:"JAN", year:"2027", title:"Ganesh ni Lapsi Pooja", gujarati:"ગણેશની લાપસી પૂજા", description:"Seeking divine blessings as we begin the auspicious wedding rituals.", time:"Time to be confirmed", venue:"Family residence · Details shared with invited guests" },
    { id:"haldi", day:"19", month:"JAN", year:"2027", title:"Haldi Ceremony", gujarati:"હળદી", description:"A joyful yellow-themed celebration with family and loved ones.", time:"Time to be confirmed", venue:"Family residence · Details shared with invited guests" },
    { id:"night-celebration", day:"19", month:"JAN", year:"2027", title:"Dandiya, Disco Night & Dinner", gujarati:"ડાંડીયા, ડિસ્કો નાઈટ અને જમણવાર", description:"An evening of music, dancing, celebration and dinner.", time:"Time to be confirmed", venue:"Venue details shared with invited guests" },
    { id:"janmang", day:"20", month:"JAN", year:"2027", title:"Jamanvar & Jaan Prasthan", gujarati:"જમણવાર અને જાન પ્રસ્થાન", description:"We gather for lunch before the wedding procession sets off for the venue.", time:"Time to be confirmed", venue:"Lunch at family residence · Further details to be shared" },
    { id:"wedding", day:"20", month:"JAN", year:"2027", title:"Wedding Celebration", gujarati:"શુભ લગ્ન", description:"With the blessings of our families, we invite you to celebrate the wedding of Dhrumil and Darshita.", time:"Wedding timing to be confirmed", venue:"Karan Party Lawns, New 150 Feet Ring Road, Rajkot, Gujarat" }
  ]
};
