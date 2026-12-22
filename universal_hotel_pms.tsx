import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  LayoutDashboard,
  ConciergeBell,
  CalendarCheck,
  BedDouble,
  Users,
  Sparkles,
  Wrench,
  LifeBuoy,
  UtensilsCrossed,
  Receipt,
  ShieldCheck,
  BarChart3,
  Settings,
  Bell,
  Search,
  Plus,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  LogIn,
  LogOut,
  Printer,
  Download,
  RefreshCw,
  Menu,
  X,
  Eye,
  EyeOff,
  Building2,
  CreditCard,
  FileText,
  ChevronRight,
  Lock,
  ArrowUpRight,
  Check,
  Ban,
  Edit3,
  Trash2,
  PlusCircle,
  Info
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

// ============================================================================
// CONSTANTS & DEMO DATA FACTORY
// ============================================================================

const STORAGE_KEY = 'universal_hotel_pms_v1';

const CURRENCIES = {
  NGN: { symbol: '₦', label: 'Nigerian Naira (NGN)' },
  USD: { symbol: '$', label: 'US Dollar (USD)' },
  EUR: { symbol: '€', label: 'Euro (EUR)' },
  GBP: { symbol: '£', label: 'British Pound (GBP)' },
  ZAR: { symbol: 'R', label: 'South African Rand (ZAR)' },
  KES: { symbol: 'KSh', label: 'Kenyan Shilling (KES)' },
  GHS: { symbol: '₵', label: 'Ghanaian Cedi (GHS)' }
};

const ROLES = [
  'Administrator',
  'General Manager',
  'Receptionist',
  'Housekeeping Supervisor',
  'Housekeeping Employee',
  'Maintenance Technician',
  'Restaurant Employee',
  'Accountant'
];

const PAYMENT_METHODS = ['Bank Transfer', 'POS Terminal', 'Cash', 'Corporate Invoice', 'Online Link (External)'];

const ACCENT_THEMES = {
  indigo: { name: 'Indigo', primary: 'bg-indigo-600', hover: 'hover:bg-indigo-700', text: 'text-indigo-600', ring: 'ring-indigo-500', soft: 'bg-indigo-50 text-indigo-700 border-indigo-200', hex: '#4f46e5' },
  emerald: { name: 'Emerald', primary: 'bg-emerald-600', hover: 'hover:bg-emerald-700', text: 'text-emerald-600', ring: 'ring-emerald-500', soft: 'bg-emerald-50 text-emerald-700 border-emerald-200', hex: '#059669' },
  slate: { name: 'Slate', primary: 'bg-slate-800', hover: 'hover:bg-slate-900', text: 'text-slate-800', ring: 'ring-slate-500', soft: 'bg-slate-100 text-slate-800 border-slate-300', hex: '#1e293b' },
  amber: { name: 'Amber', primary: 'bg-amber-600', hover: 'hover:bg-amber-700', text: 'text-amber-600', ring: 'ring-amber-500', soft: 'bg-amber-50 text-amber-700 border-amber-200', hex: '#d97706' }
};

const todayStr = () => new Date().toISOString().split('T')[0];
const offsetDate = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
};
const uid = (prefix) => `${prefix}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

function createInitialData() {
  const today = todayStr();
  return {
    settings: {
      hotelName: 'Grand Meridian Suites',
      logoInitials: 'GM',
      address: '14 Harbour Boulevard, Victoria Island',
      phone: '+234 800 555 0199',
      email: 'reservations@meridian-demo.example',
      currency: 'NGN',
      timezone: 'Africa/Lagos',
      checkInTime: '14:00',
      checkOutTime: '12:00',
      taxRate: 7.5,
      serviceChargeRate: 10,
      accentTheme: 'indigo',
      restaurantModuleEnabled: true,
      departments: ['Front Office', 'Housekeeping', 'Maintenance', 'Food & Beverage', 'Guest Services', 'Accounts']
    },
    roomCategories: [
      { id: 'cat-std', name: 'Standard', basePrice: 65000, capacity: 2 },
      { id: 'cat-dlx', name: 'Deluxe', basePrice: 95000, capacity: 2 },
      { id: 'cat-exc', name: 'Executive', basePrice: 135000, capacity: 3 },
      { id: 'cat-ste', name: 'Suite', basePrice: 220000, capacity: 4 }
    ],
    rooms: [
      { id: 'r101', number: '101', category: 'Standard', price: 65000, capacity: 2, amenities: ['Wi-Fi', 'AC', 'Smart TV', 'Coffee Maker'], status: 'Available', housekeepingStatus: 'Clean & Inspected', maintenanceStatus: 'Good', currentGuestId: null, archived: false, history: [{ date: offsetDate(-2), note: 'Inspected and cleared by Housekeeping Supervisor' }] },
      { id: 'r102', number: '102', category: 'Standard', price: 65000, capacity: 2, amenities: ['Wi-Fi', 'AC', 'Smart TV'], status: 'Occupied', housekeepingStatus: 'Occupied', maintenanceStatus: 'Good', currentGuestId: 'g1', archived: false, history: [{ date: offsetDate(-1), note: 'Checked in by Receptionist (Amina Bello)' }] },
      { id: 'r103', number: '103', category: 'Standard', price: 65000, capacity: 2, amenities: ['Wi-Fi', 'AC', 'Desk'], status: 'Cleaning', housekeepingStatus: 'In Progress', maintenanceStatus: 'Good', currentGuestId: null, archived: false, history: [{ date: today, note: 'Checked out; awaiting housekeeping completion' }] },
      { id: 'r201', number: '201', category: 'Deluxe', price: 95000, capacity: 2, amenities: ['Wi-Fi', 'AC', 'Mini Bar', 'Balcony'], status: 'Reserved', housekeepingStatus: 'Clean & Inspected', maintenanceStatus: 'Good', currentGuestId: null, archived: false, history: [{ date: today, note: 'Reserved for incoming arrival today' }] },
      { id: 'r202', number: '202', category: 'Deluxe', price: 95000, capacity: 2, amenities: ['Wi-Fi', 'AC', 'Mini Bar', 'Smart TV'], status: 'Occupied', housekeepingStatus: 'Occupied', maintenanceStatus: 'Good', currentGuestId: 'g2', archived: false, history: [{ date: offsetDate(-2), note: 'Checked in via Corporate Booking' }] },
      { id: 'r203', number: '203', category: 'Deluxe', price: 95000, capacity: 2, amenities: ['Wi-Fi', 'AC', 'Balcony', 'Bathtub'], status: 'Available', housekeepingStatus: 'Clean & Inspected', maintenanceStatus: 'Good', currentGuestId: null, archived: false, history: [] },
      { id: 'r301', number: '301', category: 'Executive', price: 135000, capacity: 3, amenities: ['Wi-Fi', 'AC', 'Lounge Area', 'Espresso Machine'], status: 'Available', housekeepingStatus: 'Clean & Inspected', maintenanceStatus: 'Good', currentGuestId: null, archived: false, history: [] },
      { id: 'r302', number: '302', category: 'Executive', price: 135000, capacity: 3, amenities: ['Wi-Fi', 'AC', 'Workspace', 'City View'], status: 'Maintenance', housekeepingStatus: 'Clean & Inspected', maintenanceStatus: 'AC Repair Open', currentGuestId: null, archived: false, history: [{ date: today, note: 'Blocked for AC compressor servicing' }] },
      { id: 'r303', number: '303', category: 'Executive', price: 135000, capacity: 3, amenities: ['Wi-Fi', 'AC', 'Mini Bar', 'Safe'], status: 'Occupied', housekeepingStatus: 'Occupied', maintenanceStatus: 'Good', currentGuestId: 'g3', archived: false, history: [] },
      { id: 'r401', number: '401', category: 'Suite', price: 220000, capacity: 4, amenities: ['Wi-Fi', 'AC', 'Living Room', 'Jacuzzi', 'Sea View'], status: 'Available', housekeepingStatus: 'Clean & Inspected', maintenanceStatus: 'Good', currentGuestId: null, archived: false, history: [] },
      { id: 'r402', number: '402', category: 'Suite', price: 220000, capacity: 4, amenities: ['Wi-Fi', 'AC', 'Dining Area', 'Kitchenette', 'Balcony'], status: 'Reserved', housekeepingStatus: 'Clean & Inspected', maintenanceStatus: 'Good', currentGuestId: null, archived: false, history: [] },
      { id: 'r403', number: '403', category: 'Suite', price: 220000, capacity: 4, amenities: ['Wi-Fi', 'AC', 'Private Terrace', 'Smart TV'], status: 'Out of service', housekeepingStatus: 'Pending', maintenanceStatus: 'Plumbing Overhaul', currentGuestId: null, archived: false, history: [] }
    ],
    guests: [
      { id: 'g1', ref: 'GST-1001', name: 'Chinedu Okafor', phone: '+234 803 111 2233', email: 'c.okafor@example.com', idType: 'National ID', idNumber: 'NIN-48291038472', preferences: 'High floor, feather pillows', complaints: 'None', specialRequests: 'Late checkout requested', staysCount: 4 },
      { id: 'g2', ref: 'GST-1002', name: 'Sarah Jenkins', phone: '+44 7700 900077', email: 's.jenkins@example.com', idType: 'Passport', idNumber: 'GBR-88492011', preferences: 'Non-smoking, sparkling water', complaints: 'Wi-Fi briefly slow on Day 1', specialRequests: 'Airport shuttle on departure', staysCount: 2 },
      { id: 'g3', ref: 'GST-1003', name: 'Tunde Adeyemi', phone: '+234 809 444 5566', email: 'tunde.a@example.com', idType: 'Driver License', idNumber: 'LAG-90218493', preferences: 'Early breakfast tray', complaints: 'None', specialRequests: 'Extra bath towels', staysCount: 6 },
      { id: 'g4', ref: 'GST-1004', name: 'Elena Rostova', phone: '+1 415 555 0144', email: 'elena.r@example.com', idType: 'Passport', idNumber: 'USA-55412980', preferences: 'Quiet wing', complaints: 'None', specialRequests: 'Vegan breakfast options', staysCount: 1 },
      { id: 'g5', ref: 'GST-1005', name: 'Kemi Balogun', phone: '+234 802 777 8899', email: 'kemi.b@example.com', idType: 'National ID', idNumber: 'NIN-77120495811', preferences: 'Ocean view if available', complaints: 'None', specialRequests: 'Honeymoon decor setup', staysCount: 3 }
    ],
    reservations: [
      { id: 'res1', ref: 'RES-2026-01', guestId: 'g1', roomCategory: 'Standard', assignedRoomId: 'r102', arrivalDate: offsetDate(-1), departureDate: offsetDate(2), guestsCount: 1, channel: 'Direct Walk-in', status: 'Checked-in', paymentStatus: 'Partial' },
      { id: 'res2', ref: 'RES-2026-02', guestId: 'g2', roomCategory: 'Deluxe', assignedRoomId: 'r202', arrivalDate: offsetDate(-2), departureDate: today, guestsCount: 2, channel: 'Corporate Portal', status: 'Checked-in', paymentStatus: 'Paid' },
      { id: 'res3', ref: 'RES-2026-03', guestId: 'g3', roomCategory: 'Executive', assignedRoomId: 'r303', arrivalDate: offsetDate(-1), departureDate: offsetDate(3), guestsCount: 2, channel: 'Website', status: 'Checked-in', paymentStatus: 'Pending' },
      { id: 'res4', ref: 'RES-2026-04', guestId: 'g4', roomCategory: 'Deluxe', assignedRoomId: 'r201', arrivalDate: today, departureDate: offsetDate(3), guestsCount: 1, channel: 'Booking Engine', status: 'Confirmed', paymentStatus: 'Paid' },
      { id: 'res5', ref: 'RES-2026-05', guestId: 'g5', roomCategory: 'Suite', assignedRoomId: 'r402', arrivalDate: today, departureDate: offsetDate(4), guestsCount: 2, channel: 'Phone', status: 'Confirmed', paymentStatus: 'Pending' }
    ],
    housekeepingTasks: [
      { id: 'hk1', ref: 'HK-301', roomId: 'r103', category: 'Checkout cleaning', description: 'Full turnover cleaning, bed linen change, sanitize bathroom', assignedTo: 'Ngozi Eze', priority: 'High', createdDate: today, dueDate: today, status: 'In progress' },
      { id: 'hk2', ref: 'HK-302', roomId: 'r202', category: 'Towel replacement', description: 'Refresh bath towels and restock toiletries', assignedTo: 'Ibrahim Musa', priority: 'Normal', createdDate: today, dueDate: today, status: 'Assigned' },
      { id: 'hk3', ref: 'HK-303', roomId: 'r402', category: 'Room inspection', description: 'Pre-arrival VIP suite check and welcome amenities', assignedTo: 'Grace Danjuma', priority: 'High', createdDate: today, dueDate: today, status: 'Awaiting inspection' }
    ],
    maintenanceTickets: [
      { id: 'mt1', ref: 'MNT-501', roomId: 'r302', category: 'Air conditioning', description: 'AC blowing warm air; compressor needs inspection', priority: 'High', assignedTo: 'Emeka Nwosu', reportedDate: today, status: 'In progress', resolutionNotes: 'Checking refrigerant levels', repairCost: 35000 },
      { id: 'mt2', ref: 'MNT-502', roomId: 'r403', category: 'Plumbing', description: 'Shower drain slow and mixer valve leak', priority: 'Urgent', assignedTo: 'Emeka Nwosu', reportedDate: offsetDate(-1), status: 'Open', resolutionNotes: '', repairCost: 48000 }
    ],
    guestRequests: [
      { id: 'gr1', guestId: 'g3', roomId: 'r303', type: 'Extra towels', description: 'Please send 2 extra bath sheets', department: 'Housekeeping', assignedTo: 'Ngozi Eze', priority: 'Normal', status: 'Pending', createdAt: today },
      { id: 'gr2', guestId: 'g2', roomId: 'r202', type: 'Transport', description: 'Airport shuttle scheduled for 15:00', department: 'Front Office', assignedTo: 'Amina Bello', priority: 'High', status: 'In progress', createdAt: today }
    ],
    menuItems: [
      { id: 'm1', name: 'Jollof Rice & Grilled Chicken', category: 'Mains', price: 14500, available: true },
      { id: 'm2', name: 'Club Sandwich & Fries', category: 'Light Bites', price: 9500, available: true },
      { id: 'm3', name: 'Grilled Tilapia & Plantain', category: 'Mains', price: 18500, available: true },
      { id: 'm4', name: 'Continental Breakfast Tray', category: 'Breakfast', price: 12000, available: true },
      { id: 'm5', name: 'Fresh Chapman / Citrus Cooler', category: 'Drinks', price: 4500, available: true },
      { id: 'm6', name: 'Bottled Sparkling Water', category: 'Drinks', price: 2500, available: true }
    ],
    restaurantOrders: [
      { id: 'ord1', ref: 'ORD-801', guestId: 'g1', roomId: 'r102', items: [{ name: 'Jollof Rice & Grilled Chicken', qty: 1, price: 14500 }, { name: 'Fresh Chapman / Citrus Cooler', qty: 1, price: 4500 }], total: 19000, assignedTo: 'Chef Samuel', prepStatus: 'Delivered', deliveryStatus: 'Delivered', postedToFolio: true, createdAt: today },
      { id: 'ord2', ref: 'ORD-802', guestId: 'g3', roomId: 'r303', items: [{ name: 'Club Sandwich & Fries', qty: 2, price: 9500 }], total: 19000, assignedTo: 'Chef Samuel', prepStatus: 'Ready', deliveryStatus: 'Pending', postedToFolio: false, createdAt: today }
    ],
    folios: [
      {
        id: 'fol1',
        guestId: 'g1',
        reservationRef: 'RES-2026-01',
        roomNumber: '102',
        charges: [
          { id: 'c1', date: offsetDate(-1), category: 'Accommodation', description: 'Standard Room (3 nights)', amount: 195000 },
          { id: 'c2', date: today, category: 'Restaurant', description: 'Room Service ORD-801', amount: 19000 }
        ],
        payments: [
          { id: 'p1', date: offsetDate(-1), method: 'Bank Transfer', amount: 100000, note: 'Deposit received' }
        ],
        discount: 0
      },
      {
        id: 'fol2',
        guestId: 'g2',
        reservationRef: 'RES-2026-02',
        roomNumber: '202',
        charges: [
          { id: 'c3', date: offsetDate(-2), category: 'Accommodation', description: 'Deluxe Room (2 nights)', amount: 190000 }
        ],
        payments: [
          { id: 'p2', date: offsetDate(-2), method: 'Corporate Invoice', amount: 190000, note: 'Paid in full' }
        ],
        discount: 0
      },
      {
        id: 'fol3',
        guestId: 'g3',
        reservationRef: 'RES-2026-03',
        roomNumber: '303',
        charges: [
          { id: 'c4', date: offsetDate(-1), category: 'Accommodation', description: 'Executive Room (4 nights)', amount: 540000 }
        ],
        payments: [],
        discount: 0
      }
    ],
    staff: [
      { id: 's1', name: 'David Adeola', role: 'Administrator', department: 'Management', email: 'admin@meridian-demo.example', active: true },
      { id: 's2', name: 'Folake Martins', role: 'General Manager', department: 'Management', email: 'gm@meridian-demo.example', active: true },
      { id: 's3', name: 'Amina Bello', role: 'Receptionist', department: 'Front Office', email: 'frontdesk@meridian-demo.example', active: true },
      { id: 's4', name: 'Grace Danjuma', role: 'Housekeeping Supervisor', department: 'Housekeeping', email: 'hk.sup@meridian-demo.example', active: true },
      { id: 's5', name: 'Ngozi Eze', role: 'Housekeeping Employee', department: 'Housekeeping', email: 'ngozi@meridian-demo.example', active: true },
      { id: 's6', name: 'Emeka Nwosu', role: 'Maintenance Technician', department: 'Maintenance', email: 'maint@meridian-demo.example', active: true },
      { id: 's7', name: 'Chef Samuel', role: 'Restaurant Employee', department: 'Food & Beverage', email: 'kitchen@meridian-demo.example', active: true },
      { id: 's8', name: 'Yusuf Garba', role: 'Accountant', department: 'Accounts', email: 'accounts@meridian-demo.example', active: true }
    ],
    notifications: [
      { id: 'n1', text: 'Room 103 moved to Cleaning after checkout.', time: '10:15 AM', read: false, type: 'housekeeping' },
      { id: 'n2', text: 'Maintenance ticket MNT-501 opened for Room 302 (AC).', time: '09:42 AM', read: false, type: 'maintenance' },
      { id: 'n3', text: 'Payment of ₦100,000 recorded for Chinedu Okafor.', time: 'Yesterday', read: true, type: 'billing' }
    ],
    activityLogs: [
      { id: 'a1', time: today + ' 10:15', actor: 'Amina Bello', role: 'Receptionist', action: 'Checked out Room 103 and triggered HK-301' },
      { id: 'a2', time: today + ' 09:42', actor: 'Amina Bello', role: 'Receptionist', action: 'Reported AC issue on Room 302 (MNT-501)' },
      { id: 'a3', time: offsetDate(-1) + ' 14:20', actor: 'Yusuf Garba', role: 'Accountant', action: 'Recorded Bank Transfer deposit on FOL-1' }
    ]
  };
}

// ============================================================================
// UTILITY COMPONENTS
// ============================================================================

const STATUS_BADGE_MAP = {
  Available: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Occupied: 'bg-blue-50 text-blue-700 border-blue-200',
  Reserved: 'bg-violet-50 text-violet-700 border-violet-200',
  Cleaning: 'bg-amber-50 text-amber-700 border-amber-200',
  Maintenance: 'bg-orange-50 text-orange-700 border-orange-200',
  'Out of service': 'bg-rose-50 text-rose-700 border-rose-200',
  Confirmed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Pending: 'bg-amber-50 text-amber-700 border-amber-200',
  'Checked-in': 'bg-blue-50 text-blue-700 border-blue-200',
  'Checked-out': 'bg-slate-100 text-slate-600 border-slate-200',
  Cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
  Paid: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Partial: 'bg-amber-50 text-amber-700 border-amber-200',
  Assigned: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'In progress': 'bg-blue-50 text-blue-700 border-blue-200',
  'Awaiting inspection': 'bg-purple-50 text-purple-700 border-purple-200',
  Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Open: 'bg-rose-50 text-rose-700 border-rose-200',
  Resolved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Delivered: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Ready: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  Preparing: 'bg-amber-50 text-amber-700 border-amber-200',
  High: 'bg-orange-50 text-orange-700 border-orange-200',
  Urgent: 'bg-rose-50 text-rose-700 border-rose-200',
  Normal: 'bg-slate-100 text-slate-700 border-slate-200'
};

function Badge({ label }) {
  const cls = STATUS_BADGE_MAP[label] || 'bg-slate-100 text-slate-700 border-slate-200';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border whitespace-nowrap ${cls}`}>
      {label}
    </span>
  );
}

function Modal({ open, onClose, title, children, maxWidth = 'max-w-lg' }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className={`bg-white rounded-2xl shadow-2xl w-full ${maxWidth} overflow-hidden border border-slate-200 my-auto`}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/70">
          <h3 className="text-base font-semibold text-slate-900">{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6 max-h-[80vh] overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================

export default function App() {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Could not load saved PMS state:', e);
    }
    return createInitialData();
  });

  const [activeSection, setActiveSection] = useState('overview');
  const [activeRole, setActiveRole] = useState('Administrator');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn('Could not save PMS state:', e);
    }
  }, [data]);

  const theme = ACCENT_THEMES[data.settings.accentTheme] || ACCENT_THEMES.indigo;
  const currencySymbol = (CURRENCIES[data.settings.currency] || CURRENCIES.NGN).symbol;
  const formatMoney = useCallback(
    (amount) => `${currencySymbol}${Number(amount || 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
    [currencySymbol]
  );

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }, []);

  const addNotificationAndLog = useCallback((prev, text, type, actionText) => {
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const notif = { id: uid('N'), text, time: nowTime, read: false, type };
    const log = {
      id: uid('A'),
      time: `${todayStr()} ${nowTime}`,
      actor: `${activeRole} User`,
      role: activeRole,
      action: actionText || text
    };
    return {
      notifications: [notif, ...prev.notifications].slice(0, 30),
      activityLogs: [log, ...prev.activityLogs].slice(0, 50)
    };
  }, [activeRole]);

  const getGuest = useCallback((id) => data.guests.find((g) => g.id === id), [data.guests]);
  const getRoom = useCallback((id) => data.rooms.find((r) => r.id === id), [data.rooms]);

  // Derived KPI Metrics
  const activeRooms = useMemo(() => data.rooms.filter((r) => !r.archived), [data.rooms]);
  const kpis = useMemo(() => {
    const totalRooms = activeRooms.length;
    const occupied = activeRooms.filter((r) => r.status === 'Occupied').length;
    const available = activeRooms.filter((r) => r.status === 'Available').length;
    const reserved = activeRooms.filter((r) => r.status === 'Reserved').length;
    const cleaning = activeRooms.filter((r) => r.status === 'Cleaning').length;
    const maintenance = activeRooms.filter((r) => r.status === 'Maintenance' || r.status === 'Out of service').length;
    const today = todayStr();
    const arrivalsToday = data.reservations.filter((r) => r.arrivalDate === today && r.status !== 'Cancelled').length;
    const departuresToday = data.reservations.filter((r) => r.departureDate === today && r.status === 'Checked-in').length;
    const activeRequests = data.guestRequests.filter((r) => r.status !== 'Completed').length;

    let totalRevenue = 0;
    let totalOutstanding = 0;
    data.folios.forEach((f) => {
      const chargeSum = f.charges.reduce((s, c) => s + Number(c.amount || 0), 0);
      const tax = chargeSum * (data.settings.taxRate / 100);
      const svc = chargeSum * (data.settings.serviceChargeRate / 100);
      const netTotal = Math.max(0, chargeSum + tax + svc - Number(f.discount || 0));
      const paid = f.payments.reduce((s, p) => s + Number(p.amount || 0), 0);
      totalRevenue += paid;
      totalOutstanding += Math.max(0, netTotal - paid);
    });

    const occupancyPct = totalRooms > 0 ? Math.round((occupied / totalRooms) * 100) : 0;
    const adr = occupied > 0 ? Math.round(activeRooms.filter((r) => r.status === 'Occupied').reduce((s, r) => s + r.price, 0) / occupied) : 0;
    const revpar = totalRooms > 0 ? Math.round((adr * occupied) / totalRooms) : 0;

    return {
      totalRooms,
      occupied,
      available,
      reserved,
      cleaning,
      maintenance,
      arrivalsToday,
      departuresToday,
      activeRequests,
      totalRevenue,
      totalOutstanding,
      occupancyPct,
      adr,
      revpar
    };
  }, [activeRooms, data.reservations, data.guestRequests, data.folios, data.settings]);

  const unreadNotifs = data.notifications.filter((n) => !n.read).length;

  const navItems = useMemo(() => {
    const items = [
      { id: 'overview', label: 'Overview', icon: LayoutDashboard },
      { id: 'frontdesk', label: 'Front Desk', icon: ConciergeBell },
      { id: 'reservations', label: 'Reservations', icon: CalendarCheck },
      { id: 'rooms', label: 'Room Management', icon: BedDouble },
      { id: 'guests', label: 'Guest Management', icon: Users },
      { id: 'housekeeping', label: 'Housekeeping', icon: Sparkles },
      { id: 'maintenance', label: 'Maintenance', icon: Wrench },
      { id: 'services', label: 'Guest Services', icon: LifeBuoy }
    ];
    if (data.settings.restaurantModuleEnabled) {
      items.push({ id: 'restaurant', label: 'Restaurant & Room Service', icon: UtensilsCrossed });
    }
    items.push(
      { id: 'billing', label: 'Billing & Payments', icon: Receipt },
      { id: 'staff', label: 'Staff Management', icon: ShieldCheck },
      { id: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
      { id: 'settings', label: 'Settings', icon: Settings }
    );
    return items;
  }, [data.settings.restaurantModuleEnabled]);

  const handleResetDemo = () => {
    const fresh = createInitialData();
    setData(fresh);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    setActiveSection('overview');
    showToast('Demo data has been reset to defaults.');
  };

  // ==========================================================================
  // CORE WORKFLOW ACTIONS
  // ==========================================================================

  const handleCheckIn = (reservationId) => {
    const res = data.reservations.find((r) => r.id === reservationId);
    if (!res) return;
    const room = data.rooms.find((r) => r.id === res.assignedRoomId);
    if (!room) return showToast('Assign an eligible room before checking in.', 'error');
    if (['Occupied', 'Maintenance', 'Out of service', 'Cleaning'].includes(room.status)) {
      return showToast(`Room ${room.number} is currently ${room.status} and cannot be checked in.`, 'error');
    }
    const guest = getGuest(res.guestId);
    setData((prev) => {
      const meta = addNotificationAndLog(
        prev,
        `${guest?.name || 'Guest'} checked into Room ${room.number}.`,
        'frontdesk',
        `Checked in ${guest?.name} to Room ${room.number} (${res.ref})`
      );
      const nights = Math.max(1, Math.round((new Date(res.departureDate) - new Date(res.arrivalDate)) / 86400000));
      const existingFolio = prev.folios.find((f) => f.reservationRef === res.ref);
      const folios = existingFolio
        ? prev.folios
        : [
            ...prev.folios,
            {
              id: uid('FOL'),
              guestId: res.guestId,
              reservationRef: res.ref,
              roomNumber: room.number,
              charges: [{ id: uid('CHG'), date: todayStr(), category: 'Accommodation', description: `${room.category} Room (${nights} night${nights > 1 ? 's' : ''})`, amount: room.price * nights }],
              payments: [],
              discount: 0
            }
          ];
      return {
        ...prev,
        ...meta,
        reservations: prev.reservations.map((r) => (r.id === reservationId ? { ...r, status: 'Checked-in' } : r)),
        rooms: prev.rooms.map((rm) =>
          rm.id === room.id
            ? { ...rm, status: 'Occupied', housekeepingStatus: 'Occupied', currentGuestId: res.guestId, history: [{ date: todayStr(), note: `Checked in: ${guest?.name}` }, ...rm.history] }
            : rm
        ),
        folios
      };
    });
    showToast(`Checked in ${guest?.name} to Room ${room.number}`);
  };

  const handleCheckOut = (reservationId) => {
    const res = data.reservations.find((r) => r.id === reservationId);
    if (!res) return;
    const room = data.rooms.find((r) => r.id === res.assignedRoomId);
    const guest = getGuest(res.guestId);
    const taskRef = `HK-${Math.floor(400 + Math.random() * 599)}`;

    setData((prev) => {
      const meta = addNotificationAndLog(
        prev,
        `${guest?.name || 'Guest'} checked out of Room ${room?.number}. Task ${taskRef} created for Housekeeping.`,
        'housekeeping',
        `Checked out ${guest?.name} from Room ${room?.number}; auto-created ${taskRef}`
      );
      const newTask = {
        id: uid('hk'),
        ref: taskRef,
        roomId: room?.id,
        category: 'Checkout cleaning',
        description: `Checkout cleaning required after ${guest?.name || 'guest'} departure`,
        assignedTo: 'Ngozi Eze',
        priority: 'High',
        createdDate: todayStr(),
        dueDate: todayStr(),
        status: 'Pending'
      };
      return {
        ...prev,
        ...meta,
        reservations: prev.reservations.map((r) => (r.id === reservationId ? { ...r, status: 'Checked-out' } : r)),
        rooms: prev.rooms.map((rm) =>
          rm.id === room?.id
            ? { ...rm, status: 'Cleaning', housekeepingStatus: 'Pending Checkout Clean', currentGuestId: null, history: [{ date: todayStr(), note: `Checked out: ${guest?.name}; task ${taskRef} queued` }, ...rm.history] }
            : rm
        ),
        housekeepingTasks: [newTask, ...prev.housekeepingTasks]
      };
    });
    showToast(`Checked out Room ${room?.number}. Housekeeping task ${taskRef} created.`);
  };

  const handleApproveHousekeeping = (taskId) => {
    if (!['Administrator', 'General Manager', 'Housekeeping Supervisor'].includes(activeRole)) {
      return showToast('Only a Housekeeping Supervisor, GM, or Admin can inspect & release rooms.', 'error');
    }
    const task = data.housekeepingTasks.find((t) => t.id === taskId);
    if (!task) return;
    const room = getRoom(task.roomId);
    setData((prev) => {
      const meta = addNotificationAndLog(
        prev,
        `Room ${room?.number} passed inspection and is now Available.`,
        'housekeeping',
        `Approved & completed ${task.ref}; Room ${room?.number} set to Available`
      );
      return {
        ...prev,
        ...meta,
        housekeepingTasks: prev.housekeepingTasks.map((t) => (t.id === taskId ? { ...t, status: 'Completed' } : t)),
        rooms: prev.rooms.map((r) =>
          r.id === task.roomId
            ? { ...r, status: r.maintenanceStatus === 'Good' ? 'Available' : 'Maintenance', housekeepingStatus: 'Clean & Inspected', history: [{ date: todayStr(), note: `Inspection approved (${task.ref})` }, ...r.history] }
            : r
        )
      };
    });
    showToast(`Room ${room?.number} approved and marked Available!`);
  };

  // ==========================================================================
  // SECTION RENDERERS
  // ==========================================================================

  const renderOverview = () => {
    const revenueTrend = [
      { day: 'Mon', revenue: 320000, occupancy: 58 },
      { day: 'Tue', revenue: 410000, occupancy: 67 },
      { day: 'Wed', revenue: 380000, occupancy: 62 },
      { day: 'Thu', revenue: 520000, occupancy: 75 },
      { day: 'Fri', revenue: 690000, occupancy: 83 },
      { day: 'Sat', revenue: 810000, occupancy: 92 },
      { day: 'Today', revenue: Math.max(290000, kpis.totalRevenue), occupancy: kpis.occupancyPct }
    ];
    const roomBreakdown = [
      { name: 'Occupied', value: kpis.occupied, color: '#3b82f6' },
      { name: 'Available', value: kpis.available, color: '#10b981' },
      { name: 'Reserved', value: kpis.reserved, color: '#8b5cf6' },
      { name: 'Cleaning', value: kpis.cleaning, color: '#f59e0b' },
      { name: 'Maint/OOS', value: kpis.maintenance, color: '#f43f5e' }
    ].filter((x) => x.value > 0);

    const kpiCards = [
      { label: 'Total Rooms', value: kpis.totalRooms, sub: `${kpis.occupancyPct}% Occupancy`, icon: BedDouble, color: 'text-slate-700 bg-slate-100' },
      { label: 'Occupied', value: kpis.occupied, sub: 'Active stays', icon: Users, color: 'text-blue-600 bg-blue-50' },
      { label: 'Available', value: kpis.available, sub: 'Ready for sale', icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50' },
      { label: 'Reserved', value: kpis.reserved, sub: `Arrivals today: ${kpis.arrivalsToday}`, icon: CalendarCheck, color: 'text-violet-600 bg-violet-50' },
      { label: 'Cleaning', value: kpis.cleaning, sub: 'Housekeeping queue', icon: Sparkles, color: 'text-amber-600 bg-amber-50' },
      { label: 'Maintenance', value: kpis.maintenance, sub: 'Blocked / OOS', icon: Wrench, color: 'text-rose-600 bg-rose-50' },
      { label: 'Collected Revenue', value: formatMoney(kpis.totalRevenue), sub: `ADR ${formatMoney(kpis.adr)}`, icon: CreditCard, color: 'text-emerald-700 bg-emerald-50' },
      { label: 'Outstanding', value: formatMoney(kpis.totalOutstanding), sub: `${kpis.activeRequests} active requests`, icon: Receipt, color: 'text-orange-600 bg-orange-50' }
    ];

    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Executive Overview</h1>
            <p className="text-sm text-slate-500">{data.settings.hotelName} · Live operational metrics</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 bg-white px-3 py-2 rounded-xl border border-slate-200 shadow-sm">
            <Clock className="w-3.5 h-3.5" />
            <span>Arrivals: <strong className="text-slate-900">{kpis.arrivalsToday}</strong></span>
            <span className="text-slate-300">|</span>
            <span>Departures: <strong className="text-slate-900">{kpis.departuresToday}</strong></span>
            <span className="text-slate-300">|</span>
            <span>RevPAR: <strong className="text-slate-900">{formatMoney(kpis.revpar)}</strong></span>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {kpiCards.map((c, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm hover:shadow-md transition">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-500">{c.label}</span>
                <div className={`p-2 rounded-xl ${c.color}`}>
                  <c.icon className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900 tracking-tight">{c.value}</div>
              <div className="text-xs text-slate-500 mt-1">{c.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Revenue Trend</h2>
                <p className="text-xs text-slate-500">Weekly revenue snapshot ({data.settings.currency})</p>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueTrend}>
                  <defs>
                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={theme.hex} stopOpacity={0.25} />
                      <stop offset="95%" stopColor={theme.hex} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#64748b' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#64748b' }} tickFormatter={(v) => `${Math.round(v / 1000)}k`} />
                  <Tooltip formatter={(val) => formatMoney(val)} />
                  <Area type="monotone" dataKey="revenue" stroke={theme.hex} strokeWidth={2.5} fill="url(#revGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-900 mb-1">Room Status Breakdown</h2>
            <p className="text-xs text-slate-500 mb-4">Live inventory distribution</p>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={roomBreakdown} dataKey="value" nameKey="name" innerRadius={52} outerRadius={78} paddingAngle={3}>
                    {roomBreakdown.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {roomBreakdown.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-xs px-2 py-1 rounded-lg bg-slate-50">
                  <span className="flex items-center gap-1.5 text-slate-600">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                    {item.name}
                  </span>
                  <span className="font-semibold text-slate-900">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-900">Recent Operational Activity</h2>
              <button onClick={() => setActiveSection('staff')} className={`text-xs font-medium ${theme.text} hover:underline`}>View audit log</button>
            </div>
            <div className="space-y-3">
              {data.activityLogs.slice(0, 6).map((log) => (
                <div key={log.id} className="flex items-start gap-3 text-sm pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-slate-800 text-xs font-medium">{log.action}</p>
                    <p className="text-slate-400 text-[11px] mt-0.5">{log.actor} ({log.role}) · {log.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-900">Outstanding Tasks</h2>
              <button onClick={() => setActiveSection('housekeeping')} className={`text-xs font-medium ${theme.text} hover:underline`}>Open Housekeeping</button>
            </div>
            <div className="space-y-2.5">
              {data.housekeepingTasks.filter((t) => t.status !== 'Completed').slice(0, 4).map((t) => {
                const rm = getRoom(t.roomId);
                return (
                  <div key={t.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Room {rm?.number || '?'} · {t.category}</div>
                      <div className="text-[11px] text-slate-500">{t.ref} · Assigned to {t.assignedTo}</div>
                    </div>
                    <Badge label={t.status} />
                  </div>
                );
              })}
              {data.maintenanceTickets.filter((m) => m.status !== 'Resolved').slice(0, 2).map((m) => {
                const rm = getRoom(m.roomId);
                return (
                  <div key={m.id} className="flex items-center justify-between p-3 rounded-xl bg-orange-50/50 border border-orange-100">
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Room {rm?.number || '?'} · {m.category}</div>
                      <div className="text-[11px] text-slate-500">{m.ref} · {m.description}</div>
                    </div>
                    <Badge label={m.status} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // --------------------------------------------------------------------------
  // 2. FRONT DESK
  // --------------------------------------------------------------------------
  const [fdSearch, setFdSearch] = useState('');
  const [walkInOpen, setWalkInOpen] = useState(false);
  const [walkInForm, setWalkInForm] = useState({ name: '', phone: '', email: '', roomId: '', nights: 2 });

  const renderFrontDesk = () => {
    const filteredRes = data.reservations.filter((r) => {
      const g = getGuest(r.guestId);
      const rm = getRoom(r.assignedRoomId);
      const q = fdSearch.toLowerCase();
      return (
        r.ref.toLowerCase().includes(q) ||
        (g?.name || '').toLowerCase().includes(q) ||
        (rm?.number || '').toLowerCase().includes(q)
      );
    });
    const availableRooms = data.rooms.filter((r) => !r.archived && r.status === 'Available');

    const submitWalkIn = (e) => {
      e.preventDefault();
      if (!walkInForm.name || !walkInForm.roomId) return showToast('Name and room selection are required.', 'error');
      const room = getRoom(walkInForm.roomId);
      const newGuestId = uid('g');
      const newResId = uid('res');
      const ref = `RES-${Math.floor(1000 + Math.random() * 8999)}`;
      setData((prev) => {
        const meta = addNotificationAndLog(prev, `Walk-in guest ${walkInForm.name} checked into Room ${room.number}.`, 'frontdesk', `Walk-in check-in: ${walkInForm.name} -> Room ${room.number}`);
        return {
          ...prev,
          ...meta,
          guests: [...prev.guests, { id: newGuestId, ref: uid('GST'), name: walkInForm.name, phone: walkInForm.phone || 'N/A', email: walkInForm.email || 'N/A', idType: 'National ID', idNumber: 'PENDING', preferences: '', complaints: 'None', specialRequests: 'Walk-in', staysCount: 1 }],
          reservations: [{ id: newResId, ref, guestId: newGuestId, roomCategory: room.category, assignedRoomId: room.id, arrivalDate: todayStr(), departureDate: offsetDate(Number(walkInForm.nights)), guestsCount: 1, channel: 'Direct Walk-in', status: 'Checked-in', paymentStatus: 'Pending' }, ...prev.reservations],
          rooms: prev.rooms.map((r) => (r.id === room.id ? { ...r, status: 'Occupied', housekeepingStatus: 'Occupied', currentGuestId: newGuestId } : r)),
          folios: [...prev.folios, { id: uid('FOL'), guestId: newGuestId, reservationRef: ref, roomNumber: room.number, charges: [{ id: uid('CHG'), date: todayStr(), category: 'Accommodation', description: `${room.category} Room (${walkInForm.nights} nights)`, amount: room.price * Number(walkInForm.nights) }], payments: [], discount: 0 }]
        };
      });
      setWalkInOpen(false);
      setWalkInForm({ name: '', phone: '', email: '', roomId: '', nights: 2 });
      showToast('Walk-in guest registered and checked in.');
    };

    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Front Desk Workspace</h1>
            <p className="text-sm text-slate-500">Process arrivals, departures, walk-ins, and room assignments</p>
          </div>
          <button onClick={() => setWalkInOpen(true)} className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white shadow-sm ${theme.primary} ${theme.hover} transition`}>
            <Plus className="w-4 h-4" /> Register Walk-In Guest
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input value={fdSearch} onChange={(e) => setFdSearch(e.target.value)} placeholder="Search guest, ref, or room..." className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div className="text-xs text-slate-500">
              <strong className="text-emerald-600">{availableRooms.length}</strong> rooms currently ready for immediate check-in
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-100">
                <tr>
                  <th className="px-4 py-3">Ref / Guest</th>
                  <th className="px-4 py-3">Room</th>
                  <th className="px-4 py-3">Stay Dates</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Payment</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRes.map((r) => {
                  const g = getGuest(r.guestId);
                  const rm = getRoom(r.assignedRoomId);
                  return (
                    <tr key={r.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3">
                        <div className="font-semibold text-slate-900">{g?.name || 'Unknown'}</div>
                        <div className="text-xs text-slate-500">{r.ref} · {r.channel}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-medium text-slate-800">{rm ? `Room ${rm.number}` : 'Unassigned'}</div>
                        <div className="text-xs text-slate-500">{r.roomCategory} {rm ? `(${rm.status})` : ''}</div>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600">
                        <div>In: {r.arrivalDate}</div>
                        <div>Out: {r.departureDate}</div>
                      </td>
                      <td className="px-4 py-3"><Badge label={r.status} /></td>
                      <td className="px-4 py-3"><Badge label={r.paymentStatus} /></td>
                      <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                        {r.status === 'Confirmed' || r.status === 'Pending' ? (
                          <button onClick={() => handleCheckIn(r.id)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-600 text-white hover:bg-emerald-700">
                            <LogIn className="w-3.5 h-3.5" /> Check In
                          </button>
                        ) : null}
                        {r.status === 'Checked-in' ? (
                          <button onClick={() => handleCheckOut(r.id)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-amber-600 text-white hover:bg-amber-700">
                            <LogOut className="w-3.5 h-3.5" /> Check Out
                          </button>
                        ) : null}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <Modal open={walkInOpen} onClose={() => setWalkInOpen(false)} title="Register Walk-In Guest">
          <form onSubmit={submitWalkIn} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Full Name *</label>
              <input required value={walkInForm.name} onChange={(e) => setWalkInForm({ ...walkInForm, name: e.target.value })} className="w-full px-3 py-2 text-sm border rounded-xl" placeholder="e.g. Samuel Osei" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Phone</label>
                <input value={walkInForm.phone} onChange={(e) => setWalkInForm({ ...walkInForm, phone: e.target.value })} className="w-full px-3 py-2 text-sm border rounded-xl" placeholder="+234 ..." />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Email</label>
                <input type="email" value={walkInForm.email} onChange={(e) => setWalkInForm({ ...walkInForm, email: e.target.value })} className="w-full px-3 py-2 text-sm border rounded-xl" placeholder="guest@example.com" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Assign Available Room *</label>
                <select required value={walkInForm.roomId} onChange={(e) => setWalkInForm({ ...walkInForm, roomId: e.target.value })} className="w-full px-3 py-2 text-sm border rounded-xl">
                  <option value="">Select room...</option>
                  {availableRooms.map((rm) => (
                    <option key={rm.id} value={rm.id}>Room {rm.number} - {rm.category} ({formatMoney(rm.price)}/nt)</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Nights</label>
                <input type="number" min="1" value={walkInForm.nights} onChange={(e) => setWalkInForm({ ...walkInForm, nights: e.target.value })} className="w-full px-3 py-2 text-sm border rounded-xl" />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setWalkInOpen(false)} className="px-4 py-2 text-sm rounded-xl border text-slate-600 hover:bg-slate-50">Cancel</button>
              <button type="submit" className={`px-4 py-2 text-sm rounded-xl text-white font-medium ${theme.primary} ${theme.hover}`}>Check In Guest</button>
            </div>
          </form>
        </Modal>
      </div>
    );
  };

  // --------------------------------------------------------------------------
  // 3. RESERVATIONS
  // --------------------------------------------------------------------------
  const [resFilter, setResFilter] = useState('All');
  const [newResOpen, setNewResOpen] = useState(false);
  const [resForm, setResForm] = useState({ guestId: '', roomCategory: 'Standard', assignedRoomId: '', arrivalDate: todayStr(), departureDate: offsetDate(2), guestsCount: 1, channel: 'Website' });

  const renderReservations = () => {
    const list = data.reservations.filter((r) => resFilter === 'All' || r.status === resFilter);
    const submitRes = (e) => {
      e.preventDefault();
      if (!resForm.guestId) return showToast('Select a guest', 'error');
      const ref = `RES-2026-${Math.floor(10 + Math.random() * 89)}`;
      setData((prev) => {
        const meta = addNotificationAndLog(prev, `New reservation ${ref} created.`, 'frontdesk', `Created reservation ${ref}`);
        return {
          ...prev,
          ...meta,
          reservations: [{ id: uid('res'), ref, ...resForm, status: 'Confirmed', paymentStatus: 'Pending' }, ...prev.reservations],
          rooms: resForm.assignedRoomId ? prev.rooms.map((rm) => (rm.id === resForm.assignedRoomId && rm.status === 'Available' ? { ...rm, status: 'Reserved' } : rm)) : prev.rooms
        };
      });
      setNewResOpen(false);
      showToast(`Reservation ${ref} created.`);
    };

    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Reservations</h1>
            <p className="text-sm text-slate-500">Manage bookings across direct and external channels</p>
          </div>
          <button onClick={() => setNewResOpen(true)} className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white ${theme.primary} ${theme.hover}`}>
            <Plus className="w-4 h-4" /> New Reservation
          </button>
        </div>

        <div className="bg-slate-900 text-white rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-indigo-300 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold">API Integration Architecture (Integration-Ready Layer)</div>
              <p className="text-xs text-slate-300">External booking engines, OTAs, or hotel websites can connect via REST/Webhook adapters when deployed with a secure backend. <strong>No live external sync is active in this browser prototype.</strong></p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-amber-500/20 text-amber-200 border border-amber-400/30 whitespace-nowrap">Adapter Ready · Not Live</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {['All', 'Confirmed', 'Pending', 'Checked-in', 'Checked-out', 'Cancelled'].map((st) => (
            <button key={st} onClick={() => setResFilter(st)} className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${resFilter === st ? `${theme.primary} text-white border-transparent` : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}>
              {st}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-100">
              <tr>
                <th className="px-4 py-3">Reference</th>
                <th className="px-4 py-3">Guest</th>
                <th className="px-4 py-3">Category / Room</th>
                <th className="px-4 py-3">Dates</th>
                <th className="px-4 py-3">Channel</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {list.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-medium text-slate-900">{r.ref}</td>
                  <td className="px-4 py-3">{getGuest(r.guestId)?.name || 'Unknown'}</td>
                  <td className="px-4 py-3 text-xs">{r.roomCategory} · {getRoom(r.assignedRoomId)?.number ? `Room ${getRoom(r.assignedRoomId).number}` : 'Unassigned'}</td>
                  <td className="px-4 py-3 text-xs text-slate-600">{r.arrivalDate} → {r.departureDate}</td>
                  <td className="px-4 py-3 text-xs">{r.channel}</td>
                  <td className="px-4 py-3"><Badge label={r.status} /></td>
                  <td className="px-4 py-3"><Badge label={r.paymentStatus} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Modal open={newResOpen} onClose={() => setNewResOpen(false)} title="Create Manual Reservation">
          <form onSubmit={submitRes} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Guest *</label>
              <select required value={resForm.guestId} onChange={(e) => setResForm({ ...resForm, guestId: e.target.value })} className="w-full px-3 py-2 text-sm border rounded-xl">
                <option value="">Select guest...</option>
                {data.guests.map((g) => <option key={g.id} value={g.id}>{g.name} ({g.ref})</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Room Category</label>
                <select value={resForm.roomCategory} onChange={(e) => setResForm({ ...resForm, roomCategory: e.target.value })} className="w-full px-3 py-2 text-sm border rounded-xl">
                  {data.roomCategories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Assign Room (Optional)</label>
                <select value={resForm.assignedRoomId} onChange={(e) => setResForm({ ...resForm, assignedRoomId: e.target.value })} className="w-full px-3 py-2 text-sm border rounded-xl">
                  <option value="">Auto / Later</option>
                  {activeRooms.filter((r) => r.status === 'Available').map((rm) => (
                    <option key={rm.id} value={rm.id}>Room {rm.number} ({rm.category})</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Arrival</label>
                <input type="date" value={resForm.arrivalDate} onChange={(e) => setResForm({ ...resForm, arrivalDate: e.target.value })} className="w-full px-3 py-2 text-sm border rounded-xl" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Departure</label>
                <input type="date" value={resForm.departureDate} onChange={(e) => setResForm({ ...resForm, departureDate: e.target.value })} className="w-full px-3 py-2 text-sm border rounded-xl" />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setNewResOpen(false)} className="px-4 py-2 text-sm border rounded-xl">Cancel</button>
              <button type="submit" className={`px-4 py-2 text-sm rounded-xl text-white ${theme.primary}`}>Save Reservation</button>
            </div>
          </form>
        </Modal>
      </div>
    );
  };

  // --------------------------------------------------------------------------
  // 4. ROOM MANAGEMENT
  // --------------------------------------------------------------------------
  const [addRoomOpen, setAddRoomOpen] = useState(false);
  const [roomForm, setRoomForm] = useState({ number: '', category: 'Standard', price: 65000, capacity: 2 });

  const renderRooms = () => {
    const toggleBlock = (roomId) => {
      setData((prev) => ({
        ...prev,
        rooms: prev.rooms.map((r) =>
          r.id === roomId
            ? { ...r, status: r.status === 'Out of service' ? 'Available' : 'Out of service', history: [{ date: todayStr(), note: r.status === 'Out of service' ? 'Unblocked by staff' : 'Blocked (Out of service)' }, ...r.history] }
            : r
        )
      }));
      showToast('Room availability updated.');
    };

    const submitAddRoom = (e) => {
      e.preventDefault();
      if (!roomForm.number) return;
      setData((prev) => ({
        ...prev,
        rooms: [...prev.rooms, { id: uid('r'), number: roomForm.number, category: roomForm.category, price: Number(roomForm.price), capacity: Number(roomForm.capacity), amenities: ['Wi-Fi', 'AC', 'Smart TV'], status: 'Available', housekeepingStatus: 'Clean & Inspected', maintenanceStatus: 'Good', currentGuestId: null, archived: false, history: [{ date: todayStr(), note: 'Added to inventory' }] }]
      }));
      setAddRoomOpen(false);
      setRoomForm({ number: '', category: 'Standard', price: 65000, capacity: 2 });
      showToast('New room added to inventory.');
    };

    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Room Management</h1>
            <p className="text-sm text-slate-500">Visual room inventory, pricing, occupancy, and block controls</p>
          </div>
          <button onClick={() => setAddRoomOpen(true)} className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white ${theme.primary} ${theme.hover}`}>
            <Plus className="w-4 h-4" /> Add Room
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {activeRooms.map((rm) => {
            const g = rm.currentGuestId ? getGuest(rm.currentGuestId) : null;
            return (
              <div key={rm.id} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="text-lg font-bold text-slate-900">Room {rm.number}</div>
                      <div className="text-xs text-slate-500">{rm.category} · Up to {rm.capacity} guests</div>
                    </div>
                    <Badge label={rm.status} />
                  </div>
                  <div className="text-sm font-semibold text-slate-800 my-2">{formatMoney(rm.price)} <span className="text-xs font-normal text-slate-400">/ night</span></div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {rm.amenities.slice(0, 3).map((a) => (
                      <span key={a} className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600">{a}</span>
                    ))}
                  </div>
                  <div className="text-xs text-slate-500 space-y-1 border-t border-slate-100 pt-2">
                    <div>Housekeeping: <strong className="text-slate-700">{rm.housekeepingStatus}</strong></div>
                    <div>Maintenance: <strong className="text-slate-700">{rm.maintenanceStatus}</strong></div>
                    {g && <div>Guest: <strong className="text-blue-700">{g.name}</strong></div>}
                  </div>
                </div>
                <div className="mt-4 pt-2 border-t border-slate-100 flex justify-between items-center">
                  <span className="text-[11px] text-slate-400">{rm.history.length} history event(s)</span>
                  {rm.status !== 'Occupied' && (
                    <button onClick={() => toggleBlock(rm.id)} className="text-xs font-medium text-slate-600 hover:text-rose-600 inline-flex items-center gap-1">
                      <Ban className="w-3.5 h-3.5" /> {rm.status === 'Out of service' ? 'Unblock' : 'Block'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <Modal open={addRoomOpen} onClose={() => setAddRoomOpen(false)} title="Add New Room">
          <form onSubmit={submitAddRoom} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Room Number *</label>
                <input required value={roomForm.number} onChange={(e) => setRoomForm({ ...roomForm, number: e.target.value })} className="w-full px-3 py-2 text-sm border rounded-xl" placeholder="e.g. 501" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Category</label>
                <select value={roomForm.category} onChange={(e) => setRoomForm({ ...roomForm, category: e.target.value })} className="w-full px-3 py-2 text-sm border rounded-xl">
                  {data.roomCategories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Nightly Price ({data.settings.currency})</label>
                <input type="number" value={roomForm.price} onChange={(e) => setRoomForm({ ...roomForm, price: e.target.value })} className="w-full px-3 py-2 text-sm border rounded-xl" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Capacity</label>
                <input type="number" min="1" value={roomForm.capacity} onChange={(e) => setRoomForm({ ...roomForm, capacity: e.target.value })} className="w-full px-3 py-2 text-sm border rounded-xl" />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setAddRoomOpen(false)} className="px-4 py-2 text-sm border rounded-xl">Cancel</button>
              <button type="submit" className={`px-4 py-2 text-sm rounded-xl text-white ${theme.primary}`}>Add Room</button>
            </div>
          </form>
        </Modal>
      </div>
    );
  };

  // --------------------------------------------------------------------------
  // 5. GUEST MANAGEMENT (CRM)
  // --------------------------------------------------------------------------
  const [guestSearch, setGuestSearch] = useState('');
  const canViewFullId = ['Administrator', 'General Manager', 'Receptionist'].includes(activeRole);
  const maskId = (val) => (canViewFullId ? val : `••••-${(val || '').slice(-4)}`);

  const renderGuests = () => {
    const filtered = data.guests.filter((g) => g.name.toLowerCase().includes(guestSearch.toLowerCase()) || g.ref.toLowerCase().includes(guestSearch.toLowerCase()));
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Guest Management (CRM)</h1>
            <p className="text-sm text-slate-500">Guest profiles, preferences, and role-protected identification records</p>
          </div>
          <div className="inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-xl bg-slate-100 text-slate-600">
            {canViewFullId ? <Eye className="w-3.5 h-3.5 text-emerald-600" /> : <EyeOff className="w-3.5 h-3.5 text-amber-600" />}
            ID View ({activeRole}): <strong>{canViewFullId ? 'Unmasked' : 'Masked'}</strong>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-100">
            <div className="relative max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input value={guestSearch} onChange={(e) => setGuestSearch(e.target.value)} placeholder="Search guests..." className="w-full pl-9 pr-3 py-2 text-sm border rounded-xl" />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b">
                <tr>
                  <th className="px-4 py-3">Guest</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">ID Verification</th>
                  <th className="px-4 py-3">Preferences & Notes</th>
                  <th className="px-4 py-3">Stays</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((g) => (
                  <tr key={g.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-900">{g.name}</div>
                      <div className="text-xs text-slate-400">{g.ref}</div>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600">
                      <div>{g.phone}</div>
                      <div>{g.email}</div>
                    </td>
                    <td className="px-4 py-3 text-xs">
                      <div className="text-slate-500">{g.idType}</div>
                      <div className="font-mono font-medium text-slate-800">{maskId(g.idNumber)}</div>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 max-w-xs">
                      <div>{g.preferences || '—'}</div>
                      {g.specialRequests && <div className="text-indigo-600 mt-0.5">Req: {g.specialRequests}</div>}
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-800">{g.staysCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // --------------------------------------------------------------------------
  // 6. HOUSEKEEPING
  // --------------------------------------------------------------------------
  const updateHkStatus = (taskId, newStatus) => {
    setData((prev) => ({
      ...prev,
      housekeepingTasks: prev.housekeepingTasks.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    }));
    showToast(`Task moved to ${newStatus}.`);
  };

  const renderHousekeeping = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Housekeeping & Inspection</h1>
        <p className="text-sm text-slate-500">Crucial rule: rooms only become <strong>Available</strong> after supervisor inspection approval.</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b">
            <tr>
              <th className="px-4 py-3">Task / Room</th>
              <th className="px-4 py-3">Category & Details</th>
              <th className="px-4 py-3">Assigned</th>
              <th className="px-4 py-3">Priority</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Workflow Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.housekeepingTasks.map((t) => {
              const rm = getRoom(t.roomId);
              return (
                <tr key={t.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-900">Room {rm?.number || '?'}</div>
                    <div className="text-xs text-slate-400">{t.ref}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-xs font-medium text-slate-800">{t.category}</div>
                    <div className="text-xs text-slate-500">{t.description}</div>
                  </td>
                  <td className="px-4 py-3 text-xs">{t.assignedTo}</td>
                  <td className="px-4 py-3"><Badge label={t.priority} /></td>
                  <td className="px-4 py-3"><Badge label={t.status} /></td>
                  <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                    {t.status === 'Pending' || t.status === 'Assigned' ? (
                      <button onClick={() => updateHkStatus(t.id, 'In progress')} className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-blue-600 text-white hover:bg-blue-700">Start</button>
                    ) : null}
                    {t.status === 'In progress' ? (
                      <button onClick={() => updateHkStatus(t.id, 'Awaiting inspection')} className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-purple-600 text-white hover:bg-purple-700">Submit for Inspection</button>
                    ) : null}
                    {t.status === 'Awaiting inspection' ? (
                      <button onClick={() => handleApproveHousekeeping(t.id)} className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-emerald-600 text-white hover:bg-emerald-700">Approve & Release Room</button>
                    ) : null}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );

  // --------------------------------------------------------------------------
  // 7. MAINTENANCE
  // --------------------------------------------------------------------------
  const [mntOpen, setMntOpen] = useState(false);
  const [mntForm, setMntForm] = useState({ roomId: '', category: 'Air conditioning', description: '', priority: 'High', repairCost: 0 });

  const renderMaintenance = () => {
    const submitMnt = (e) => {
      e.preventDefault();
      if (!mntForm.roomId || !mntForm.description) return;
      const ref = `MNT-${Math.floor(600 + Math.random() * 399)}`;
      const rm = getRoom(mntForm.roomId);
      setData((prev) => {
        const meta = addNotificationAndLog(prev, `Maintenance ticket ${ref} reported for Room ${rm?.number}.`, 'maintenance', `Opened ${ref} (${mntForm.category}) on Room ${rm?.number}`);
        return {
          ...prev,
          ...meta,
          maintenanceTickets: [{ id: uid('mt'), ref, ...mntForm, assignedTo: 'Emeka Nwosu', reportedDate: todayStr(), status: 'Open', resolutionNotes: '' }, ...prev.maintenanceTickets],
          rooms: prev.rooms.map((r) => (r.id === mntForm.roomId && r.status === 'Available' ? { ...r, status: 'Maintenance', maintenanceStatus: `${mntForm.category} Open` } : r))
        };
      });
      setMntOpen(false);
      setMntForm({ roomId: '', category: 'Air conditioning', description: '', priority: 'High', repairCost: 0 });
      showToast(`Ticket ${ref} logged.`);
    };

    const resolveTicket = (id) => {
      const t = data.maintenanceTickets.find((x) => x.id === id);
      setData((prev) => ({
        ...prev,
        maintenanceTickets: prev.maintenanceTickets.map((x) => (x.id === id ? { ...x, status: 'Resolved', resolutionNotes: 'Completed & verified' } : x)),
        rooms: prev.rooms.map((r) => (r.id === t?.roomId ? { ...r, status: r.status === 'Maintenance' ? 'Available' : r.status, maintenanceStatus: 'Good' } : r))
      }));
      showToast('Ticket resolved.');
    };

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Maintenance Tickets</h1>
            <p className="text-sm text-slate-500">Track repairs, technicians, and resolution costs</p>
          </div>
          <button onClick={() => setMntOpen(true)} className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white ${theme.primary}`}>
            <Plus className="w-4 h-4" /> Log Ticket
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b">
              <tr>
                <th className="px-4 py-3">Ticket / Room</th>
                <th className="px-4 py-3">Issue</th>
                <th className="px-4 py-3">Technician</th>
                <th className="px-4 py-3">Cost</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.maintenanceTickets.map((m) => (
                <tr key={m.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <div className="font-semibold">{m.ref}</div>
                    <div className="text-xs text-slate-500">Room {getRoom(m.roomId)?.number || '?'}</div>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    <div className="font-medium text-slate-800">{m.category}</div>
                    <div className="text-slate-500">{m.description}</div>
                  </td>
                  <td className="px-4 py-3 text-xs">{m.assignedTo}</td>
                  <td className="px-4 py-3 text-xs font-medium">{formatMoney(m.repairCost)}</td>
                  <td className="px-4 py-3"><Badge label={m.status} /></td>
                  <td className="px-4 py-3 text-right">
                    {m.status !== 'Resolved' && (
                      <button onClick={() => resolveTicket(m.id)} className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-emerald-600 text-white hover:bg-emerald-700">Resolve</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Modal open={mntOpen} onClose={() => setMntOpen(false)} title="Create Maintenance Ticket">
          <form onSubmit={submitMnt} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Room *</label>
                <select required value={mntForm.roomId} onChange={(e) => setMntForm({ ...mntForm, roomId: e.target.value })} className="w-full px-3 py-2 text-sm border rounded-xl">
                  <option value="">Select room...</option>
                  {activeRooms.map((r) => <option key={r.id} value={r.id}>Room {r.number}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Category</label>
                <select value={mntForm.category} onChange={(e) => setMntForm({ ...mntForm, category: e.target.value })} className="w-full px-3 py-2 text-sm border rounded-xl">
                  {['Plumbing', 'Electricity', 'Air conditioning', 'Furniture', 'Appliances', 'Internet', 'General repairs'].map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Description *</label>
              <textarea required value={mntForm.description} onChange={(e) => setMntForm({ ...mntForm, description: e.target.value })} className="w-full px-3 py-2 text-sm border rounded-xl" rows={3} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Priority</label>
                <select value={mntForm.priority} onChange={(e) => setMntForm({ ...mntForm, priority: e.target.value })} className="w-full px-3 py-2 text-sm border rounded-xl">
                  {['Normal', 'High', 'Urgent'].map((p) => <option key={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Est. Cost ({data.settings.currency})</label>
                <input type="number" value={mntForm.repairCost} onChange={(e) => setMntForm({ ...mntForm, repairCost: e.target.value })} className="w-full px-3 py-2 text-sm border rounded-xl" />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setMntOpen(false)} className="px-4 py-2 text-sm border rounded-xl">Cancel</button>
              <button type="submit" className={`px-4 py-2 text-sm rounded-xl text-white ${theme.primary}`}>Create Ticket</button>
            </div>
          </form>
        </Modal>
      </div>
    );
  };

  // --------------------------------------------------------------------------
  // 8. GUEST SERVICES
  // --------------------------------------------------------------------------
  const renderServices = () => {
    const completeReq = (id) => {
      setData((prev) => ({ ...prev, guestRequests: prev.guestRequests.map((r) => (r.id === id ? { ...r, status: 'Completed' } : r)) }));
      showToast('Guest request completed.');
    };
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Guest Services Queue</h1>
          <p className="text-sm text-slate-500">Coordinate towels, laundry, transport, wake-up calls, and assistance</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b">
              <tr>
                <th className="px-4 py-3">Guest / Room</th>
                <th className="px-4 py-3">Request</th>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Priority</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.guestRequests.map((gr) => (
                <tr key={gr.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <div className="font-semibold">{getGuest(gr.guestId)?.name || 'Guest'}</div>
                    <div className="text-xs text-slate-500">Room {getRoom(gr.roomId)?.number || '?'}</div>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    <div className="font-medium">{gr.type}</div>
                    <div className="text-slate-500">{gr.description}</div>
                  </td>
                  <td className="px-4 py-3 text-xs">{gr.department} · {gr.assignedTo}</td>
                  <td className="px-4 py-3"><Badge label={gr.priority} /></td>
                  <td className="px-4 py-3"><Badge label={gr.status} /></td>
                  <td className="px-4 py-3 text-right">
                    {gr.status !== 'Completed' && (
                      <button onClick={() => completeReq(gr.id)} className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-emerald-600 text-white hover:bg-emerald-700">Mark Done</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  // --------------------------------------------------------------------------
  // 9. RESTAURANT & ROOM SERVICE
  // --------------------------------------------------------------------------
  const postOrderToFolio = (orderId) => {
    const ord = data.restaurantOrders.find((o) => o.id === orderId);
    if (!ord || ord.postedToFolio) return;
    setData((prev) => {
      const targetFolio = prev.folios.find((f) => f.guestId === ord.guestId);
      if (!targetFolio) return prev;
      const meta = addNotificationAndLog(prev, `Order ${ord.ref} (${formatMoney(ord.total)}) posted to folio.`, 'billing', `Posted ${ord.ref} to Guest Folio ${targetFolio.reservationRef}`);
      return {
        ...prev,
        ...meta,
        restaurantOrders: prev.restaurantOrders.map((o) => (o.id === orderId ? { ...o, postedToFolio: true, deliveryStatus: 'Delivered' } : o)),
        folios: prev.folios.map((f) =>
          f.id === targetFolio.id
            ? { ...f, charges: [...f.charges, { id: uid('CHG'), date: todayStr(), category: 'Restaurant', description: `Room Service ${ord.ref}`, amount: ord.total }] }
            : f
        )
      };
    });
    showToast(`Order ${ord.ref} posted to guest folio!`);
  };

  const renderRestaurant = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Restaurant & Room Service</h1>
        <p className="text-sm text-slate-500">Modular F&B catalog and orders (can be toggled off in Settings)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900 mb-3">Menu Catalog</h2>
          <div className="space-y-2.5">
            {data.menuItems.map((m) => (
              <div key={m.id} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50">
                <div>
                  <div className="text-xs font-semibold text-slate-800">{m.name}</div>
                  <div className="text-[11px] text-slate-500">{m.category}</div>
                </div>
                <div className="text-xs font-bold text-slate-900">{formatMoney(m.price)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm overflow-x-auto">
          <h2 className="text-sm font-semibold text-slate-900 mb-3">Room Service Orders</h2>
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b">
              <tr>
                <th className="px-3 py-2.5">Order</th>
                <th className="px-3 py-2.5">Guest / Room</th>
                <th className="px-3 py-2.5">Total</th>
                <th className="px-3 py-2.5">Status</th>
                <th className="px-3 py-2.5 text-right">Folio Sync</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.restaurantOrders.map((o) => (
                <tr key={o.id}>
                  <td className="px-3 py-3 font-medium text-xs">{o.ref}</td>
                  <td className="px-3 py-3 text-xs">{getGuest(o.guestId)?.name} · Rm {getRoom(o.roomId)?.number}</td>
                  <td className="px-3 py-3 font-semibold text-xs">{formatMoney(o.total)}</td>
                  <td className="px-3 py-3"><Badge label={o.prepStatus} /></td>
                  <td className="px-3 py-3 text-right">
                    {o.postedToFolio ? (
                      <span className="text-xs text-emerald-600 font-medium">Posted</span>
                    ) : (
                      <button onClick={() => postOrderToFolio(o.id)} className={`px-2.5 py-1.5 rounded-lg text-xs font-medium text-white ${theme.primary}`}>Post to Folio</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // --------------------------------------------------------------------------
  // 10. BILLING & PAYMENTS
  // --------------------------------------------------------------------------
  const [payModal, setPayModal] = useState(null);
  const [payForm, setPayForm] = useState({ amount: '', method: PAYMENT_METHODS[0], note: '' });

  const renderBilling = () => {
    const submitPayment = (e) => {
      e.preventDefault();
      if (!payModal || !Number(payForm.amount)) return;
      const amt = Number(payForm.amount);
      setData((prev) => {
        const meta = addNotificationAndLog(prev, `Payment of ${formatMoney(amt)} recorded on ${payModal.reservationRef} (${payForm.method}).`, 'billing', `Recorded ${formatMoney(amt)} payment on ${payModal.reservationRef}`);
        return {
          ...prev,
          ...meta,
          folios: prev.folios.map((f) =>
            f.id === payModal.id
              ? { ...f, payments: [...f.payments, { id: uid('PAY'), date: todayStr(), method: payForm.method, amount: amt, note: payForm.note || 'Payment received' }] }
              : f
          )
        };
      });
      setPayModal(null);
      setPayForm({ amount: '', method: PAYMENT_METHODS[0], note: '' });
      showToast('Payment recorded (no card details stored).');
    };

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Billing & Guest Folios</h1>
            <p className="text-sm text-slate-500">Tax: {data.settings.taxRate}% · Service Charge: {data.settings.serviceChargeRate}% · No card details are stored.</p>
          </div>
          <button onClick={() => window.print()} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-white border border-slate-200 hover:bg-slate-50">
            <Printer className="w-4 h-4" /> Print Summary
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {data.folios.map((f) => {
            const subtotal = f.charges.reduce((s, c) => s + Number(c.amount || 0), 0);
            const tax = subtotal * (data.settings.taxRate / 100);
            const svc = subtotal * (data.settings.serviceChargeRate / 100);
            const grandTotal = subtotal + tax + svc - Number(f.discount || 0);
            const paid = f.payments.reduce((s, p) => s + Number(p.amount || 0), 0);
            const balance = Math.max(0, grandTotal - paid);

            return (
              <div key={f.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <div className="text-base font-bold text-slate-900">{getGuest(f.guestId)?.name || 'Guest'} · Room {f.roomNumber}</div>
                    <div className="text-xs text-slate-500">Folio Ref: {f.reservationRef}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-xs text-slate-500">Balance Due</div>
                      <div className={`text-lg font-bold ${balance > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>{formatMoney(balance)}</div>
                    </div>
                    {balance > 0 && (
                      <button onClick={() => { setPayModal(f); setPayForm({ amount: Math.round(balance), method: PAYMENT_METHODS[0], note: '' }); }} className={`px-3.5 py-2 rounded-xl text-xs font-medium text-white ${theme.primary}`}>
                        Record Payment
                      </button>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 text-xs">
                  <div>
                    <div className="font-semibold text-slate-700 mb-2">Charges</div>
                    {f.charges.map((c) => (
                      <div key={c.id} className="flex justify-between py-1 border-b border-slate-50">
                        <span className="text-slate-600">{c.description}</span>
                        <span className="font-medium">{formatMoney(c.amount)}</span>
                      </div>
                    ))}
                    <div className="flex justify-between py-1 text-slate-500"><span>Tax ({data.settings.taxRate}%) + Service ({data.settings.serviceChargeRate}%)</span><span>{formatMoney(tax + svc)}</span></div>
                  </div>
                  <div>
                    <div className="font-semibold text-slate-700 mb-2">Payments Recorded</div>
                    {f.payments.length === 0 ? <div className="text-slate-400 italic">No payments yet</div> : f.payments.map((p) => (
                      <div key={p.id} className="flex justify-between py-1 border-b border-slate-50">
                        <span className="text-slate-600">{p.method} ({p.date})</span>
                        <span className="font-medium text-emerald-700">{formatMoney(p.amount)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <Modal open={!!payModal} onClose={() => setPayModal(null)} title="Record Guest Payment">
          <form onSubmit={submitPayment} className="space-y-4">
            <div>
              <label className="block text-xs font-medium mb-1">Amount ({data.settings.currency})</label>
              <input required type="number" min="1" value={payForm.amount} onChange={(e) => setPayForm({ ...payForm, amount: e.target.value })} className="w-full px-3 py-2 text-sm border rounded-xl" />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Payment Method</label>
              <select value={payForm.method} onChange={(e) => setPayForm({ ...payForm, method: e.target.value })} className="w-full px-3 py-2 text-sm border rounded-xl">
                {PAYMENT_METHODS.map((m) => <option key={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Reference / Note</label>
              <input value={payForm.note} onChange={(e) => setPayForm({ ...payForm, note: e.target.value })} className="w-full px-3 py-2 text-sm border rounded-xl" placeholder="e.g. Receipt #1024" />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setPayModal(null)} className="px-4 py-2 text-sm border rounded-xl">Cancel</button>
              <button type="submit" className={`px-4 py-2 text-sm rounded-xl text-white ${theme.primary}`}>Confirm Payment</button>
            </div>
          </form>
        </Modal>
      </div>
    );
  };

  // --------------------------------------------------------------------------
  // 11. STAFF MANAGEMENT
  // --------------------------------------------------------------------------
  const renderStaff = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Staff & Access Control</h1>
        <p className="text-sm text-slate-500">Demo role switcher simulates RBAC visibility. Production deployments require server-side authentication & authorization.</p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-800 flex items-center gap-3">
        <Lock className="w-4 h-4 shrink-0" />
        <span><strong>Security Notice:</strong> Frontend role switching and localStorage persistence are for prototype demonstration only. Production environments must use secure backend auth (e.g., Supabase/PostgreSQL + HTTPS + server-side RBAC).</span>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b">
            <tr>
              <th className="px-4 py-3">Staff Member</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Department</th>
              <th className="px-4 py-3">Email</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.staff.map((s) => (
              <tr key={s.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-semibold text-slate-900">{s.name}</td>
                <td className="px-4 py-3"><Badge label={s.role} /></td>
                <td className="px-4 py-3 text-xs">{s.department}</td>
                <td className="px-4 py-3 text-xs text-slate-500">{s.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // --------------------------------------------------------------------------
  // 12. REPORTS & ANALYTICS
  // --------------------------------------------------------------------------
  const exportCSV = () => {
    const rows = [
      ['Metric', 'Value'],
      ['Hotel Name', data.settings.hotelName],
      ['Total Rooms', kpis.totalRooms],
      ['Occupancy %', `${kpis.occupancyPct}%`],
      ['ADR', kpis.adr],
      ['RevPAR', kpis.revpar],
      ['Collected Revenue', kpis.totalRevenue],
      ['Outstanding Balances', kpis.totalOutstanding]
    ];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hotel-report-${todayStr()}.csv`;
    a.click();
    showToast('Report exported as CSV.');
  };

  const renderReports = () => {
    const deptData = [
      { name: 'Front Desk', completed: data.reservations.filter((r) => r.status === 'Checked-in').length + 4 },
      { name: 'Housekeeping', completed: data.housekeepingTasks.filter((t) => t.status === 'Completed').length + 5 },
      { name: 'Maintenance', completed: data.maintenanceTickets.filter((m) => m.status === 'Resolved').length + 2 },
      { name: 'Guest Svcs', completed: data.guestRequests.filter((g) => g.status === 'Completed').length + 3 }
    ];
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Reports & Analytics</h1>
            <p className="text-sm text-slate-500">Operational KPIs, ADR, RevPAR, and exportable management reports</p>
          </div>
          <div className="flex gap-2">
            <button onClick={exportCSV} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-white border border-slate-200 hover:bg-slate-50">
              <Download className="w-4 h-4" /> Export CSV
            </button>
            <button onClick={() => window.print()} className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white ${theme.primary}`}>
              <Printer className="w-4 h-4" /> Print Report
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200"><div className="text-xs text-slate-500">Occupancy Rate</div><div className="text-2xl font-bold mt-1">{kpis.occupancyPct}%</div></div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200"><div className="text-xs text-slate-500">ADR (Avg Daily Rate)</div><div className="text-2xl font-bold mt-1">{formatMoney(kpis.adr)}</div></div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200"><div className="text-xs text-slate-500">RevPAR</div><div className="text-2xl font-bold mt-1">{formatMoney(kpis.revpar)}</div></div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200"><div className="text-xs text-slate-500">Collected Revenue</div><div className="text-2xl font-bold mt-1">{formatMoney(kpis.totalRevenue)}</div></div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900 mb-4">Department Performance (Completed Actions)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="completed" fill={theme.hex} radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  };

  // --------------------------------------------------------------------------
  // 13. SETTINGS (HOTEL CONFIGURATION)
  // --------------------------------------------------------------------------
  const updateSetting = (key, value) => {
    setData((prev) => ({ ...prev, settings: { ...prev.settings, [key]: value } }));
  };

  const renderSettings = () => (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Hotel Configuration</h1>
          <p className="text-sm text-slate-500">Customize branding, currency, taxes, and modules for any hotel property</p>
        </div>
        <button onClick={handleResetDemo} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-rose-600 bg-rose-50 border border-rose-200 hover:bg-rose-100">
          <RefreshCw className="w-4 h-4" /> Reset Demo Data
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
        <h2 className="text-sm font-semibold text-slate-900 border-b pb-2">Property Identity</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Hotel Name</label>
            <input value={data.settings.hotelName} onChange={(e) => updateSetting('hotelName', e.target.value)} className="w-full px-3 py-2 text-sm border rounded-xl" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Logo Initials (2 chars)</label>
            <input maxLength={3} value={data.settings.logoInitials} onChange={(e) => updateSetting('logoInitials', e.target.value.toUpperCase())} className="w-full px-3 py-2 text-sm border rounded-xl" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-700 mb-1">Address</label>
            <input value={data.settings.address} onChange={(e) => updateSetting('address', e.target.value)} className="w-full px-3 py-2 text-sm border rounded-xl" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Phone Number</label>
            <input value={data.settings.phone} onChange={(e) => updateSetting('phone', e.target.value)} className="w-full px-3 py-2 text-sm border rounded-xl" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Email</label>
            <input value={data.settings.email} onChange={(e) => updateSetting('email', e.target.value)} className="w-full px-3 py-2 text-sm border rounded-xl" />
          </div>
        </div>

        <h2 className="text-sm font-semibold text-slate-900 border-b pb-2 pt-2">Financial & Operational Defaults</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Currency</label>
            <select value={data.settings.currency} onChange={(e) => updateSetting('currency', e.target.value)} className="w-full px-3 py-2 text-sm border rounded-xl">
              {Object.entries(CURRENCIES).map(([code, info]) => (
                <option key={code} value={code}>{info.symbol} {info.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Tax Rate (%)</label>
            <input type="number" step="0.5" value={data.settings.taxRate} onChange={(e) => updateSetting('taxRate', Number(e.target.value))} className="w-full px-3 py-2 text-sm border rounded-xl" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Service Charge (%)</label>
            <input type="number" step="0.5" value={data.settings.serviceChargeRate} onChange={(e) => updateSetting('serviceChargeRate', Number(e.target.value))} className="w-full px-3 py-2 text-sm border rounded-xl" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Check-In Time</label>
            <input type="time" value={data.settings.checkInTime} onChange={(e) => updateSetting('checkInTime', e.target.value)} className="w-full px-3 py-2 text-sm border rounded-xl" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Check-Out Time</label>
            <input type="time" value={data.settings.checkOutTime} onChange={(e) => updateSetting('checkOutTime', e.target.value)} className="w-full px-3 py-2 text-sm border rounded-xl" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Theme Accent</label>
            <select value={data.settings.accentTheme} onChange={(e) => updateSetting('accentTheme', e.target.value)} className="w-full px-3 py-2 text-sm border rounded-xl">
              {Object.entries(ACCENT_THEMES).map(([key, t]) => <option key={key} value={key}>{t.name}</option>)}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div>
            <div className="text-sm font-medium text-slate-900">Enable Restaurant & Room Service Module</div>
            <div className="text-xs text-slate-500">Disable this for boutique properties without F&B operations.</div>
          </div>
          <input type="checkbox" checked={data.settings.restaurantModuleEnabled} onChange={(e) => updateSetting('restaurantModuleEnabled', e.target.checked)} className="w-5 h-5 accent-indigo-600 rounded cursor-pointer" />
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'overview': return renderOverview();
      case 'frontdesk': return renderFrontDesk();
      case 'reservations': return renderReservations();
      case 'rooms': return renderRooms();
      case 'guests': return renderGuests();
      case 'housekeeping': return renderHousekeeping();
      case 'maintenance': return renderMaintenance();
      case 'services': return renderServices();
      case 'restaurant': return data.settings.restaurantModuleEnabled ? renderRestaurant() : renderOverview();
      case 'billing': return renderBilling();
      case 'staff': return renderStaff();
      case 'reports': return renderReports();
      case 'settings': return renderSettings();
      default: return renderOverview();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex text-slate-800 font-sans">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && <div className="fixed inset-0 bg-slate-900/40 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-slate-900 text-slate-300 flex flex-col transform transition-transform duration-200 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-5 flex items-center gap-3 border-b border-slate-800">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white shadow ${theme.primary}`}>
            {data.settings.logoInitials}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold text-white truncate">{data.settings.hotelName}</div>
            <div className="text-[11px] text-slate-400">Universal Hotel PMS</div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { setActiveSection(item.id); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition ${active ? `${theme.primary} text-white shadow-sm` : 'text-slate-400 hover:text-white hover:bg-slate-800/80'}`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-800 text-[11px] text-slate-500">
          Local Demo Mode · {data.settings.currency}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 lg:px-6 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100">
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500">
              <Building2 className="w-4 h-4 text-slate-400" />
              <span className="font-medium text-slate-700">{data.settings.hotelName}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="hidden md:inline text-xs text-slate-500">Demo Role:</span>
              <select value={activeRole} onChange={(e) => setActiveRole(e.target.value)} className="text-xs font-medium px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 focus:outline-none">
                {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            <div className="relative">
              <button
                onClick={() => {
                  setNotifOpen(!notifOpen);
                  if (!notifOpen) {
                    setData((prev) => ({ ...prev, notifications: prev.notifications.map((n) => ({ ...n, read: true })) }));
                  }
                }}
                className="relative p-2 rounded-xl text-slate-600 hover:bg-slate-100"
              >
                <Bell className="w-5 h-5" />
                {unreadNotifs > 0 && <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500" />}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 z-50">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b">
                    <span className="text-xs font-semibold text-slate-900">Notifications</span>
                    <button onClick={() => setNotifOpen(false)} className="text-slate-400 hover:text-slate-600"><X className="w-3.5 h-3.5" /></button>
                  </div>
                  <div className="max-h-64 overflow-y-auto space-y-2">
                    {data.notifications.length === 0 ? (
                      <div className="text-xs text-slate-400 text-center py-4">No notifications</div>
                    ) : data.notifications.map((n) => (
                      <div key={n.id} className="text-xs p-2 rounded-lg bg-slate-50">
                        <div className="text-slate-800">{n.text}</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">{n.time}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Active Section */}
        <main className="flex-1 p-4 lg:p-6 max-w-7xl w-full mx-auto">
          {renderContent()}
        </main>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-medium text-white flex items-center gap-2 ${toast.type === 'error' ? 'bg-rose-600' : 'bg-slate-900'}`}>
          {toast.type === 'error' ? <AlertTriangle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
          {toast.message}
        </div>
      )}
    </div>
  );
}