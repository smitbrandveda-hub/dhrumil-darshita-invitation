/*
  Public wedding-site configuration.
  Never add guest names, private codes, phone numbers or allocation data here.
*/
window.WEDDING_CONFIG = {
  groom: "Dhrumil",
  bride: "Darshita",
  weddingDate: "2027-01-20T12:00:00+05:30",
  displayDate: "16–20 January 2027",
  generalVenue: "Karan Party Plot, New 150 Feet Ring Road, Kalawad Road, near Katariya Chowkdi, Rajkot, Gujarat",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Karan+Party+Plot+New+150+Feet+Ring+Road+Kalawad+Road+Katariya+Chowkdi+Rajkot+Gujarat+India",
  lookupEndpoint: "https://script.google.com/macros/s/AKfycbwlqsfYKlKAk51uaM5D70Rma6VqpH3-6advgYUAj027o4MHqHIczLGyzCJnjmjOXbtR/exec",
  allocationGroups: {
    lagan: {
      title: "Lagan Avetiyarea",
      titleGu: "લગ્ન આવકાર",
      events: ["lagan"]
    },
    ganeshLapsi: {
      title: "Ganesh Ni Lapsi",
      titleGu: "ગણેશ લાપસી",
      events: ["mandap-muhurat", "ganesh-lapsi"]
    },
    dandiyaras: {
      title: "Dandiyaras",
      titleGu: "દાંડિયારાસ",
      events: ["raas-ni-ramzat", "swaruchi-bhojan"]
    },
    jaan: {
      title: "Jaan",
      titleGu: "જાન",
      events: ["jaan-prasthan", "hast-melap"]
    }
  },
  events: [
    {
      id: "lagan",
      day: "16",
      title: "Lagan Avetiyarea",
      titleGu: "લગ્ન આવકાર",
      description: "The wedding celebrations begin with the traditional Lagan Avetiyarea.",
      descriptionGu: "લગ્નોત્સવની શરૂઆતના આ શુભ પ્રસંગે આપ સહપરિવાર પધારી આશીર્વાદ આપશો.",
      time: "Time to be shared by the family",
      timeGu: "સમય પરિવાર તરફથી જણાવવામાં આવશે",
      venue: "Location details will be shared personally.",
      venueGu: "સ્થળની વિગતો આમંત્રિત મહેમાનોને અલગથી જણાવવામાં આવશે.",
      artLabel: "THE FIRST FAMILY BLESSINGS",
      artLabelGu: "પરિવારના પ્રથમ આશીર્વાદ"
    },
    {
      id: "mandap-muhurat",
      day: "19",
      title: "Mandap Muhurat",
      titleGu: "મંડપ મુહૂર્ત",
      description: "An auspicious beginning to the wedding rituals, with the blessings of our elders.",
      descriptionGu: "વડીલોના આશીર્વાદ સાથે લગ્નવિધિની શુભ શરૂઆત.",
      time: "9:15 AM",
      timeGu: "સવારે ૯:૧૫ કલાકે",
      venue: "As mentioned in the family invitation.",
      venueGu: "કુટુંબના આમંત્રણમાં દર્શાવ્યા મુજબ.",
      artLabel: "AN AUSPICIOUS BEGINNING",
      artLabelGu: "શુભ શરૂઆત"
    },
    {
      id: "ganesh-lapsi",
      day: "19",
      title: "Ganesh Ni Lapsi",
      titleGu: "ગણેશ લાપસી",
      description: "A traditional ceremony seeking the blessings of Lord Ganesha.",
      descriptionGu: "શ્રી ગણેશજીના આશીર્વાદ સાથેનો પરંપરાગત શુભ પ્રસંગ.",
      time: "11:30 AM",
      timeGu: "બપોરે ૧૧:૩૦ કલાકે",
      venue: "As mentioned in the family invitation.",
      venueGu: "કુટુંબના આમંત્રણમાં દર્શાવ્યા મુજબ.",
      artLabel: "SEEKING DIVINE BLESSINGS",
      artLabelGu: "દિવ્ય આશીર્વાદની પ્રાર્થના"
    },
    {
      id: "raas-ni-ramzat",
      day: "19",
      title: "Raas Ni Ramzat",
      titleGu: "રાસની રમઝટ",
      description: "An evening of traditional raas, music and celebration.",
      descriptionGu: "પરંપરાગત રાસ, સંગીત અને આનંદથી ભરેલી સાંજ.",
      time: "6:30 PM",
      timeGu: "સાંજે ૬:૩૦ કલાકે",
      venue: "As mentioned in the family invitation.",
      venueGu: "કુટુંબના આમંત્રણમાં દર્શાવ્યા મુજબ.",
      artLabel: "AN EVENING OF TRADITION",
      artLabelGu: "પરંપરાની રંગતભરી સાંજ"
    },
    {
      id: "swaruchi-bhojan",
      day: "19",
      title: "Swaruchi Bhojan",
      titleGu: "સ્વરુચિ ભોજન",
      description: "We look forward to sharing a meal and celebrating together.",
      descriptionGu: "આપ સહુ સાથે સ્નેહભર્યા ભોજનનો આનંદ માણવા આતુર છીએ.",
      time: "7:30 PM",
      timeGu: "સાંજે ૭:૩૦ કલાકે",
      venue: "Karan Party Plot, New 150 Feet Ring Road, Rajkot, Gujarat.",
      venueGu: "કરણ પાર્ટી પ્લોટ, ન્યુ ૧૫૦ ફૂટ રીંગ રોડ, રાજકોટ.",
      artLabel: "A MEAL TO SHARE",
      artLabelGu: "સ્નેહભર્યું ભોજન",
      map: true
    },
    {
      id: "jaan-prasthan",
      day: "20",
      title: "Jaan Prasthan",
      titleGu: "જાન પ્રસ્થાન",
      description: "The wedding procession departs for the auspicious wedding ceremony.",
      descriptionGu: "શુભ લગ્ન પ્રસંગ માટે જાન પ્રસ્થાન કરશે.",
      time: "3:30 PM",
      timeGu: "બપોરે ૩:૩૦ કલાકે",
      venue: "Departure details will be shared personally.",
      venueGu: "પ્રસ્થાનના સ્થળની વિગતો અલગથી જણાવવામાં આવશે.",
      artLabel: "THE WEDDING PROCESSION",
      artLabelGu: "લગ્નની જાન"
    },
    {
      id: "hast-melap",
      day: "20",
      title: "Hast Melap",
      titleGu: "હસ્ત મેળાપ",
      description: "Join us for the sacred wedding ceremony of Dhrumil and Darshita.",
      descriptionGu: "ધ્રુમિલ અને દર્શિતાના શુભ લગ્ન પ્રસંગે આપની ઉપસ્થિતિ અને આશીર્વાદની અભિલાષા છે.",
      time: "7:30 PM",
      timeGu: "સાંજે ૭:૩૦ કલાકે",
      venue: "Karan Party Plot, New 150 Feet Ring Road, Kalawad Road, near Katariya Chowkdi, Rajkot, Gujarat.",
      venueGu: "કરણ પાર્ટી પ્લોટ, ન્યુ ૧૫૦ ફૂટ રીંગ રોડ, કાલાવડ રોડ, કટારીયા ચોકડી પાસે, રાજકોટ.",
      artLabel: "THE SACRED WEDDING CEREMONY",
      artLabelGu: "શુભ લગ્નવિધિ",
      map: true
    }
  ]
};
