// DEMO data only. Populate a PRIVATE fork with real names and addresses.
export const event = {
  title: "Friendsgiving at Maple House",
  date: "Saturday, November 20, 2027",
  time: "4:30 PM",
  address: "123 Example Lane, Sampletown, TX 00000",
  hosts: "Alex and Taylor",
  welcome: "Bring a dish, bring a chair, and come hungry.",
  guests: [
    {id:"alex-household", name:"Alex and Sam"},
    {id:"jordan-household", name:"Jordan and Casey"},
    {id:"morgan-household", name:"Morgan and Riley"},
    {id:"taylor-household", name:"Taylor and Jamie"},
  ],
  dishes: [
    {id:"potatoes",name:"Mashed potatoes",slots:1},
    {id:"stuffing",name:"Stuffing",slots:2},
    {id:"greens",name:"Green beans",slots:2},
    {id:"dessert",name:"Dessert",slots:2},
  ],
} as const;
