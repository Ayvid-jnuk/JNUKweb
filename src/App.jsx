import React, { useState } from "react";

export default function App() {
  const tabs = ["Home", "Demo", "Why JNUK", "Docs", "About"];
  const [activeTab, setActiveTab] = useState("Home");

  const renderContent = () => {
    switch (activeTab) {
      case "Home":
        return (
          <section className="py-20 px-6 md:px-20 bg-gray-50 min-h-screen">
            <div className="max-w-3xl mx-auto text-center">
              <img src="/jnuk.png" alt="JNUK Logo" className="mx-auto w-32 mb-6" />
              <h1 className="text-5xl font-bold mb-4">JNUK</h1>
              <p className="text-lg text-gray-700 mb-4">
                JNUK (v1.0.0) is a secure personal data container, built to keep your files private.
              </p>
              <p className="text-sm text-gray-500 italic mb-10">
                [NOTE]: Early release. Only 20 selected test users have access to the download link. Email in About for access.
              </p>

              <h2 className="text-3xl font-semibold mb-6">Mythical Analysis</h2>
              <div className="text-left space-y-4 text-gray-700">
                <p>
                  Imagine a massive cargo ship loaded with all kinds of items — fish, gold, meat, clothes, and more. At Port A, everything is messy and unorganised; boxes are scattered randomly with no structure.
                </p>
                <p>
                  As the ship begins its journey toward Port B, something unique happens. Before reaching the destination, the cargo self-organises — sorting every box neatly based on type and quantity, without any manual work. The ship transforms chaos into order all by itself.
                </p>
                <p>
                  Once the ship is organised, a special security submarine emerges. This submarine’s job is to escort the ship safely to Port B only. Because of its HWID-locked identity, it doesn’t recognise any other ports in the world → only Port B exists for it.
                </p>
                <p className="font-semibold">This analogy represents how JNUK:</p>
                <ul className="list-disc list-inside ml-6 space-y-1">
                  <li>Sorts and categorises files automatically,</li>
                  <li>Protects the container data and limits access efficiently,</li>
                  <li>Uses hardware-bound security to ensure data reaches only the intended environment.</li>
                </ul>
              </div>
            </div>
          </section>
        );

      case "Demo":
        return (
          <section className="py-20 px-6 md:px-20 bg-white min-h-screen">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-bold mb-6">Demo</h2>
              <p className="text-gray-700">Download guide & usage videos coming soon!</p>
            </div>
          </section>
        );

      case "Why JNUK":
        return (
          <section className="py-20 px-6 md:px-20 bg-gray-50 min-h-screen">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-bold mb-6 text-center">Why JNUK?</h2>
              <p className="text-gray-700 mb-6 text-left">
                There are tons of ways to store and manage files — cloud services, containers, compression tools…(why JNUK?). 
                JNUK exists for everyday use; as privacy, security with simplicity and full control over your data still matters.
              </p>

              <div className="grid md:grid-cols-2 gap-6 text-gray-700">
                <div className="space-y-2">
                  <p><strong>Dropbox / Google Drive / OneDrive / iCloud:</strong> Cloud-based storage — your data leaves your device, requires accounts, and is subject to breaches.</p>
                  <p><strong>Zip / 7-Zip / WinRAR:</strong> Compressed archives — no automatic encryption, no integrity checks, manual handling.</p>
                  <p><strong>Docker / Podman:</strong> Containers for apps — not designed for personal files, too complex for everyday users.</p>
                  <p><strong>Box / Mega / pCloud:</strong> Online storage with encryption — but still cloud-dependent and subscription-based.</p>
                  <p><strong>Syncthing / Resilio Sync:</strong> Peer-to-peer sync — great for sharing, but complicated to set up for personal vaults.</p>
                </div>
                <div className="space-y-2">
                  <p><strong>VeraCrypt / BitLocker / FileVault:</strong> Full-disk or volume encryption — powerful but overkill for simple personal containers.</p>
                  <p><strong>Nextcloud / OwnCloud:</strong> Self-hosted cloud — requires server setup, maintenance, and tech knowledge.</p>
                  <p><strong>Google Keep / Evernote / Notion:</strong> Note/file organizers — not meant for secure personal vaults or encrypted storage.</p>
                  <p><strong>RAID / NAS solutions:</strong> Hardware-level storage redundancy — expensive, bulky, not portable for everyday use.</p>
                  <p><strong>Amazon S3 / Azure Blob / DigitalOcean Spaces:</strong> Cloud object storage — designed for companies, developers and apps, not simple personal file protection.</p>
                  <p><strong>Encrypted USB drives:</strong> Physical security — portable but easy to lose, limited in-built functionality.</p>
                </div>
              </div>

              <p className="mt-6 italic text-gray-600 text-left">
                JNUK isn’t here to replace these tools — it’s here to give YOU a <strong>private, encrypted, offline, lightweight and portable vault</strong> that keeps control in your hands at all times.
              </p>
            </div>
          </section>
        );

      case "Docs":
        return (
          <section className="py-20 px-6 md:px-20 bg-white min-h-screen">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-bold mb-10 text-center">Documentation</h2>
              <div className="grid md:grid-cols-2 gap-10">
                {[
                  {img: "/assets/create.png", title: "Step 1: Select Files", desc: "Select files to secure in the container (any file-type accepted)."},
                  {img: "/assets/save.png", title: "Step 2: Create Container", desc: "Generate your encrypted container."},
                  {img: "/assets/lock.png", title: "Step 3: Lock Container", desc: "Save the one-time key. Without this key, you cannot access the container."},
                  {img: "/assets/load.png", title: "Step 4: Load Container", desc: "Load container and enter the one-time key."},
                  {img: "/assets/deadman.png", title: "Step 5: Deadman Switch", desc: "Deletes the currently loaded container (v1.0.0). Future versions will be more advanced."},
                  {img: "/assets/deviceID.png", title: "Step 6: Device Lock", desc: "Only one device is supported. Each can view their device id."}
                ].map((step, i) => (
                  <div key={i} className="bg-gray-50 p-6 rounded-lg shadow-md flex flex-col items-center">
                    <img src={step.img} alt={step.title} className="w-32 h-32 object-contain rounded mb-4"/>
                    <h3 className="text-xl font-semibold mb-2 text-center">{step.title}</h3>
                    <p className="text-gray-700 text-center">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case "About":
        return (
          <section className="py-20 px-6 md:px-20 bg-gray-50 min-h-screen">
            <div className="max-w-3xl mx-auto text-gray-700">
              <h2 className="text-4xl font-bold mb-6 text-center">About & Feedback</h2>
              <p className="mb-4">JNUK is a secure personal data container designed to give you complete control over your files. Built from the ground up to ensure privacy, integrity, and simplicity.</p>
              <p className="mb-4">It is an offline, local vault that encrypts the data and locks it securely with a one-time key.</p>
              <ul className="list-disc list-inside space-y-2 mb-6">
                <li><strong>Privacy First:</strong> Your data stays on your device, encrypted and inaccessible to anyone else.</li>
                <li><strong>Simplicity:</strong> Easy-to-use interface for creating, accessing, and managing your secure container.</li>
                <li><strong>Lightweight:</strong> Minimal resource usage, ensuring smooth performance.</li>
                <li><strong>Flexible & Scalable:</strong> Handles all file types safely.</li>
                <li><strong>Portable:</strong> Easily move your container between devices securely.</li>
              </ul>
              <p className="mb-2">Developer: Divya Kunj Bariyait</p>
              <p className="mb-2">Email: intdevker@gmail.com</p>
              <p className="italic mb-2">Feedback and suggestions are welcome!</p>
              <p className="italic text-gray-500">
                [NOTE]: Early release. Only 20 selected users have access to download link. Contact email above.
              </p>
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <div className="font-sans min-h-screen text-gray-900">
      {/* Navbar Tabs */}
      <nav className="bg-gray-900 text-white sticky top-0 z-50 shadow-md">
        <div className="max-w-6xl mx-auto px-6 md:px-20">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold">JNUK</h1>
            <div className="flex space-x-4">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  className={`px-3 py-2 rounded font-medium transition-all ${
                    activeTab === tab
                      ? "bg-yellow-500 text-gray-900 shadow-lg"
                      : "hover:bg-yellow-400 hover:text-gray-900"
                  }`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Tab Content */}
      <main>{renderContent()}</main>
    </div>
  );
}



