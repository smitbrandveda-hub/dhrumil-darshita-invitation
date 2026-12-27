/*
  Public wedding-site configuration.
  IMPORTANT: Never place guest names, private codes, phone numbers or allocation
  data in this file. Only the Apps Script endpoint URL belongs here, after it
  has been deployed from the private Google Sheet.
*/
window.WEDDING_CONFIG = {
  groom: "Dhrumil",
  bride: "Darshita",
  weddingDate: "2027-01-20T12:00:00+05:30",
  displayDate: "16–20 January 2027",
  generalVenue: "Karan Party Plot, New 150 Feet Ring Road, Rajkot, Gujarat",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Karan+Party+Plot+New+150+Feet+Ring+Road+Rajkot+Gujarat+India",
  lookupEndpoint: "https://script.google.com/macros/s/AKfycbwlqsfYKlKAk51uaM5D70Rma6VqpH3-6advgYUAj027o4MHqHIczLGyzCJnjmjOXbtR/exec",
  allocationGroups: {
    lagan: { title: "Lagan Avetiyarea", events: ["lagan"] },
    ganeshLapsi: { title: "Ganesh Ni Lapsi", events: ["mandap-muhurat", "ganesh-lapsi"] },
    dandiyaras: { title: "Dandiyaras", events: ["raas-ni-ramzat", "swaruchi-bhojan"] },
    jaan: { title: "Jaan", events: ["jaan-prasthan", "hast-melap"] }
  },
  events: [
    { id:"lagan", day:"16", title:"Lagan Avetiyarea", gujarati:"લગ્ન આવકાર", time:"Time to be shared by the family", description:"The wedding celebrations begin with the traditional Lagan Avetiyarea.", venue:"Location details will be shared personally." },
    { id:"mandap-muhurat", day:"19", title:"Mandap Muhurat", gujarati:"મંડપ મુહૂર્ત", time:"9:15 AM", description:"An auspicious beginning to the wedding rituals, with the blessings of our elders.", venue:"Venue details as mentioned in the family invitation." },
    { id:"ganesh-lapsi", day:"19", title:"Ganesh Ni Lapsi", gujarati:"ગણેશ લાપસી", time:"11:30 AM", description:"A traditional ceremony seeking the blessings of Lord Ganesha.", venue:"Venue details as mentioned in the family invitation." },
    { id:"raas-ni-ramzat", day:"19", title:"Raas Ni Ramzat", gujarati:"રાસની રમઝટ", time:"6:30 PM", description:"An evening of traditional raas, music and celebration.", venue:"Venue details as mentioned in the family invitation." },
    { id:"swaruchi-bhojan", day:"19", title:"Swaruchi Bhojan", gujarati:"સ્વરુચિ ભોજન", time:"7:30 PM", description:"We look forward to sharing a meal and celebrating together.", venue:"Karan Party Plot, New 150 Feet Ring Road, Rajkot, Gujarat", map:true },
    { id:"jaan-prasthan", day:"20", title:"Jaan Prasthan", gujarati:"જાન પ્રસ્થાન", time:"3:30 PM", description:"The wedding procession departs for the auspicious wedding ceremony.", venue:"Departure details will be shared personally." },
    { id:"hast-melap", day:"20", title:"Hast Melap", gujarati:"હસ્ત મેળાપ", time:"7:30 PM", description:"Join us for the sacred wedding ceremony of Dhrumil and Darshita.", venue:"Karan Party Plot, New 150 Feet Ring Road, Kalawad Road, near Katariya Chowkdi, Rajkot, Gujarat", map:true }
  ]
};
