import { RiskZone } from '@/types';

export const RISK_ZONES: RiskZone[] = [
  /* ── NORTH CHENNAI ──────────────────────────────────── */
  { id: 'nc1', name: 'Royapuram Harbour Alleys', risk_score: 9, factors: { lighting: 'Poor', incidents: 'High' }, centroid: [13.114, 80.294], coordinates: [[13.118, 80.290], [13.118, 80.298], [13.110, 80.298], [13.110, 80.290]] },
  { id: 'nc2', name: 'Vyasarpadi Jeeva Buffer', risk_score: 8, factors: { lighting: 'Minimal', incidents: 'High' }, centroid: [13.110, 80.255], coordinates: [[13.115, 80.250], [13.115, 80.260], [13.105, 80.260], [13.105, 80.250]] },
  { id: 'nc3', name: 'Tondiarpet Rail Corridor', risk_score: 7, factors: { lighting: 'Poor', incidents: 'Medium' }, centroid: [13.125, 80.285], coordinates: [[13.130, 80.280], [13.130, 80.290], [13.120, 80.290], [13.120, 80.280]] },
  { id: 'nc4', name: 'Manali Industrial Rim', risk_score: 6, factors: { lighting: 'Poor', incidents: 'Low' }, centroid: [13.165, 80.265], coordinates: [[13.170, 80.260], [13.170, 80.270], [13.160, 80.270], [13.160, 80.260]] },
  { id: 'nc5', name: 'Perambur Loco Shed Dark Zone', risk_score: 7, factors: { lighting: 'Poor', incidents: 'Low' }, centroid: [13.102, 80.240], coordinates: [[13.106, 80.235], [13.106, 80.245], [13.098, 80.245], [13.098, 80.235]] },
  { id: 'nc6', name: 'Madhavaram Truck Terminal Buffer', risk_score: 8, factors: { lighting: 'Minimal', incidents: 'Medium' }, centroid: [13.145, 80.235], coordinates: [[13.150, 80.230], [13.150, 80.240], [13.140, 80.240], [13.140, 80.230]] },
  { id: 'nc7', name: 'Kolathur Alleys', risk_score: 6, factors: { lighting: 'Minimal', incidents: 'Medium' }, centroid: [13.125, 80.211], coordinates: [[13.129, 80.207], [13.129, 80.215], [13.121, 80.215], [13.121, 80.207]] },

  /* ── CENTRAL CHENNAI ────────────────────────────────── */
  { id: 'cc1', name: 'Sowcarpet Narrow Lanes', risk_score: 8, factors: { lighting: 'Poor', incidents: 'Medium' }, centroid: [13.092, 80.278], coordinates: [[13.095, 80.274], [13.095, 80.282], [13.089, 80.282], [13.089, 80.274]] },
  { id: 'cc2', name: 'Pudupet Junk Market', risk_score: 9, factors: { lighting: 'Poor', incidents: 'High' }, centroid: [13.072, 80.268], coordinates: [[13.075, 80.264], [13.075, 80.272], [13.069, 80.272], [13.069, 80.264]] },
  { id: 'cc3', name: 'Egmore Marshy Alleys', risk_score: 7, factors: { lighting: 'Minimal', incidents: 'Medium' }, centroid: [13.078, 80.258], coordinates: [[13.082, 80.254], [13.082, 80.262], [13.074, 80.262], [13.074, 80.254]] },
  { id: 'cc4', name: 'Chetpet Railway Border', risk_score: 6, factors: { lighting: 'Poor', incidents: 'Medium' }, centroid: [13.068, 80.245], coordinates: [[13.072, 80.240], [13.072, 80.250], [13.064, 80.250], [13.064, 80.240]] },
  { id: 'cc5', name: 'Purasawalkam Back Streets', risk_score: 6, factors: { lighting: 'Minimal', incidents: 'Medium' }, centroid: [13.088, 80.252], coordinates: [[13.092, 80.248], [13.092, 80.256], [13.084, 80.256], [13.084, 80.248]] },
  { id: 'cc6', name: 'Kilpauk Medical College Rim', risk_score: 5, factors: { lighting: 'Minimal', incidents: 'Low' }, centroid: [13.076, 80.243], coordinates: [[13.080, 80.239], [13.080, 80.247], [13.072, 80.247], [13.072, 80.239]] },
  { id: 'cc7', name: 'Choolai High Tension Line', risk_score: 7, factors: { lighting: 'Poor', incidents: 'Medium' }, centroid: [13.088, 80.265], coordinates: [[13.092, 80.261], [13.092, 80.269], [13.084, 80.269], [13.084, 80.261]] },

  /* ── WEST CHENNAI ───────────────────────────────────── */
  { id: 'wc1', name: 'Koyambedu Market Alleys', risk_score: 8, factors: { lighting: 'Minimal', incidents: 'High' }, centroid: [13.071, 80.191], coordinates: [[13.075, 80.187], [13.075, 80.195], [13.067, 80.195], [13.067, 80.187]] },
  { id: 'wc2', name: 'Ambattur Estate Dark Zone', risk_score: 7, factors: { lighting: 'Poor', incidents: 'Medium' }, centroid: [13.090, 80.165], coordinates: [[13.095, 80.160], [13.095, 80.170], [13.085, 80.170], [13.085, 80.160]] },
  { id: 'wc3', name: 'Villivakkam Railway Overpass', risk_score: 7, factors: { lighting: 'Poor', incidents: 'Medium' }, centroid: [13.105, 80.205], coordinates: [[13.109, 80.200], [13.109, 80.210], [13.101, 80.210], [13.101, 80.200]] },
  { id: 'wc4', name: 'Vanagaram Bypass Rim', risk_score: 6, factors: { lighting: 'Minimal', incidents: 'Low' }, centroid: [13.045, 80.165], coordinates: [[13.050, 80.160], [13.050, 80.170], [13.040, 80.170], [13.040, 80.160]] },
  { id: 'wc5', name: 'Mogappair Service Road', risk_score: 6, factors: { lighting: 'Minimal', incidents: 'Low' }, centroid: [13.085, 80.185], coordinates: [[13.089, 80.181], [13.089, 80.189], [13.081, 80.189], [13.081, 80.181]] },

  /* ── SOUTH CHENNAI ──────────────────────────────────── */
  { id: 'sc1', name: 'Velachery Marsh Alleys', risk_score: 7, factors: { lighting: 'Minimal', incidents: 'Medium' }, centroid: [12.981, 80.223], coordinates: [[12.985, 80.219], [12.985, 80.227], [12.977, 80.227], [12.977, 80.219]] },
  { id: 'sc2', name: 'Perungudi Buffer', risk_score: 8, factors: { lighting: 'Poor', incidents: 'Medium' }, centroid: [12.965, 80.245], coordinates: [[12.970, 80.240], [12.970, 80.250], [12.960, 80.250], [12.960, 80.240]] },
  { id: 'sc3', name: 'Sholinganallur Outer Link', risk_score: 6, factors: { lighting: 'Poor', incidents: 'Low' }, centroid: [12.902, 80.225], coordinates: [[12.906, 80.221], [12.906, 80.229], [12.898, 80.229], [12.898, 80.221]] },
  { id: 'sc4', name: 'Karapakkam Dark Stretch', risk_score: 7, factors: { lighting: 'Poor', incidents: 'Medium' }, centroid: [12.918, 80.231], coordinates: [[12.922, 80.227], [12.922, 80.235], [12.914, 80.235], [12.914, 80.227]] },
  { id: 'sc5', name: 'Navallur Bypass Alleys', risk_score: 7, factors: { lighting: 'Minimal', incidents: 'Medium' }, centroid: [12.845, 80.225], coordinates: [[12.850, 80.220], [12.850, 80.230], [12.840, 80.230], [12.840, 80.220]] },
  { id: 'sc6', name: 'Medavakkam High Rd Alleys', risk_score: 6, factors: { lighting: 'Minimal', incidents: 'Medium' }, centroid: [12.915, 80.191], coordinates: [[12.919, 80.187], [12.919, 80.195], [12.911, 80.195], [12.911, 80.187]] },

  /* ── METRO CONSTRUCTION / SENSITIVE ZONES ───────────── */
  { id: 'mt1', name: 'Kodambakkam Metro Site Buffer', risk_score: 8, factors: { lighting: 'Poor', incidents: 'Medium' }, centroid: [13.051, 80.221], coordinates: [[13.055, 80.217], [13.055, 80.225], [13.047, 80.225], [13.047, 80.217]] },
  { id: 'mt2', name: 'Valasaravakkam Dark Corridor', risk_score: 7, factors: { lighting: 'Poor', incidents: 'Low' }, centroid: [13.040, 80.175], coordinates: [[13.044, 80.171], [13.044, 80.179], [13.036, 80.179], [13.036, 80.171]] },
  { id: 'mt3', name: 'Alapakkam High Tension Zone', risk_score: 8, factors: { lighting: 'Poor', incidents: 'High' }, centroid: [13.045, 80.161], coordinates: [[13.049, 80.157], [13.049, 80.165], [13.041, 80.165], [13.041, 80.157]] },
  { id: 'mt4', name: 'Ramapuram IT Buffer Alleys', risk_score: 6, factors: { lighting: 'Minimal', incidents: 'Medium' }, centroid: [13.025, 80.178], coordinates: [[13.029, 80.174], [13.029, 80.182], [13.021, 80.182], [13.021, 80.174]] },
  { id: 'mt5', name: 'Manapakkam Backstreets', risk_score: 6, factors: { lighting: 'Minimal', incidents: 'Low' }, centroid: [13.018, 80.168], coordinates: [[13.022, 80.164], [13.022, 80.172], [13.014, 80.172], [13.014, 80.164]] },

  /* ── ECR / COASTAL GAPS ─────────────────────────────── */
  { id: 'ec1', name: 'Uthandi Coastal Rim', risk_score: 8, factors: { lighting: 'Poor', incidents: 'High' }, centroid: [12.871, 80.250], coordinates: [[12.875, 80.245], [12.875, 80.255], [12.867, 80.255], [12.867, 80.245]] },
  { id: 'ec2', name: 'Akkarai Bypass Patch', risk_score: 7, factors: { lighting: 'Poor', incidents: 'Medium' }, centroid: [12.905, 80.248], coordinates: [[12.909, 80.244], [12.909, 80.252], [12.901, 80.252], [12.901, 80.244]] },
  { id: 'ec3', name: 'Injambakkam Dark Alleys', risk_score: 6, factors: { lighting: 'Minimal', incidents: 'Medium' }, centroid: [12.925, 80.251], coordinates: [[12.929, 80.247], [12.929, 80.255], [12.921, 80.255], [12.921, 80.247]] },
  { id: 'ec4', name: 'Kottivakkam Beach Path', risk_score: 5, factors: { lighting: 'Minimal', incidents: 'Low' }, centroid: [12.968, 80.263], coordinates: [[12.972, 80.259], [12.972, 80.267], [12.964, 80.267], [12.964, 80.259]] },

  /* ── SOUTHERN SUBURBS DENSE ─────────────────────────── */
  { id: 'ps1', name: 'Pallavaram Hill Area Rim', risk_score: 9, factors: { lighting: 'Poor', incidents: 'High' }, centroid: [12.968, 80.125], coordinates: [[12.972, 80.121], [12.972, 80.129], [12.964, 80.129], [12.964, 80.121]] },
  { id: 'ps2', name: 'Anakaputhur Bank Alleys', risk_score: 8, factors: { lighting: 'Poor', incidents: 'Medium' }, centroid: [12.985, 80.115], coordinates: [[12.989, 80.111], [12.989, 80.119], [12.981, 80.119], [12.981, 80.111]] },
  { id: 'ps3', name: 'Pammal Dark Stretch', risk_score: 7, factors: { lighting: 'Minimal', incidents: 'Medium' }, centroid: [12.975, 80.138], coordinates: [[12.979, 80.134], [12.979, 80.142], [12.971, 80.142], [12.971, 80.134]] },
  { id: 'ps4', name: 'Sembakkam Outer corridor', risk_score: 6, factors: { lighting: 'Minimal', incidents: 'Low' }, centroid: [12.925, 80.165], coordinates: [[12.929, 80.161], [12.929, 80.169], [12.921, 80.169], [12.921, 80.161]] },
  { id: 'ps5', name: 'Chitlapakkam Lake Rim', risk_score: 7, factors: { lighting: 'Poor', incidents: 'Medium' }, centroid: [12.932, 80.142], coordinates: [[12.936, 80.138], [12.936, 80.146], [12.928, 80.146], [12.928, 80.138]] },

  /* ── TAMIL NADU CITIES (Legacy) ─────────────────────── */
  { id: 'md1', name: 'Madurai Simmakkal Narrow Lanes', risk_score: 8, factors: { lighting: 'Poor', incidents: 'High' }, centroid: [9.925, 78.121], coordinates: [[9.930, 78.115], [9.930, 78.127], [9.920, 78.127], [9.920, 78.115]] },
  { id: 'cb1', name: 'Coimbatore Ukkadam Junction', risk_score: 8, factors: { lighting: 'Poor', incidents: 'High' }, centroid: [10.992, 76.960], coordinates: [[10.997, 76.955], [10.997, 76.965], [10.987, 76.965], [10.987, 76.955]] },
  { id: 'tr1', name: 'Trichy Gandhi Market Surroundings', risk_score: 7, factors: { lighting: 'Minimal', incidents: 'Medium' }, centroid: [10.825, 78.695], coordinates: [[10.830, 78.690], [10.830, 78.700], [10.820, 78.700], [10.820, 78.690]] },
];
