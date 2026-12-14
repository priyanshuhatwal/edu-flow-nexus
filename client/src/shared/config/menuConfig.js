import {
  LayoutDashboard,
  BookOpen,
  ClipboardCheck,
  UserPlus,
  Users,
  CreditCard,
  School,
  ShieldCheck,
  PlusCircle,
  Shapes,
  CardSim,
  School2,
  GraduationCap,
  CalendarDays,
  BarChart3,
  Megaphone,
  MessageSquare,
  Settings
} from "lucide-react";

const ADMIN_BASE = "/admin";
const withAdmin = (path) => `${ADMIN_BASE}${path}`;

const TEACHER_BASE = "/teacher";
const withTeacher = (path) => `${TEACHER_BASE}${path}`;

export const menuConfig = {
  admin: [
    {
      group: "Overview",
      items: [
        {
          name: "Dashboard",
          path: withAdmin("/dashboard"),
          icon: LayoutDashboard,
        },
      ],
    },
    {
      group: "Management",
      items: [
        { name: "Students", path: withAdmin("/students"), icon: Users },
        { name: "Teachers", path: withAdmin("/teachers"), icon: ShieldCheck },
        { name: "Subjects", path: withAdmin("/SubjectList"), icon: Shapes },
        { name: "Fee Records", path: withAdmin("/class-fee-records"), icon: CardSim },
        { name: "Classes", path: withAdmin("/classes"), icon: School2 },
        { name: "Schedule", path: withAdmin("/schedule"), icon: School2 },
      ],
    },
    {
      group: "Financials",
      items: [
        { name: "Payments", path: withAdmin("/payment-records"), icon: CreditCard },
        { name: "Fee Structure", path: withAdmin("/create-fee"), icon: BookOpen },
        { name: "Attendance", path: withAdmin("/addattendance"), icon: ClipboardCheck },
      ],
    },
    {
      group: "Direct Entry",
      items: [
        { name: "New Teacher", path: withAdmin("/create-teacher"), icon: UserPlus },
        { name: "New Student", path: withAdmin("/addStudent"), icon: PlusCircle },
        { name: "New Class", path: withAdmin("/addClass"), icon: School },
      ],
    },
  ],


  teacher: [
    {
      group: "Overview",
      items: [
        {
          name: "Dashboard",
          path: withTeacher("/dashboard"),
          icon: LayoutDashboard,
        },
        {
          name: "My Schedule",
          path: withTeacher("/schedule"),
          icon: CalendarDays,
        },
      ],
    },

    {
      group: "Academic",
      items: [
        {
          name: "My Classes",
          path: withTeacher("/classes"),
          icon: School,
        },
        {
          name: "My Students",
          path: withTeacher("/mystudents"),
          icon: Users,
        },
        {
          name: "Attendance",
          path: withTeacher("/attendance"),
          icon: ClipboardCheck,
        },
        {
          name: "Assignments",
          path: withTeacher("/assignments"),
          icon: BookOpen,
        },
        {
          name: "Results & Marks",
          path: withTeacher("/results"),
          icon: BarChart3,
        },
      ],
    },

    {
      group: "Communication",
      items: [
        {
          name: "Announcements",
          path: withTeacher("/announcements"),
          icon: Megaphone,
        },
        {
          name: "Messages",
          path: withTeacher("/messages"),
          icon: MessageSquare,
        },
      ],
    },

    {
      group: "Profile",
      items: [
        {
          name: "My Profile",
          path: withTeacher("/profile"),
          icon: GraduationCap,
        },
        {
          name: "Settings",
          path: withTeacher("/settings"),
          icon: Settings,
        },
      ],
    },
  ],

};
