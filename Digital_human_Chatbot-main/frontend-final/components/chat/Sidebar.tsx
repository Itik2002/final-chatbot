// "use client";

// export default function Sidebar() {
//   return (
//     <div className="sidebar">
//       <div className="sidebar-header">
//         <h2>ChatGPT</h2>
//       </div>

//       <button className="new-chat-btn">+ New chat</button>

      

//       <div className="sidebar-footer">
//         <p>User name</p>
//       </div>
//     </div>
//   );
// }
// "use client";

// import { useRouter } from "next/navigation";

// export default function Sidebar() {
//   const router = useRouter();

//   const handleNewChat = async () => {
//     try {
//       const token = localStorage.getItem("access_token");

//       if (!token) {
//         alert("Please login again");
//         router.push("/login");
//         return;
//       }

//       const res = await fetch("http://localhost:8000/chat/sessions", {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${token}`,
//           "Content-Type": "application/json",
//         },
//       });

//       if (!res.ok) {
//         throw new Error("Session creation failed");
//       }

//       const data = await res.json();

//       console.log("🆕 NEW SESSION CREATED:", data.session_id);

//       // ✅ go to new session
//       router.push(`/chat/${data.session_id}`);
//     } catch (err) {
//       console.error(err);
//       alert("Unable to create new chat");
//     }
//   };

//   return (
//     <div className="sidebar">
//       <div className="sidebar-header">
//         <h2>ChatGPT</h2>
//       </div>

//       <button className="new-chat-btn" onClick={handleNewChat}>
//         + New chat
//       </button>

//       <div className="sidebar-footer">
//         <p>User name</p>
//       </div>
//     </div>
//   );
// }
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Session = {
  session_id: string;
  session_title: string;
  created_at: string;
};

export default function Sidebar() {
  const router = useRouter();
  const [sessions, setSessions] = useState<Session[]>([]);

  // 🔹 Load previous chats (like ChatGPT)
  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) return;

    fetch("http://localhost:8000/chat/sessions", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then(setSessions)
      .catch(console.error);
  }, []);

  // 🔹 Create new chat
  const handleNewChat = async () => {
    try {
      const token = localStorage.getItem("access_token");

      if (!token) {
        alert("Please login again");
        router.push("/login");
        return;
      }

      const res = await fetch("http://localhost:8000/chat/sessions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) {
        throw new Error("Session creation failed");
      }

      const data = await res.json();

      // 👉 open new chat
      router.push(`/chat/${data.session_id}`);
    } catch (err) {
      console.error(err);
      alert("Unable to create new chat");
    }
  };

  // 🔹 Open old chat
  const openChat = (sessionId: string) => {
    router.push(`/chat/${sessionId}`);
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>ChatGPT</h2>
      </div>

      <button className="new-chat-btn" onClick={handleNewChat}>
        + New chat
      </button>

      {/* 🔹 Previous chats */}
      <div className="sidebar-chats">
        {sessions.map((s) => (
          <div
            key={s.session_id}
            className="sidebar-chat-item"
            onClick={() => openChat(s.session_id)}
          >
            {s.session_title || "New chat"}
          </div>
        ))}
      </div>
    </div>
  );
}
