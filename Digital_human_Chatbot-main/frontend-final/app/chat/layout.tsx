import Sidebar from "../../components/chat/Sidebar";
import TopProfileMenu from "@/components/TopProfileMenu";

export default function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      
      {/* LEFT SIDEBAR */}
      <Sidebar />

      {/* RIGHT CHAT AREA */}
      <div style={{ flex: 1, position: "relative" }}>
        
        {/* 🔝 TOP RIGHT PROFILE ICON */}
        <div style={{ position: "absolute", top: 16, right: 16 }}>
          <TopProfileMenu />
        </div>

        {children}
      </div>
    </div>
  );
}