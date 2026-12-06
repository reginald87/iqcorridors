export interface State {
  name: string;
  lgas: string[];
}

export interface Country {
  code: string;
  name: string;
  states: State[];
}

export const countries: Country[] = [
  {
    code: 'NG',
    name: 'Nigeria',
    states: [
      { name: 'Abia', lgas: ['Bende', 'Ikwuano', 'Aba North', 'Aba South', 'Arochukwu', 'Isiala Ngwa North', 'Isiala Ngwa South', 'Isuikwuato', 'Obi Ngwa', 'Ohafia', 'Osisioma Ngwa', 'Ugwunagbo', 'Ukwa East', 'Ukwa West', 'Umuahia North', 'Umuahia South', 'Umu Nneochi'] },
      { name: 'Adamawa', lgas: ['Girei', 'Gombi', 'Jada', 'Demsa', 'Fufore', 'Ganye', 'Lamurde', 'Madagali', 'Maiha', 'Mayo-Belwa', 'Guyuk', 'Hong', 'Michika', 'Numan', 'Shelleng', 'Song', 'Mubi North', 'Mubi South', 'Toungo', 'Yola North', 'Yola South'] },
      { name: 'Akwa Ibom', lgas: ['Ikono', 'Eket', 'Esit-Eket', 'Abak', 'Eastern Obolo', 'Ibesikpo-Asutan', 'Ibeno', 'Ibiono-Ibom', 'Ika', 'Essien Udim', 'Etim-Ekpo', 'Etinan', 'Nsit-Atai', 'Nsit-Ibom', 'Nsit-Ubium', 'Obot-Akara', 'Ini', 'Itu', 'Mbo', 'Mkpat-Enin', 'Ikot Abasi', 'Ikot Ekpene', 'Okobo', 'Onna', 'Oron', 'Oruk Anam', 'Urue-Offong/Oruko', 'Uyo', 'Ukanafun', 'Udung-Uko', 'Uruan'] },
      { name: 'Anambra', lgas: ['Aguata', 'Anambra East', 'Anambra West', 'Anaocha', 'Ayamelum', 'Awka North', 'Awka South', 'Ihiala', 'Njikoka', 'Nnewi North', 'Nnewi South', 'Dunukofia', 'Ekwusigo', 'Idemili North', 'Idemili South', 'Ogbaru', 'Onitsha North', 'Onitsha South', 'Orumba North', 'Orumba South', 'Oyi'] },
      { name: 'Bauchi', lgas: ['Bogoro', 'Ningi', 'Warji', 'Dass', 'Toro', 'Ganjuwa', 'Kirfi', 'Alkaleri', 'Bauchi', 'Tafawa Balewa', 'Darazo', 'Misau', 'Katagum', 'Itas/Gadau', 'Giade', 'Shira', 'Jama’are', 'Zaki', 'Gamawa', 'Damban'] },
      { name: 'Bayelsa', lgas: ['Kolokuma/Opokuma', 'Nembe', 'Ogbia', 'Sagbama', 'Brass', 'Ekeremor', 'Southern Ijaw', 'Yenagoa'] },
      { name: 'Benue', lgas: ['Guma', 'Gwer East', 'Gwer West', 'Katsina-Ala', 'Konshisha', 'Ado', 'Buruku', 'Gboko', 'Kwande', 'Logo', 'Makurdi', 'Obi', 'Ogbadibo', 'Ohimini', 'Oju', 'Agatu', 'Apa', 'Okpokwu', 'Otukpo', 'Tarka'] },
      { name: 'Borno', lgas: ['Bayo', 'Biu', 'Chibok', 'Damboa', 'Dikwagubio', 'Guzamala', 'Abadan', 'Askira/Uba', 'Bama', 'Gwoza', 'Ukum', 'Ushongo', 'Vandeikya', 'Kalka/Balge', 'Maiduguri', 'Marte', 'Mobbar', 'Monguno', 'Konduga', 'Kukawa', 'Hawul', 'Jere', 'Kaga', 'Kwaya-ku', 'Mafa', 'Magumeri', 'Ngala', 'Nganzai', 'Shani'] },
      { name: 'Cross River', lgas: ['Calabar Municipal', 'Calabar South', 'Etung', 'Ikom', 'Obanliku', 'Abi', 'Akamkpa', 'Biase', 'Boki', 'Obubra', 'Obudu', 'Odukpani', 'Akpabuyo', 'Bakassi', 'Bekwarra', 'Ogoja', 'Yakuur', 'Yala'] },
      { name: 'Delta', lgas: ['Ethiope west', 'Ethiope east', 'Ika south', 'Ika north east', 'Isoko south', 'Isoko north', 'Aniocha south', 'Anioha', 'Bomadi', 'Burutu', 'Ukwuani', 'Uviwie', 'Warri central', 'Warri north', 'Warri south', 'Okpe', 'Oshimili north', 'Oshimili south', 'Patani', 'Sapele', 'Ndokwa east', 'Ndokwa west', 'Udu', 'Ughelli south', 'Ughelli north'] },
      { name: 'Ebonyi', lgas: ['Izzi', 'Abakaliki', 'Ezza North', 'Ivo', 'Afikpo South (Edda)', 'Ohaozara', 'Afikpo North', 'Ebonyi', 'Ohaukwu', 'Onicha'] },
      { name: 'Edo', lgas: ['Igueben', 'Ikpoba-Okha', 'Oredo', 'Akoko-Edo', 'Egor', 'Esan Central', 'Esan North-East', 'Esan South-East', 'Esan West', 'Orhionmwon', 'Ovia North-East', 'Ovia South-West', 'Etsako Central', 'Etsako East', 'Etsako West', 'Owan East', 'Owan West', 'Uhunmwonde'] },
      { name: 'Ekiti', lgas: ['Efon', 'Emure', 'Ido-Osi', 'Ijero', 'Ado-Ekiti', 'Ikere', 'Oye', 'Aiyekire (Gbonyin)', 'Ikole', 'Ilejemeje', 'Irepodun/Ifelodun', 'Ekiti East', 'Ekiti South-West', 'Ekiti West', 'Ise/Orun', 'Moba'] },
      { name: 'Enugu', lgas: ['Ezza South', 'Ikwo', 'Igbo Eze South', 'Aninri', 'Awgu', 'Isi Uzo', 'Nkanu East', 'Nkanu West', 'Nsukka', 'Ishielu', 'Enugu East', 'Enugu North', 'Enugu South', 'Oji River', 'Udenu', 'Udi', 'Ezeagu', 'Igbo Etiti', 'Igbo Eze North', 'Uzo-Uwani'] },
      { name: 'FCT (Abuja)', lgas: ['Gwagwalada', 'Kuje', 'Bwari', 'Abaji', 'Abuja Municipal', 'Kwali'] },
      { name: 'Gombe', lgas: ['Akko', 'Balanga', 'Billiri', 'Dukku', 'Dunakaye', 'Gombe', 'Kaltungo', 'Kwami', 'Nafada/Bajoga', 'Shomgom', 'Yamaltu/Deba'] },
      { name: 'Imo', lgas: ['Ezinihitte Mbaise', 'Ideato North', 'Ideato South', 'Ihitte/Uboma', 'Aboh Mbaise', 'Ahiazu Mbaise', 'Ehime Mbano', 'Njaba', 'Nkwerre', 'Nwangele', 'Obowo', 'Oguta', 'Ikeduru', 'Isiala Mbano', 'Isu', 'Mbaitoli', 'Ngor Okpala', 'Ohaji/Egbema', 'Oru East', 'Oru West', 'Owerri Municipal', 'Okigwe', 'Onuimo', 'Orlu', 'Orsu', 'Owerri North', 'Owerri West'] },
      { name: 'Jigawa', lgas: ['Buji', 'Dutse', 'Gagarawa', 'Garki', 'Gumel', 'Guri', 'Gwaram', 'Gwiwa', 'Auyo', 'Babura', 'Biriniwa', 'Birnin Kudu', 'Hadejia', 'Jahun', 'Kafin Hausa', 'Kaugama', 'Kazaure', 'Kiri Kasama', 'Kiyawa', 'Maigatari', 'Malam Madori', 'Miga', 'Ringim', 'Roni', 'Sule Tankarkar', 'Taura', 'Yankwashi'] },
      { name: 'Kaduna', lgas: ['Kaduna North', 'Kaduna South', 'Birnin Gwari', 'Chikun', 'Giwa', 'Igabi', 'Kagarko', 'Kajuru', 'Kaura', 'Kauru', 'Kubau', 'Kudan', 'Ikara', 'Jaba', 'Jema’a', 'Kachia', 'Lere', 'Makarfi', 'Soba', 'Zangon Kataf', 'Sabon Gari', 'Sanga', 'Zaria'] },
      { name: 'Kano', lgas: ['Ajingi', 'Albasu', 'Minjibir', 'Nassarawa', 'Rano', 'Bagwai', 'Bebeji', 'Bichi', 'Dawakin Tofa', 'Doguwa', 'Fagge', 'Gabasawa', 'Garko', 'Garun Mallam', 'Gaya', 'Gezawa', 'Gwale', 'Gwarzo', 'Bunkure', 'Dala', 'Dambatta', 'Dawakin kudu', 'Kabo', 'Kano Municipal', 'Karaye', 'Kibiya', 'Kiru', 'Kumbtso', 'Kunchi', 'Kura', 'Madobi', 'Makoda', 'Rimin Gado', 'Rogo', 'Shanono', 'Sumaila', 'Takai', 'Tarauni', 'Tofa', 'Tsanyawa', 'Tudun Wada', 'Ungogo', 'Warawa', 'Wudil'] },
      { name: 'Katsina', lgas: ['Bindawa', 'Charanchi', 'Dan Musa', 'Dandume', 'Danja', 'Bakori', 'Batagarawa', 'Batsari', 'Baure', 'Daura', 'Dutsi', 'Jibia', 'Kafur', 'Kaita', 'Kankara', 'Dutsin-Ma', 'Faskari', 'Funtua', 'Ingawa', 'Kankia', 'Katsina', 'Kurfi', 'Kusada', 'Mai’Adua', 'Malumfashi', 'Mani', 'Mashi', 'Matazu', 'Musawa', 'Rimi', 'Sabuwa', 'Safana', 'Sandamu', 'Zango'] },
      { name: 'Kebbi', lgas: ['Dandi', 'Fakai', 'Gwandu', 'Jega', 'Arewa Dandi', 'Argungu', 'Augie', 'Kalgo', 'Sakaba', 'Shanga', 'Suru', 'Koko/Besse', 'Maiyama', 'Ngaski', 'Danko/Wasagu', 'Yauri', 'Zuru', 'Aleiro', 'Bagudo', 'Birnin Kebbi', 'Bunza'] },
      { name: 'Kogi', lgas: ['Dekina', 'Ibaji', 'Idah', 'Igalamela-Odolu', 'Adavi', 'Ajaokuta', 'Ankpa', 'Bassa', 'Ijumu', 'Ofu', 'Ogori/Magongo', 'Okehi', 'Okene', 'Olamaboro', 'Kabba/Bunu', 'Koton Karfe', 'Lokoja', 'Mopa-Muro', 'Omala', 'Yagba East', 'Yagba West'] },
      { name: 'Kwara', lgas: ['Ilorin East', 'Ilorin South', 'Ilorin West', 'Ifelodun', 'Irepodun', 'Isin', 'Kaiama', 'Moro', 'Asa', 'Baruten', 'Edu', 'Ekiti', 'Offa', 'Oke Ero', 'Oyun', 'Pategi'] },
      { name: 'Lagos', lgas: ['Apapa', 'Mushin', 'Ojo', 'Oshodi –Isolo', 'Shomolu', 'Surulere', 'Badagry', 'Epe', 'Eti-Osa', 'Ibeju- Lekki', 'Ifako/Ijaye', 'Ikeja', 'Agege', 'Alimosho Ifelodun', 'Alimosho', 'Amuwo-Odofin', 'Ikorodu', 'Kosofe', 'Lagos Island', 'Lagos Mainland'] },
      { name: 'Nasarawa', lgas: ['Karu', 'Nassarawa', 'Nassarawa/Eggon', 'Obi', 'Toto', 'Wamba', 'Keana', 'Keffi', 'Kokona', 'Akwanga', 'Awe', 'Doma', 'Lafia'] },
      { name: 'Niger', lgas: ['Gurara', 'Katcha', 'Bosso', 'Chanchaga', 'Edati', 'Gbako', 'Bida', 'Borgu', 'Lapai', 'Lavun', 'Kontagora', 'Agaie', 'Agwara', 'Rafi', 'Magama', 'Mariga', 'Mashegu', 'Mokwa', 'Rijau', 'Shiroro', 'Suleja', 'Munya', 'Paikoro', 'Tafa', 'Wushishi'] },
      { name: 'Ogun', lgas: ['Ifo', 'Ijebu East', 'Ijebu North', 'Ijebu North East', 'Abeokuta North', 'Abeokuta South', 'Ado-Odo/Ota', 'Imeko Afon', 'Ipokia', 'Obafemi Owode', 'Odogbolu', 'Sagamu', 'Yewa North', 'Yewa South', 'Ewekoro', 'Ijebu Ode', 'Ikenne', 'Odeda', 'Ogun Waterside', 'Remo North'] },
      { name: 'Ondo', lgas: ['Akoko north', 'Akoko north east', 'Akoko south east', 'Ondo', 'Ondo east', 'Ose', 'Owo', 'Akoko south', 'Akure north', 'Akure', 'Idanre', 'Irele', 'Odigbo', 'Okitipupa', 'Ifedore', 'Ese Odo', 'Ilaje', 'Ile Oluji/Okeigbo'] },
      { name: 'Osun', lgas: ['Bolawaduro', 'Boripe', 'Ede', 'Ede north', 'Atakumosa west', 'Atakumosa east', 'Ayedaade', 'Ayedire', 'Ife south', 'Ife east', 'Ifedayo', 'Ifelodun', 'Ilesha west', 'Egbedore', 'Ejigbo', 'Ife north', 'Ife central', 'Ila- orangun', 'Ilesah east', 'Irepodun', 'ola oluwa', 'olorunda', 'Oriade', 'Orolu', 'Osogbo', 'Irewole', 'Isokan', 'Iwo', 'Obokun', 'Odo-otin'] },
      { name: 'Oyo', lgas: ['Akinyele Moniya', 'Afijio Jobele', 'Ido', 'Irepo', 'Iseyin', 'Egbeda Egbeda', 'Ibadan North Agodi Gate', 'Ibadan North-East Iwo Road', 'Ibadan North-West', 'Ibadan South-West Ring Road', 'Ibadan South-East Mapo', 'Ibarapa Central', 'Ibarapa East Eruwa', 'Kajola', 'Lagelu', 'Atisbo Tede', 'Saki West', 'Saki East', 'Ogbomosho North', 'Ogbomosho South', 'Oyo West Ojongbodu', 'Atiba Ofa Meta', 'Itesiwaju Otu', 'Iwajowa', 'Surulere', 'Orelope', 'Ori Ire', 'Ibarapa North', 'Olorunsogo', 'Oluyole', 'Ogo Oluwa', 'Oyo East', 'Ona Ara'] },
      { name: 'Plateau', lgas: ['Bokkos', 'Jos East', 'Kanam', 'Barkin Ladi', 'Bassa', 'Kanke', 'Langtang North', 'Jos North', 'Jos South', 'Langtang South', 'Riyom', 'Shendam', 'Wase', 'Mangu', 'Mikang', 'Pankshin', 'Qua’an Pan'] },
      { name: 'Rivers', lgas: ['Abua-Odual', 'Ahoada East', 'Asari-Toru', 'Bonny', 'Etche', 'Gokana', 'Ikwerre', 'Degema', 'Ahoada West', 'Akuku-Toru', 'Andoni', 'Eleme', 'Emohua', 'Oyigbo', 'Khana', 'Omumma', 'Opobo-Nkoro', 'Portharcourt', 'Tai', 'Obio-Akpor', 'Ogba-Egbema-Ndoni', 'Ogu-bolo', 'Okrika'] },
      { name: 'Sokoto', lgas: ['Gada', 'Isa', 'Kebbe', 'Kware', 'Rabah', 'Goronyo', 'Gudu', 'Gwadabawa', 'Illela', 'Sabon Birni', 'Binji', 'Bodinga', 'Dange Shuni', 'Shagari', 'Tureta', 'Wamako', 'Wurno', 'Yabo', 'Silame', 'Sokoto North', 'Sokoto South', 'Tambuwal', 'Tangaza'] },
      { name: 'Taraba', lgas: ['Ardo Kola', 'Bali', 'Gassol', 'Ibi', 'Jalingo', 'Donga', 'Gashaka', 'Karim Lamido', 'Kurmi', 'Wukari', 'Yorro', 'Zing', 'Lau', 'Sardauna', 'Takum', 'Ussa'] },
      { name: 'Yobe', lgas: ['Fune', 'Jakusko', 'Karasuwa', 'Machina', 'Bade', 'Bursari', 'Damaturu', 'Geidam', 'Gujba', 'Potiskum', 'Tarmuwa', 'Gulani', 'Fika', 'Nangere', 'Nguru', 'Yunusari', 'Yusufari'] },
      { name: 'Zamfara', lgas: ['Bungudu', 'Tsafe', 'Shinkafi', 'Talata Mafara', 'Zurmi', 'Anka', 'Bakura', 'Birnin Magaji/Kiyaw', 'Bukkuyum', 'Gummi', 'Gusau', 'Kaura Namoda', 'Maradun', 'Maru'] }
    ]
  },
  {
    code: 'GH',
    name: 'Ghana',
    states: [
      { name: 'Greater Accra', lgas: [] },
      { name: 'Ashanti', lgas: [] },
      { name: 'Western', lgas: [] },
      { name: 'Eastern', lgas: [] },
      { name: 'Central', lgas: [] },
      { name: 'Volta', lgas: [] },
      { name: 'Northern', lgas: [] },
      { name: 'Upper East', lgas: [] },
      { name: 'Upper West', lgas: [] },
      { name: 'Oti', lgas: [] },
      { name: 'Bono', lgas: [] },
      { name: 'Bono East', lgas: [] },
      { name: 'Ahafo', lgas: [] },
      { name: 'Savannah', lgas: [] },
      { name: 'North East', lgas: [] },
      { name: 'Western North', lgas: [] }
    ]
  },
  {
    code: 'BJ',
    name: 'Benin',
    states: [
      { name: 'Alibori', lgas: [] },
      { name: 'Atakora', lgas: [] },
      { name: 'Atlantique', lgas: [] },
      { name: 'Borgou', lgas: [] },
      { name: 'Collines', lgas: [] },
      { name: 'Kouffo', lgas: [] },
      { name: 'Donga', lgas: [] },
      { name: 'Littoral', lgas: [] },
      { name: 'Mono', lgas: [] },
      { name: 'Ouémé', lgas: [] },
      { name: 'Plateau', lgas: [] },
      { name: 'Zou', lgas: [] }
    ]
  },
  {
    code: 'BF',
    name: 'Burkina Faso',
    states: [
      { name: 'Boucle du Mouhoun', lgas: [] },
      { name: 'Cascades', lgas: [] },
      { name: 'Centre', lgas: [] },
      { name: 'Centre-Est', lgas: [] },
      { name: 'Centre-Nord', lgas: [] },
      { name: 'Centre-Ouest', lgas: [] },
      { name: 'Centre-Sud', lgas: [] },
      { name: 'Est', lgas: [] },
      { name: 'Hauts-Bassins', lgas: [] },
      { name: 'Nord', lgas: [] },
      { name: 'Plateau-Central', lgas: [] },
      { name: 'Sahel', lgas: [] },
      { name: 'Sud-Ouest', lgas: [] }
    ]
  },
  {
    code: 'CV',
    name: 'Cabo Verde',
    states: []
  },
  {
    code: 'CI',
    name: 'Côte d\'Ivoire',
    states: [
      { name: 'Agnéby-Tiassa', lgas: [] },
      { name: 'Bafing', lgas: [] },
      { name: 'Bagoué', lgas: [] },
      { name: 'Bélier Region', lgas: [] },
      { name: 'Béré', lgas: [] },
      { name: 'Bounkani', lgas: [] },
      { name: 'Cavally', lgas: [] },
      { name: 'Folon', lgas: [] },
      { name: 'Gbêkê', lgas: [] },
      { name: 'Gbôklé', lgas: [] },
      { name: 'Gôh', lgas: [] },
      { name: 'Gontougo', lgas: [] },
      { name: 'Grands-Ponts', lgas: [] },
      { name: 'Guémon', lgas: [] },
      { name: 'Hambol', lgas: [] },
      { name: 'Haut-Sassandra', lgas: [] },
      { name: 'Iffou', lgas: [] },
      { name: 'Indénié-Djuablin', lgas: [] },
      { name: 'Kabadougou', lgas: [] },
      { name: 'La Mé', lgas: [] },
      { name: 'Lôh-Djiboua', lgas: [] },
      { name: 'Marahoué', lgas: [] },
      { name: 'Moronou', lgas: [] },
      { name: 'Nawa', lgas: [] },
      { name: 'N\'Zi', lgas: [] },
      { name: 'Poro', lgas: [] },
      { name: 'San-Pédro', lgas: [] },
      { name: 'Sud-Comoé', lgas: [] },
      { name: 'Tchologo', lgas: [] },
      { name: 'Tonkpi', lgas: [] },
      { name: 'Worodougou', lgas: [] }
    ]
  },
  {
    code: 'GM',
    name: 'Gambia',
    states: []
  },
  {
    code: 'GN',
    name: 'Guinea',
    states: [
      { name: 'Boké', lgas: [] },
      { name: 'Conakry', lgas: [] },
      { name: 'Faranah', lgas: [] },
      { name: 'Kankan', lgas: [] },
      { name: 'Kindia', lgas: [] },
      { name: 'Labé', lgas: [] },
      { name: 'Mamou', lgas: [] },
      { name: 'Nzérékoré', lgas: [] }
    ]
  },
  {
    code: 'GW',
    name: 'Guinea-Bissau',
    states: []
  },
  {
    code: 'LR',
    name: 'Liberia',
    states: []
  },
  {
    code: 'ML',
    name: 'Mali',
    states: [
      { name: 'Bamako', lgas: [] },
      { name: 'Gao', lgas: [] },
      { name: 'Kayes', lgas: [] },
      { name: 'Kidal', lgas: [] },
      { name: 'Koulikoro', lgas: [] },
      { name: 'Mopti', lgas: [] },
      { name: 'Ségou', lgas: [] },
      { name: 'Sikasso', lgas: [] },
      { name: 'Timbuktu', lgas: [] },
      { name: 'Taoudénit', lgas: [] }
    ]
  },
  {
    code: 'MR',
    name: 'Mauritania',
    states: []
  },
  {
    code: 'NE',
    name: 'Niger',
    states: []
  },
  {
    code: 'SN',
    name: 'Senegal',
    states: [
      { name: 'Dakar', lgas: [] },
      { name: 'Diourbel', lgas: [] },
      { name: 'Fatick', lgas: [] },
      { name: 'Kaffrine', lgas: [] },
      { name: 'Kaolack', lgas: [] },
      { name: 'Kédougou', lgas: [] },
      { name: 'Kolda', lgas: [] },
      { name: 'Louga', lgas: [] },
      { name: 'Matam', lgas: [] },
      { name: 'Saint-Louis', lgas: [] },
      { name: 'Sédhiou', lgas: [] },
      { name: 'Tambacounda', lgas: [] },
      { name: 'Thiès', lgas: [] },
      { name: 'Ziguinchor', lgas: [] }
    ]
  },
  {
    code: 'SL',
    name: 'Sierra Leone',
    states: [
      { name: 'Eastern', lgas: [] },
      { name: 'Northern', lgas: [] },
      { name: 'Southern', lgas: [] },
      { name: 'Western', lgas: [] }
    ]
  },
  {
    code: 'TG',
    name: 'Togo',
    states: [
      { name: 'Maritime', lgas: [] },
      { name: 'Plateaux', lgas: [] },
      { name: 'Centrale', lgas: [] },
      { name: 'Kara', lgas: [] },
      { name: 'Savanes', lgas: [] }
    ]
  },
  {
    code: 'KE',
    name: 'Kenya',
    states: [
      { name: 'Nairobi', lgas: [] },
      { name: 'Mombasa', lgas: [] },
      { name: 'Kisumu', lgas: [] },
      { name: 'Nakuru', lgas: [] },
      { name: 'Eldoret', lgas: [] },
      { name: 'Thika', lgas: [] },
      { name: 'Kitale', lgas: [] },
      { name: 'Malindi', lgas: [] },
      { name: 'Garissa', lgas: [] },
      { name: 'Kakamega', lgas: [] },
      { name: 'Vihiga', lgas: [] },
      { name: 'Bungoma', lgas: [] },
      { name: 'Busia', lgas: [] },
      { name: 'Siaya', lgas: [] },
      { name: 'Kisii', lgas: [] },
      { name: 'Nyamira', lgas: [] },
      { name: 'Kericho', lgas: [] },
      { name: 'Bomet', lgas: [] },
      { name: 'Narok', lgas: [] },
      { name: 'Kajiado', lgas: [] },
      { name: 'Machakos', lgas: [] },
      { name: 'Makueni', lgas: [] },
      { name: 'Embu', lgas: [] },
      { name: 'Kitui', lgas: [] },
      { name: 'Meru', lgas: [] },
      { name: 'Tharaka-Nithi', lgas: [] },
      { name: 'Laikipia', lgas: [] },
      { name: 'Nyeri', lgas: [] },
      { name: 'Kirinyaga', lgas: [] },
      { name: 'Murang\'a', lgas: [] },
      { name: 'Kiambu', lgas: [] },
      { name: 'Turkana', lgas: [] },
      { name: 'West Pokot', lgas: [] },
      { name: 'Samburu', lgas: [] },
      { name: 'Trans Nzoia', lgas: [] },
      { name: 'Uasin Gishu', lgas: [] },
      { name: 'Elgeyo-Marakwet', lgas: [] },
      { name: 'Nandi', lgas: [] },
      { name: 'Baringo', lgas: [] },
      { name: 'Isiolo', lgas: [] },
      { name: 'Marsabit', lgas: [] },
      { name: 'Moyale', lgas: [] },
      { name: 'Mandera', lgas: [] },
      { name: 'Wajir', lgas: [] },
      { name: 'Tana River', lgas: [] },
      { name: 'Lamu', lgas: [] },
      { name: 'Taita-Taveta', lgas: [] },
      { name: 'Kwale', lgas: [] }
    ]
  },
  {
    code: 'ZA',
    name: 'South Africa',
    states: [
      { name: 'Western Cape', lgas: [] },
      { name: 'Eastern Cape', lgas: [] },
      { name: 'Northern Cape', lgas: [] },
      { name: 'Free State', lgas: [] },
      { name: 'KwaZulu-Natal', lgas: [] },
      { name: 'North West', lgas: [] },
      { name: 'Gauteng', lgas: [] },
      { name: 'Mpumalanga', lgas: [] },
      { name: 'Limpopo', lgas: [] }
    ]
  },
  {
    code: 'AO',
    name: 'Angola',
    states: [
      { name: 'Bengo', lgas: [] },
      { name: 'Benguela', lgas: [] },
      { name: 'Bié', lgas: [] },
      { name: 'Cabinda', lgas: [] },
      { name: 'Cuando Cubango', lgas: [] },
      { name: 'Cuanza Norte', lgas: [] },
      { name: 'Cuanza Sul', lgas: [] },
      { name: 'Cunene', lgas: [] },
      { name: 'Huambo', lgas: [] },
      { name: 'Huíla', lgas: [] },
      { name: 'Luanda', lgas: [] },
      { name: 'Lunda Norte', lgas: [] },
      { name: 'Lunda Sul', lgas: [] },
      { name: 'Malanje', lgas: [] },
      { name: 'Moxico', lgas: [] },
      { name: 'Namibe', lgas: [] },
      { name: 'Uíge', lgas: [] },
      { name: 'Zaire', lgas: [] }
    ]
  },
  {
    code: 'BW',
    name: 'Botswana',
    states: [
      { name: 'Central', lgas: [] },
      { name: 'Ghanzi', lgas: [] },
      { name: 'Kgalagadi', lgas: [] },
      { name: 'Kgatleng', lgas: [] },
      { name: 'Kweneng', lgas: [] },
      { name: 'North East', lgas: [] },
      { name: 'North West', lgas: [] },
      { name: 'South East', lgas: [] },
      { name: 'Southern', lgas: [] }
    ]
  },
  {
    code: 'SZ',
    name: 'Eswatini',
    states: []
  },
  {
    code: 'LS',
    name: 'Lesotho',
    states: []
  },
  {
    code: 'NA',
    name: 'Namibia',
    states: [
      { name: 'Erongo', lgas: [] },
      { name: 'Hardap', lgas: [] },
      { name: 'Karas', lgas: [] },
      { name: 'Kavango East', lgas: [] },
      { name: 'Kavango West', lgas: [] },
      { name: 'Khomas', lgas: [] },
      { name: 'Kunene', lgas: [] },
      { name: 'Ohangwena', lgas: [] },
      { name: 'Omaheke', lgas: [] },
      { name: 'Omusati', lgas: [] },
      { name: 'Oshana', lgas: [] },
      { name: 'Oshikoto', lgas: [] },
      { name: 'Otjozondjupa', lgas: [] },
      { name: 'Zambezi', lgas: [] }
    ]
  },
  {
    code: 'CM',
    name: 'Cameroon',
    states: [
      { name: 'Adamawa', lgas: [] },
      { name: 'Centre', lgas: [] },
      { name: 'East', lgas: [] },
      { name: 'Far North', lgas: [] },
      { name: 'Littoral', lgas: [] },
      { name: 'North', lgas: [] },
      { name: 'Northwest', lgas: [] },
      { name: 'South', lgas: [] },
      { name: 'Southwest', lgas: [] },
      { name: 'West', lgas: [] }
    ]
  },
  {
    code: 'CF',
    name: 'Central African Republic',
    states: []
  },
  {
    code: 'TD',
    name: 'Chad',
    states: []
  },
  {
    code: 'CG',
    name: 'Congo (Brazzaville)',
    states: []
  },
  {
    code: 'CD',
    name: 'Congo (Kinshasa)',
    states: []
  },
  {
    code: 'GQ',
    name: 'Equatorial Guinea',
    states: []
  },
  {
    code: 'GA',
    name: 'Gabon',
    states: []
  },
  {
    code: 'ST',
    name: 'Sao Tome and Principe',
    states: []
  },
  {
    code: 'BI',
    name: 'Burundi',
    states: []
  },
  {
    code: 'KM',
    name: 'Comoros',
    states: []
  },
  {
    code: 'DJ',
    name: 'Djibouti',
    states: []
  },
  {
    code: 'ER',
    name: 'Eritrea',
    states: []
  },
  {
    code: 'ET',
    name: 'Ethiopia',
    states: []
  },
  {
    code: 'MG',
    name: 'Madagascar',
    states: [
      { name: 'Antananarivo', lgas: [] },
      { name: 'Antsiranana', lgas: [] },
      { name: 'Fianarantsoa', lgas: [] },
      { name: 'Mahajanga', lgas: [] },
      { name: 'Toamasina', lgas: [] },
      { name: 'Toliara', lgas: [] }
    ]
  },
  {
    code: 'MW',
    name: 'Malawi',
    states: []
  },
  {
    code: 'MU',
    name: 'Mauritius',
    states: []
  },
  {
    code: 'MZ',
    name: 'Mozambique',
    states: [
      { name: 'Cabo Delgado', lgas: [] },
      { name: 'Gaza', lgas: [] },
      { name: 'Inhambane', lgas: [] },
      { name: 'Manica', lgas: [] },
      { name: 'Maputo', lgas: [] },
      { name: 'Maputo City', lgas: [] },
      { name: 'Nampula', lgas: [] },
      { name: 'Niassa', lgas: [] },
      { name: 'Sofala', lgas: [] },
      { name: 'Tete', lgas: [] },
      { name: 'Zambezia', lgas: [] }
    ]
  },
  {
    code: 'RW',
    name: 'Rwanda',
    states: [
      { name: 'Kigali', lgas: [] },
      { name: 'Southern', lgas: [] },
      { name: 'Western', lgas: [] },
      { name: 'Northern', lgas: [] },
      { name: 'Eastern', lgas: [] }
    ]
  },
  {
    code: 'SC',
    name: 'Seychelles',
    states: []
  },
  {
    code: 'SO',
    name: 'Somalia',
    states: []
  },
  {
    code: 'SS',
    name: 'South Sudan',
    states: []
  },
  {
    code: 'SD',
    name: 'Sudan',
    states: []
  },
  {
    code: 'TZ',
    name: 'Tanzania',
    states: []
  },
  {
    code: 'UG',
    name: 'Uganda',
    states: [
      { name: 'Central', lgas: [] },
      { name: 'Eastern', lgas: [] },
      { name: 'Northern', lgas: [] },
      { name: 'Western', lgas: [] }
    ]
  },
  {
    code: 'ZM',
    name: 'Zambia',
    states: [
      { name: 'Central', lgas: [] },
      { name: 'Copperbelt', lgas: [] },
      { name: 'Eastern', lgas: [] },
      { name: 'Luapula', lgas: [] },
      { name: 'Lusaka', lgas: [] },
      { name: 'Muchinga', lgas: [] },
      { name: 'Northern', lgas: [] },
      { name: 'North-Western', lgas: [] },
      { name: 'Southern', lgas: [] },
      { name: 'Western', lgas: [] }
    ]
  },
  {
    code: 'ZW',
    name: 'Zimbabwe',
    states: [
      { name: 'Bulawayo', lgas: [] },
      { name: 'Harare', lgas: [] },
      { name: 'Manicaland', lgas: [] },
      { name: 'Mashonaland Central', lgas: [] },
      { name: 'Mashonaland East', lgas: [] },
      { name: 'Mashonaland West', lgas: [] },
      { name: 'Masvingo', lgas: [] },
      { name: 'Matabeleland North', lgas: [] },
      { name: 'Matabeleland South', lgas: [] },
      { name: 'Midlands', lgas: [] }
    ]
  },
  {
    code: 'DZ',
    name: 'Algeria',
    states: []
  },
  {
    code: 'EG',
    name: 'Egypt',
    states: []
  },
  {
    code: 'LY',
    name: 'Libya',
    states: []
  },
  {
    code: 'MA',
    name: 'Morocco',
    states: []
  },
  {
    code: 'TN',
    name: 'Tunisia',
    states: []
  },
  {
    code: 'US',
    name: 'United States',
    states: [
      { name: 'Alabama', lgas: [] },
      { name: 'Alaska', lgas: [] },
      { name: 'Arizona', lgas: [] },
      { name: 'Arkansas', lgas: [] },
      { name: 'California', lgas: [] },
      { name: 'Colorado', lgas: [] },
      { name: 'Connecticut', lgas: [] },
      { name: 'Delaware', lgas: [] },
      { name: 'Florida', lgas: [] },
      { name: 'Georgia', lgas: [] },
      { name: 'Hawaii', lgas: [] },
      { name: 'Idaho', lgas: [] },
      { name: 'Illinois', lgas: [] },
      { name: 'Indiana', lgas: [] },
      { name: 'Iowa', lgas: [] },
      { name: 'Kansas', lgas: [] },
      { name: 'Kentucky', lgas: [] },
      { name: 'Louisiana', lgas: [] },
      { name: 'Maine', lgas: [] },
      { name: 'Maryland', lgas: [] },
      { name: 'Massachusetts', lgas: [] },
      { name: 'Michigan', lgas: [] },
      { name: 'Minnesota', lgas: [] },
      { name: 'Mississippi', lgas: [] },
      { name: 'Missouri', lgas: [] },
      { name: 'Montana', lgas: [] },
      { name: 'Nebraska', lgas: [] },
      { name: 'Nevada', lgas: [] },
      { name: 'New Hampshire', lgas: [] },
      { name: 'New Jersey', lgas: [] },
      { name: 'New Mexico', lgas: [] },
      { name: 'New York', lgas: [] },
      { name: 'North Carolina', lgas: [] },
      { name: 'North Dakota', lgas: [] },
      { name: 'Ohio', lgas: [] },
      { name: 'Oklahoma', lgas: [] },
      { name: 'Oregon', lgas: [] },
      { name: 'Pennsylvania', lgas: [] },
      { name: 'Rhode Island', lgas: [] },
      { name: 'South Carolina', lgas: [] },
      { name: 'South Dakota', lgas: [] },
      { name: 'Tennessee', lgas: [] },
      { name: 'Texas', lgas: [] },
      { name: 'Utah', lgas: [] },
      { name: 'Vermont', lgas: [] },
      { name: 'Virginia', lgas: [] },
      { name: 'Washington', lgas: [] },
      { name: 'West Virginia', lgas: [] },
      { name: 'Wisconsin', lgas: [] },
      { name: 'Wyoming', lgas: [] }
    ]
  },
  {
    code: 'GB',
    name: 'United Kingdom',
    states: [
      { name: 'England', lgas: [] },
      { name: 'Scotland', lgas: [] },
      { name: 'Wales', lgas: [] },
      { name: 'Northern Ireland', lgas: [] }
    ]
  },
  {
    code: 'CA',
    name: 'Canada',
    states: [
      { name: 'Alberta', lgas: [] },
      { name: 'British Columbia', lgas: [] },
      { name: 'Manitoba', lgas: [] },
      { name: 'New Brunswick', lgas: [] },
      { name: 'Newfoundland and Labrador', lgas: [] },
      { name: 'Northwest Territories', lgas: [] },
      { name: 'Nova Scotia', lgas: [] },
      { name: 'Nunavut', lgas: [] },
      { name: 'Ontario', lgas: [] },
      { name: 'Prince Edward Island', lgas: [] },
      { name: 'Quebec', lgas: [] },
      { name: 'Saskatchewan', lgas: [] },
      { name: 'Yukon', lgas: [] }
    ]
  }
];
