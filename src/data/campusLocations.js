// Campus Commute - Comprehensive Locations Directory for Autocomplete & Search
// Supports both campus hubs and any regional / worldwide destinations (cities, airports, transit, landmarks)

export const ALL_LOCATIONS = [
  // ================= 1. REGIONAL AIRPORTS =================
  {
    id: 'loc_sfo',
    name: 'San Francisco International Airport (SFO)',
    shortName: 'SFO Airport',
    category: 'airport',
    categoryLabel: 'Airport',
    subtitle: 'Major international terminal · Domestic & Overseas flights',
    icon: 'flight_takeoff',
    badgeColor: 'bg-sky-100 text-sky-800 border-sky-300',
    coords: [37.6213, -122.3790],
    city: 'San Francisco, CA',
    keywords: ['sfo', 'airport', 'san francisco airport', 'terminal', 'flight', 'airline']
  },
  {
    id: 'loc_sjc',
    name: 'San Jose Mineta International Airport (SJC)',
    shortName: 'SJC Airport',
    category: 'airport',
    categoryLabel: 'Airport',
    subtitle: 'Silicon Valley commercial airport · Terminal A & B',
    icon: 'flight_takeoff',
    badgeColor: 'bg-sky-100 text-sky-800 border-sky-300',
    coords: [37.3639, -121.9289],
    city: 'San Jose, CA',
    keywords: ['sjc', 'san jose airport', 'mineta', 'flight', 'terminal']
  },
  {
    id: 'loc_oak',
    name: 'Oakland International Airport (OAK)',
    shortName: 'OAK Airport',
    category: 'airport',
    categoryLabel: 'Airport',
    subtitle: 'East Bay regional airport & Southwest hub',
    icon: 'flight_takeoff',
    badgeColor: 'bg-sky-100 text-sky-800 border-sky-300',
    coords: [37.7126, -122.2197],
    city: 'Oakland, CA',
    keywords: ['oak', 'oakland airport', 'east bay', 'flight']
  },

  // ================= 2. SURROUNDING CITIES & DOWNTOWNS =================
  {
    id: 'loc_sf_downtown',
    name: 'San Francisco Downtown (Market St & Union Square)',
    shortName: 'San Francisco',
    category: 'city',
    categoryLabel: 'City / Downtown',
    subtitle: 'Central commercial district, Salesforce Tower & BART',
    icon: 'location_city',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    coords: [37.7749, -122.4194],
    city: 'San Francisco, CA',
    keywords: ['san francisco', 'sf', 'market st', 'union square', 'downtown', 'financial district']
  },
  {
    id: 'loc_sj_downtown',
    name: 'San Jose Downtown (San Pedro Square)',
    shortName: 'San Jose',
    category: 'city',
    categoryLabel: 'City / Downtown',
    subtitle: 'Silicon Valley metro center, dining & light rail',
    icon: 'location_city',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    coords: [37.3382, -121.8863],
    city: 'San Jose, CA',
    keywords: ['san jose', 'sj', 'downtown', 'san pedro', 'silicon valley']
  },
  {
    id: 'loc_palo_alto_downtown',
    name: 'Palo Alto Downtown (University Avenue)',
    shortName: 'Palo Alto Downtown',
    category: 'city',
    categoryLabel: 'City / Downtown',
    subtitle: 'Shopping, dining, cafes & downtown Caltrain corridor',
    icon: 'storefront',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    coords: [37.4445, -122.1609],
    city: 'Palo Alto, CA',
    keywords: ['palo alto', 'university ave', 'downtown palo alto', 'downtown']
  },
  {
    id: 'loc_mountain_view',
    name: 'Mountain View Downtown (Castro Street)',
    shortName: 'Mountain View',
    category: 'city',
    categoryLabel: 'City / Downtown',
    subtitle: 'Vibrant dining corridor, Caltrain & central plaza',
    icon: 'location_city',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    coords: [37.3947, -122.0785],
    city: 'Mountain View, CA',
    keywords: ['mountain view', 'castro st', 'mv', 'downtown']
  },
  {
    id: 'loc_sunnyvale',
    name: 'Sunnyvale Downtown & Town Center',
    shortName: 'Sunnyvale',
    category: 'city',
    categoryLabel: 'City / Downtown',
    subtitle: 'Historic Murphy Ave, Whole Foods & Caltrain stop',
    icon: 'location_city',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    coords: [37.3688, -122.0363],
    city: 'Sunnyvale, CA',
    keywords: ['sunnyvale', 'murphy ave', 'town center']
  },
  {
    id: 'loc_cupertino',
    name: 'Cupertino (Main Street & Apple Park)',
    shortName: 'Cupertino',
    category: 'city',
    categoryLabel: 'City / Downtown',
    subtitle: 'Main Street Cupertino, De Anza & tech corridor',
    icon: 'location_city',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    coords: [37.3230, -122.0322],
    city: 'Cupertino, CA',
    keywords: ['cupertino', 'apple park', 'main st', 'de anza']
  },
  {
    id: 'loc_redwood_city',
    name: 'Redwood City Downtown (Courthouse Square)',
    shortName: 'Redwood City',
    category: 'city',
    categoryLabel: 'City / Downtown',
    subtitle: 'Theater district, Caltrain depot & county seat',
    icon: 'location_city',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    coords: [37.4852, -122.2364],
    city: 'Redwood City, CA',
    keywords: ['redwood city', 'rwc', 'courthouse square']
  },
  {
    id: 'loc_menlo_park',
    name: 'Menlo Park Downtown (Santa Cruz Ave)',
    shortName: 'Menlo Park',
    category: 'city',
    categoryLabel: 'City / Downtown',
    subtitle: 'Tree-lined shopping district & Caltrain stop',
    icon: 'location_city',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    coords: [37.4530, -122.1817],
    city: 'Menlo Park, CA',
    keywords: ['menlo park', 'santa cruz ave', 'downtown']
  },
  {
    id: 'loc_berkeley',
    name: 'Berkeley (UC Berkeley / Telegraph Ave)',
    shortName: 'Berkeley',
    category: 'city',
    categoryLabel: 'College Town',
    subtitle: 'University of California campus, Telegraph & Downtown BART',
    icon: 'school',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    coords: [37.8719, -122.2585],
    city: 'Berkeley, CA',
    keywords: ['berkeley', 'uc berkeley', 'telegraph', 'east bay', 'cal']
  },
  {
    id: 'loc_oakland_downtown',
    name: 'Oakland Downtown & Jack London Square',
    shortName: 'Oakland',
    category: 'city',
    categoryLabel: 'City / Downtown',
    subtitle: 'Waterfront plaza, Uptown entertainment & BART',
    icon: 'location_city',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    coords: [37.8044, -122.2712],
    city: 'Oakland, CA',
    keywords: ['oakland', 'jack london', 'uptown', 'east bay']
  },
  {
    id: 'loc_santa_clara',
    name: 'Santa Clara (University & Great America)',
    shortName: 'Santa Clara',
    category: 'city',
    categoryLabel: 'City / Downtown',
    subtitle: 'Santa Clara University, Franklin Mall & El Camino',
    icon: 'location_city',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    coords: [37.3541, -121.9552],
    city: 'Santa Clara, CA',
    keywords: ['santa clara', 'scu', 'great america', 'el camino']
  },
  {
    id: 'loc_fremont',
    name: 'Fremont Hub & BART Station',
    shortName: 'Fremont',
    category: 'city',
    categoryLabel: 'City / Downtown',
    subtitle: 'East Bay transit hub & Mowry Avenue shopping',
    icon: 'location_city',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    coords: [37.5485, -121.9886],
    city: 'Fremont, CA',
    keywords: ['fremont', 'fremont hub', 'warm springs', 'bart']
  },

  // ================= 3. REGIONAL TRANSIT STATIONS =================
  {
    id: 'loc_palo_alto_caltrain',
    name: 'Palo Alto Caltrain Station',
    shortName: 'Palo Alto Caltrain',
    category: 'transit',
    categoryLabel: 'Transit Station',
    subtitle: 'Direct express rail to SF & San Jose + Marguerite buses',
    icon: 'directions_transit',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
    coords: [37.4431, -122.1648],
    city: 'Palo Alto, CA',
    keywords: ['palo alto caltrain', 'caltrain', 'train', 'university ave station']
  },
  {
    id: 'loc_menlo_caltrain',
    name: 'Menlo Park Caltrain Station',
    shortName: 'Menlo Park Caltrain',
    category: 'transit',
    categoryLabel: 'Transit Station',
    subtitle: 'Historic depot & Peninsula commuter rail',
    icon: 'directions_transit',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
    coords: [37.4548, -122.1824],
    city: 'Menlo Park, CA',
    keywords: ['menlo park caltrain', 'caltrain', 'station']
  },
  {
    id: 'loc_diridon_station',
    name: 'San Jose Diridon Station (Caltrain & Amtrak)',
    shortName: 'San Jose Diridon',
    category: 'transit',
    categoryLabel: 'Transit Station',
    subtitle: 'Major South Bay multi-modal rail & bus terminal',
    icon: 'train',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
    coords: [37.3300, -121.9030],
    city: 'San Jose, CA',
    keywords: ['diridon', 'san jose diridon', 'amtrak', 'caltrain', 'vta']
  },
  {
    id: 'loc_millbrae_transit',
    name: 'Millbrae Intermodal Station (BART & Caltrain)',
    shortName: 'Millbrae Station',
    category: 'transit',
    categoryLabel: 'Transit Station',
    subtitle: 'Direct transfer link to SFO Airport & BART',
    icon: 'train',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
    coords: [37.5997, -122.3867],
    city: 'Millbrae, CA',
    keywords: ['millbrae', 'bart', 'caltrain', 'sfo transfer']
  },
  {
    id: 'loc_southside_metro',
    name: 'Southside Metro Station',
    shortName: 'Southside Metro',
    category: 'transit',
    categoryLabel: 'Transit Station',
    subtitle: 'Rapid metro transit stop & bus bay',
    icon: 'train',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
    coords: [37.4340, -122.1610],
    city: 'Stanford, CA',
    keywords: ['southside', 'metro', 'station', 'subway', 'bus']
  },
  {
    id: 'loc_highland_park',
    name: 'Highland Park Commuter Lot',
    shortName: 'Highland Park Lot',
    category: 'transit',
    categoryLabel: 'Park & Ride',
    subtitle: 'Park & Ride commuter lot for student carpoolers',
    icon: 'local_parking',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
    coords: [37.4210, -122.1820],
    city: 'Stanford, CA',
    keywords: ['highland', 'park', 'commuter', 'parking', 'lot']
  },

  // ================= 4. MAJOR LANDMARKS & TECH HUBS =================
  {
    id: 'loc_apple_park',
    name: 'Apple Park (1 Apple Park Way, Cupertino)',
    shortName: 'Apple Park',
    category: 'landmark',
    categoryLabel: 'Tech Campus',
    subtitle: 'Apple Headquarters & Visitor Center cafe',
    icon: 'apartment',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    coords: [37.3346, -122.0090],
    city: 'Cupertino, CA',
    keywords: ['apple', 'apple park', 'cupertino', 'spaceship']
  },
  {
    id: 'loc_googleplex',
    name: 'Googleplex (1600 Amphitheatre Pkwy, Mountain View)',
    shortName: 'Googleplex',
    category: 'landmark',
    categoryLabel: 'Tech Campus',
    subtitle: 'Google Global Headquarters & Shoreline park',
    icon: 'apartment',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    coords: [37.4220, -122.0841],
    city: 'Mountain View, CA',
    keywords: ['google', 'googleplex', 'amphitheatre', 'mountain view']
  },
  {
    id: 'loc_meta_hq',
    name: 'Meta Headquarters (1 Hacker Way, Menlo Park)',
    shortName: 'Meta HQ',
    category: 'landmark',
    categoryLabel: 'Tech Campus',
    subtitle: 'Meta / Facebook headquarters campus',
    icon: 'apartment',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    coords: [37.4848, -122.1484],
    city: 'Menlo Park, CA',
    keywords: ['meta', 'facebook', '1 hacker way', 'menlo park']
  },
  {
    id: 'loc_santana_row',
    name: 'Santana Row & Valley Fair Mall, San Jose',
    shortName: 'Santana Row',
    category: 'landmark',
    categoryLabel: 'Shopping & Dining',
    subtitle: 'Upscale outdoor shopping, cinema & dining boulevard',
    icon: 'shopping_bag',
    badgeColor: 'bg-pink-100 text-pink-800 border-pink-300',
    coords: [37.3216, -121.9478],
    city: 'San Jose, CA',
    keywords: ['santana row', 'valley fair', 'mall', 'shopping', 'san jose']
  },
  {
    id: 'loc_stanford_mall',
    name: 'Stanford Shopping Center, Palo Alto',
    shortName: 'Stanford Mall',
    category: 'landmark',
    categoryLabel: 'Shopping Center',
    subtitle: 'Open-air shopping promenade & dining',
    icon: 'shopping_cart',
    badgeColor: 'bg-pink-100 text-pink-800 border-pink-300',
    coords: [37.4438, -122.1718],
    city: 'Palo Alto, CA',
    keywords: ['stanford shopping center', 'stanford mall', 'shopping', 'el camino']
  },
  {
    id: 'loc_levis_stadium',
    name: "Levi's Stadium, Santa Clara",
    shortName: "Levi's Stadium",
    category: 'landmark',
    categoryLabel: 'Sports Arena',
    subtitle: 'Home of San Francisco 49ers & concert arena',
    icon: 'stadium',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
    coords: [37.4033, -121.9698],
    city: 'Santa Clara, CA',
    keywords: ['levis stadium', '49ers', 'stadium', 'concert', 'santa clara']
  },
  {
    id: 'loc_golden_gate',
    name: 'Golden Gate Bridge Welcome Center, San Francisco',
    shortName: 'Golden Gate Bridge',
    category: 'landmark',
    categoryLabel: 'Landmark',
    subtitle: 'Iconic suspension bridge & Presidio scenic vista',
    icon: 'bridge',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
    coords: [37.8077, -122.4746],
    city: 'San Francisco, CA',
    keywords: ['golden gate', 'bridge', 'presidio', 'san francisco']
  },

  // ================= 5. STUDENT HOUSING & APARTMENTS =================
  {
    id: 'loc_verge',
    name: 'The Verge Apartments (Clubhouse)',
    shortName: 'The Verge Clubhouse',
    category: 'housing',
    categoryLabel: 'Student Housing',
    subtitle: 'Off-campus student apartments · West corridor',
    icon: 'home_work',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    coords: [37.4180, -122.1790],
    city: 'Stanford, CA',
    keywords: ['verge', 'clubhouse', 'apartments', 'housing', 'west']
  },
  {
    id: 'loc_oakwood',
    name: 'Oakwood Apartments',
    shortName: 'Oakwood',
    category: 'housing',
    categoryLabel: 'Student Housing',
    subtitle: 'Popular student residential community · 1.7 mi to Hub',
    icon: 'apartment',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    coords: [37.4180, -122.1790],
    city: 'Stanford, CA',
    keywords: ['oakwood', 'apartments', 'dorms', 'housing']
  },
  {
    id: 'loc_westwood',
    name: 'Westwood Commons',
    shortName: 'Westwood',
    category: 'housing',
    categoryLabel: 'Student Housing',
    subtitle: 'Off-campus student apartments · South corridor',
    icon: 'holiday_village',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    coords: [37.4230, -122.1660],
    city: 'Stanford, CA',
    keywords: ['westwood', 'commons', 'apartments', 'living']
  },
  {
    id: 'loc_dorm_north',
    name: 'Dormitory North / Off-Campus Quad',
    shortName: 'Dormitory North',
    category: 'housing',
    categoryLabel: 'Student Housing',
    subtitle: 'North campus student residence halls',
    icon: 'domain',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    coords: [37.4350, -122.1720],
    city: 'Stanford, CA',
    keywords: ['dormitory', 'north', 'quad', 'residence', 'dorms']
  },
  {
    id: 'loc_college_park',
    name: 'College Park Student Dorms',
    shortName: 'College Park',
    category: 'housing',
    categoryLabel: 'Student Housing',
    subtitle: 'East campus undergraduate living',
    icon: 'cottage',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    coords: [37.4220, -122.1580],
    city: 'Stanford, CA',
    keywords: ['college', 'park', 'dorms', 'student']
  },
  {
    id: 'loc_escondido',
    name: 'Escondido Village Graduate Housing (EVGR)',
    shortName: 'Escondido Village',
    category: 'housing',
    categoryLabel: 'Graduate Housing',
    subtitle: 'Graduate student residences & mid-rise flats',
    icon: 'apartment',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    coords: [37.4250, -122.1530],
    city: 'Stanford, CA',
    keywords: ['escondido', 'village', 'evgr', 'graduate', 'housing']
  },
  {
    id: 'loc_raines',
    name: 'Raines Student Housing',
    shortName: 'Raines',
    category: 'housing',
    categoryLabel: 'Student Housing',
    subtitle: 'West campus graduate apartments',
    icon: 'home',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    coords: [37.4290, -122.1810],
    city: 'Stanford, CA',
    keywords: ['raines', 'housing', 'apartments']
  },
  {
    id: 'loc_mirrielees',
    name: 'Mirrielees Dormitory',
    shortName: 'Mirrielees',
    category: 'housing',
    categoryLabel: 'Student Housing',
    subtitle: 'Upperclass residential hall',
    icon: 'door_front',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    coords: [37.4240, -122.1570],
    city: 'Stanford, CA',
    keywords: ['mirrielees', 'dorm', 'residence']
  },
  {
    id: 'loc_stanford_west',
    name: 'Stanford West Apartments',
    shortName: 'Stanford West',
    category: 'housing',
    categoryLabel: 'Residential',
    subtitle: 'Northwest residential neighborhood',
    icon: 'holiday_village',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    coords: [37.4380, -122.1790],
    city: 'Stanford, CA',
    keywords: ['stanford', 'west', 'apartments']
  },

  // ================= 6. CAMPUS GATES & UNIVERSITY ENTRANCES =================
  {
    id: 'loc_gate1_main',
    name: 'Gate 1 - Main Campus Gate',
    shortName: 'Gate 1 (Main Gate)',
    category: 'gate',
    categoryLabel: 'Campus Gate',
    subtitle: 'Main university gate · Palm Drive & Oval Concourse',
    icon: 'account_balance',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
    coords: [37.4285, -122.1685],
    city: 'Stanford, CA',
    keywords: ['gate 1', 'main gate', 'main campus', 'hub 1', 'oval', 'palm drive']
  },
  {
    id: 'loc_gate2_stem',
    name: 'Gate 2 - STEM Quad & Engineering',
    shortName: 'Gate 2 (STEM)',
    category: 'gate',
    categoryLabel: 'Campus Gate',
    subtitle: 'Engineering, Computer Science & Science complex',
    icon: 'computer',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
    coords: [37.4300, -122.1730],
    city: 'Stanford, CA',
    keywords: ['gate 2', 'stem', 'engineering', 'cs', 'quad', 'tech']
  },
  {
    id: 'loc_gate3_east',
    name: 'Gate 3 - East Housing & Bookstore',
    shortName: 'Gate 3 (East)',
    category: 'gate',
    categoryLabel: 'Campus Gate',
    subtitle: 'Tressider Union, campus bookstore & East residences',
    icon: 'menu_book',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
    coords: [37.4245, -122.1620],
    city: 'Stanford, CA',
    keywords: ['gate 3', 'east', 'bookstore', 'tressider', 'housing']
  },
  {
    id: 'loc_gate4_athletics',
    name: 'Gate 4 - South Athletics Complex',
    shortName: 'Gate 4 (Athletics)',
    category: 'gate',
    categoryLabel: 'Campus Gate',
    subtitle: 'Stadium, Arrillaga Center & sports grounds',
    icon: 'fitness_center',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
    coords: [37.4200, -122.1650],
    city: 'Stanford, CA',
    keywords: ['gate 4', 'athletics', 'south', 'stadium', 'sports', 'gym']
  },
  {
    id: 'loc_gate5_med',
    name: 'Gate 5 - West Medical Center',
    shortName: 'Gate 5 (Medical)',
    category: 'gate',
    categoryLabel: 'Campus Gate',
    subtitle: 'School of Medicine & Stanford Hospital',
    icon: 'local_hospital',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
    coords: [37.4345, -122.1750],
    city: 'Stanford, CA',
    keywords: ['gate 5', 'medical', 'hospital', 'health', 'west', 'clinic']
  },
  {
    id: 'loc_north_arts',
    name: 'North Arts Plaza',
    shortName: 'North Arts Plaza',
    category: 'gate',
    categoryLabel: 'Campus Gate',
    subtitle: 'Cantor Arts Center & Bing Concert Hall',
    icon: 'palette',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
    coords: [37.4330, -122.1700],
    city: 'Stanford, CA',
    keywords: ['north arts', 'arts plaza', 'bing', 'cantor', 'museum']
  },
  {
    id: 'loc_athletics_arena',
    name: 'Athletics Arena Drop',
    shortName: 'Athletics Arena',
    category: 'gate',
    categoryLabel: 'Campus Gate',
    subtitle: 'Maples Pavilion & student rec entrance',
    icon: 'sports_basketball',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
    coords: [37.4260, -122.1580],
    city: 'Stanford, CA',
    keywords: ['athletics', 'arena', 'maples', 'pavilion', 'sports']
  },
  {
    id: 'loc_health_sciences',
    name: 'Health Sciences Center',
    shortName: 'Health Sciences',
    category: 'gate',
    categoryLabel: 'Campus Gate',
    subtitle: 'Biomedical labs & medical classrooms',
    icon: 'medication',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
    coords: [37.4340, -122.1740],
    city: 'Stanford, CA',
    keywords: ['health', 'sciences', 'med', 'biomed', 'clinic']
  },

  // ================= 7. ACADEMIC HUBS & LANDMARKS =================
  {
    id: 'loc_main_quad',
    name: 'Main Quad, Stanford University',
    shortName: 'Main Quad',
    category: 'hub',
    categoryLabel: 'Academic Hub',
    subtitle: 'Memorial Church & central academic departments',
    icon: 'school',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
    coords: [37.4275, -122.1697],
    city: 'Stanford, CA',
    keywords: ['main quad', 'quad', 'memorial church', 'classes']
  },
  {
    id: 'loc_green_library',
    name: 'Green Library & Student Union',
    shortName: 'Green Library',
    category: 'hub',
    categoryLabel: 'Academic Hub',
    subtitle: 'Central study corridors & research halls',
    icon: 'local_library',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
    coords: [37.4270, -122.1700],
    city: 'Stanford, CA',
    keywords: ['green library', 'library', 'study', 'union']
  },
  {
    id: 'loc_oval',
    name: 'The Oval & Palm Drive',
    shortName: 'The Oval',
    category: 'hub',
    categoryLabel: 'Landmark',
    subtitle: 'Scenic campus entrance roundabout',
    icon: 'park',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
    coords: [37.4300, -122.1685],
    city: 'Stanford, CA',
    keywords: ['oval', 'palm drive', 'entrance']
  }
];

// Alias for backward compatibility
export const ALL_CAMPUS_LOCATIONS = ALL_LOCATIONS;

// Smart search across all locations (campus + regional + cities + transit)
export function searchCampusLocations(query, locationType = 'any', limit = 8) {
  const clean = (query || '').trim().toLowerCase();

  let matches = ALL_LOCATIONS;

  if (clean) {
    matches = matches.filter(loc => {
      const nameMatch = loc.name.toLowerCase().includes(clean);
      const shortMatch = loc.shortName.toLowerCase().includes(clean);
      const subMatch = loc.subtitle.toLowerCase().includes(clean);
      const cityMatch = loc.city?.toLowerCase().includes(clean);
      const keywordMatch = loc.keywords?.some(kw => kw.toLowerCase().includes(clean));
      return nameMatch || shortMatch || subMatch || cityMatch || keywordMatch;
    });
  } else {
    // Default smart ordering based on pickup or destination
    if (locationType === 'pickup') {
      matches = [
        ...ALL_LOCATIONS.filter(l => l.category === 'housing'),
        ...ALL_LOCATIONS.filter(l => l.category === 'city'),
        ...ALL_LOCATIONS.filter(l => l.category === 'transit'),
        ...ALL_LOCATIONS.filter(l => l.category === 'airport'),
        ...ALL_LOCATIONS.filter(l => l.category === 'gate')
      ];
    } else if (locationType === 'destination') {
      matches = [
        ...ALL_LOCATIONS.filter(l => l.category === 'gate'),
        ...ALL_LOCATIONS.filter(l => l.category === 'airport'),
        ...ALL_LOCATIONS.filter(l => l.category === 'city'),
        ...ALL_LOCATIONS.filter(l => l.category === 'landmark'),
        ...ALL_LOCATIONS.filter(l => l.category === 'transit'),
        ...ALL_LOCATIONS.filter(l => l.category === 'housing')
      ];
    }
  }

  return matches.slice(0, limit);
}
