import type { Metadata } from "next";
import CustomCursor from "./CustomCursor";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

// गुगल फॉन्ट्स एकदम वेगाने लोड होण्यासाठी (Speed SEO Optimize)
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

// १००% परफेक्ट एसइओ डेटा (Google Metadata)
export const metadata = {
  title: "ProjectBazzar | Next-Gen Digital Solutions", // 🎯 टॅबमध्ये दिसणारे नाव
  description: "Professional Website Development, MERN Stack, WordPress & SEO Services in Pune & Nashik",
  icons: {
    icon: "../assets/images/logosss.png", // 🎯 टॅबमध्ये दाखवायचा तुझा लोगो/आयकॉन
    // जर .ico फाईल असेल तर: icon: "/favicon.ico"
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Bootstrap 5, Icons, आणि Font-Awesome (बाहेरून लोड न करता थेट लिंक) */}
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
        <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css" rel="stylesheet" />
        <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css" rel="stylesheet" />
      </head>
      <body className={`${inter.variable} ${playfair.variable}`}>
        <CustomCursor /> {/* 🎯 अख्ख्या वेबसाईटसाठी कर्सर सेट केला */}
        {children}
        {/* Bootstrap JS लोड करणे (मोबाईलवर नॅव्हबार मेन्यू ओपन होण्यासाठी) */}
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" async></script>
      </body>
    </html>
  );
}