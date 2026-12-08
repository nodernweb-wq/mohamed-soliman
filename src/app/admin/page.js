import AdminApp from "@/components/admin/AdminApp";

export const metadata = { title: "لوحة التحكم", robots: { index: false, follow: false, nocache: true } };

export default function AdminPage() { return <div dir="rtl" lang="ar" className="adm min-h-svh"><AdminApp /></div>; }
