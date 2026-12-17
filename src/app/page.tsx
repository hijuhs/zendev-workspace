"use client";
import { useState } from "react";
import LeftBar from "./components/LeftBar";
import TopHeader from "./components/TopHeader";
import ZenChatLeft from "./components/ZenChatLeft";
import ZenChatRight from "./components/ZenChatRight";
import ZenMeetLeft from "./components/ZenMeetLeft";
import ZenMeetRight from "./components/ZenMeetRight";
import CmcChatLeft from "./components/CmcChatLeft";
import CmcChatRight from "./components/CmcChatRight";
import CmcMeetLeft from "./components/CmcMeetLeft";
import CmcMeetRight from "./components/CmcMeetRight";

export default function Home() {
  const [workspace, setWorkspace] = useState("ZD");
  const [activeTab, setActiveTab] = useState("chat");
  const [zenSelected, setZenSelected] = useState("Zendev Team");
  const [cmcSelected, setCmcSelected] = useState("Choose My Career Team");

  return (
    <div className="flex h-screen w-screen overflow-hidden">
      
      <LeftBar workspace={workspace} setWorkspace={setWorkspace} />

      {/* Left Sidebar */}
      {workspace === "ZD" && activeTab === "chat" && (
        <ZenChatLeft selected={zenSelected} setSelected={setZenSelected} activeTab={activeTab} setActiveTab={setActiveTab} />
      )}
      {workspace === "ZD" && activeTab === "meet" && (
        <ZenMeetLeft activeTab={activeTab} setActiveTab={setActiveTab} />
      )}
      {workspace === "CMC" && activeTab === "chat" && (
        <CmcChatLeft selected={cmcSelected} setSelected={setCmcSelected} activeTab={activeTab} setActiveTab={setActiveTab} />
      )}
      {workspace === "CMC" && activeTab === "meet" && (
        <CmcMeetLeft activeTab={activeTab} setActiveTab={setActiveTab} />
      )}

    
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopHeader workspace={workspace} />

        {workspace === "ZD" && activeTab === "chat" && <ZenChatRight selected={zenSelected} />}
        {workspace === "ZD" && activeTab === "meet" && <ZenMeetRight setActiveTab={setActiveTab} />}
        {workspace === "CMC" && activeTab === "chat" && <CmcChatRight selected={cmcSelected} />}
        {workspace === "CMC" && activeTab === "meet" && <CmcMeetRight setActiveTab={setActiveTab} />}
      </div>
    </div>
  );
}