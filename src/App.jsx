import React, { useState } from "react";

export default function App() {
  const tabs = ["Home", "Demo", "Why JNUK", "Docs", "About"];
  const [activeTab, setActiveTab] = useState("Home");

  const pastelColors = {
    "Home": "#FFB3BA",
    "Demo": "#FFDFBA",
    "Why JNUK": "#FFFFBA",
    "Docs": "#BAFFB3",
    "About": "#BAE1FF"
  };

  const renderContent = () => {
    switch (activeTab) {
      case "Home":
        return (
          <div
            className="text-center py-20 min-h-screen flex flex-col justify-center items-center transition-colors duration-500"
            style={{ backgroundColor: pastelColors["Home"] }}
          >
            <img src="/jnuk.png" alt="JNUK Logo" className="mx-auto w-32 mb-6" />
            <h2 className="text-4xl font-bold mb-2">JNUK </h2>
            <p className="text-lg max-w-xl mx-auto">
              JNUK (v1.0.0) is a secure personal data container, an application built from scratch to keep your files private.
            </p>
            <p className="mt-4 text-sm italic">
              [NOTE]: This is an early release. Only 20 selected test users will have access to the application download link. 
              Please reach out via the email in the About section for accessing link.
            </p>
            <h4 className="text-2xl font-semibold mt-10 mb-4">Mythical Analysis:</h4>
              <p className="mb-4">
                Imagine a massive cargo ship loaded with all kinds of items — fish, gold, meat, clothes, and more. At Port A, everything is messy and unorganised; boxes are scattered randomly with no structure.
              </p>
              <p className="mb-4">
                As the ship begins its journey toward Port B, something unique happens. Before reaching the destination, the cargo self-organises — sorting every box neatly based on type and quantity, without any manual work. The ship transforms chaos into order all by itself.
              </p>
              <p className="mb-4">
                Once the ship is organised, a special security submarine emerges. This submarine’s job is to escort the ship safely to Port B only. Because of its HWID-locked identity, it doesn’t recognise any other ports in the world → only Port B exists for it. If someone tries to redirect it, confuse it, or trick it, the submarine simply refuses to go anywhere else.
              </p>
              <p className="mb-2 font-semibold">This analogy represents how JNUK:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Sorts and categorises files automatically,</li>
                <li>Protects the container data and limits access efficiently,</li>
                <li>Uses hardware-bound security to ensure the data reaches only the intended environment.</li>
              </ul>   

          </div>
        );
      case "Demo":
        return (
          <div
            className="text-center py-20 min-h-screen flex flex-col justify-center items-center transition-colors duration-500"
            style={{ backgroundColor: pastelColors["Demo"] }}
          >
            <h2 className="text-3xl font-bold mb-6">Demo</h2>
            <p>Download guide & usage videos coming soon!</p>
          </div>
        );
      case "Why JNUK":
        return (
          <div
            className="text-center py-20 min-h-screen flex flex-col justify-center items-center transition-colors duration-500"
            style={{ backgroundColor: pastelColors["Why JNUK"] }}
          >
            <h2 className="text-3xl font-bold mb-6">Why JNUK?</h2>
              <p className="max-w-xl mx-auto mb-6 text-left">
                There are tons of ways to store and manage files — cloud services, containers, compression tools…(why JNUK?). 
                JNUK exists for everyday use; as privacy, security with simplicity and full control over your data still matters.
              </p>
              <ul className="list-disc list-inside text-left max-w-xl space-y-3">
                <li><strong>Dropbox / Google Drive / OneDrive / iCloud:</strong> Cloud-based storage — your data leaves your device, requires accounts, and is subject to breaches.</li>
                <li><strong>Zip / 7-Zip / WinRAR:</strong> Compressed archives — no automatic encryption, no integrity checks, manual handling.</li>
                <li><strong>Docker / Podman:</strong> Containers for apps — not designed for personal files, too complex for everyday users.</li>
                <li><strong>Box / Mega / pCloud:</strong> Online storage with encryption — but still cloud-dependent and subscription-based.</li>
                <li><strong>Syncthing / Resilio Sync:</strong> Peer-to-peer sync — great for sharing, but complicated to set up for personal vaults.</li>
                <li><strong>VeraCrypt / BitLocker / FileVault:</strong> Full-disk or volume encryption — powerful but overkill for simple personal containers.</li>
                <li><strong>Nextcloud / OwnCloud:</strong> Self-hosted cloud — requires server setup, maintenance, and tech knowledge.</li>
                <li><strong>Google Keep / Evernote / Notion:</strong> Note/file organizers — not meant for secure personal vaults or encrypted storage.</li>
                <li><strong>RAID / NAS solutions:</strong> Hardware-level storage redundancy — expensive, bulky, not portable for everyday use.</li>
                <li><strong>Amazon S3 / Azure Blob / DigitalOcean Spaces:</strong> Cloud object storage — designed for companies, developers and apps, not simple personal file protection.</li>
                <li><strong>Encrypted USB drives:</strong> Physical security — portable but easy to lose, limited in-built functionality.</li>
                <li><strong>Time Machine / Windows Backup:</strong> System backups — good for recovery but not meant for selective, secure personal containers.</li>
                <li><strong>Cryptomator:</strong> Encrypted cloud vaults — still cloud-dependent.</li>
                <li><strong>Boxcryptor:</strong> Encryption wrapper for cloud services — adds complexity and too costly.</li>
              </ul>
              <p className="mt-6 max-w-xl mx-auto text-left italic">
                JNUK isn’t here to replace these tools — it’s here to give YOU a **private, encrypted, offline, lightweight and portable vault** that keeps control in your hands at all times.
              </p>
          </div>
        );
      case "Docs":
        return (
          <div
            className="text-center py-20 min-h-screen flex flex-col justify-center items-center transition-colors duration-500"
            style={{ backgroundColor: pastelColors["Docs"] }}
          >
            <h2 className="text-3xl font-bold mb-6">Documentation</h2>
            <p>Step-by-step guides to get started with JNUK and manage your files securely.</p>
            <div className="mt-10 max-w-md w-full flex flex-col items-center">  
              <img src ="/assets/create.png" alt="Step 1" className="w-40 h-40 object-contain rounded shadow-lg mb-4"/>
              <p className="text-left">Step 1: Select Files to secure in the container (any file-type accepted)</p>
            </div>
            <div className="mt-10 max-w-md w-full flex flex-col items-center">  
              <img src ="/assets/save.png" alt="Step 2" className="w-40 h-40 object-contain rounded shadow-lg mb-4"/>
              <p className="text-left">Step 2: Create Container</p>
            </div>
            <div className="mt-10 max-w-md w-full flex flex-col items-center">  
              <img src ="/assets/lock.png" alt="Step 3" className="w-40 h-40 object-contain rounded shadow-lg mb-4"/>
              <p className="text-left">Step 3: Lock Container [IMPORTANT]- Be sure to securely save the one-time key.</p>
              <p className="text-left">[WARNING]- without this key, you will not be able to access your container ever!!!</p>
            </div>
            <div className="mt-10 max-w-md w-full flex flex-col items-center">  
              <img src ="/assets/load.png" alt="Step 4" className="w-40 h-40 object-contain rounded shadow-lg mb-4"/>
              <p className="text-left">Step 4: Load Container and enter the one-time key.</p>
              <p className="text-left">[IMPORTANT]- The app only reads (.jnuk) file structure.</p>
            </div>
            <div className="mt-10 max-w-md w-full flex flex-col items-center">  
              <img src ="/assets/deadman.png" alt="Step 5" className="w-40 h-40 object-contain rounded shadow-lg mb-4"/>
              <p className="text-left">Step 5: Deadman Switch</p>
              <p className="text-left">[WARNING]- For version 1.0.0, the deadman switch just deletes the container currently loaded.</p>
              <p className="text-left">[INFO]-Future versions will include more secure and complex deadman switch mechanisms.</p>
            </div>
            <div className="mt-10 max-w-md w-full flex flex-col items-center">  
              <img src ="/assets/deviceID.png" alt="Step 6" className="w-40 h-40 object-contain rounded shadow-lg mb-4"/>
              <p className="text-left">Step 6: Device Lock</p>
              <p className="text-left">[INFO]- Currently only one device is supported and each can view their device id.</p>
              <p className="text-left">[INFO]- Future versions will include more secure and advanced multi-device lock mechanisms.</p>
            </div>
          </div>
        );
      case "About":
        return (
          <div
            className="text-center py-20 min-h-screen flex flex-col justify-center items-center transition-colors duration-500"
            style={{ backgroundColor: pastelColors["About"] }}
          >
            <h2 className="text-3xl font-bold mb-6">About & Feedback</h2>
            <p className="max-w-xl mx-auto mb-4 text-left"> 
              JNUK is a secure personal data container designed to give you complete control over your files. 
              Built from the ground up to ensure privacy, integrity, and simplicity, it keeps your sensitive documents, 
              creative projects, and everyday files safe — all without relying on the cloud.</p>
            <p className="max-w-xl mx-auto mb-4 text-left"> 
              It is an offline, local vault that encrypts the data and locks it securely with a one-time key.</p>
            <ul className="list-disc list-inside text-left max-w-xl space-y-2 mb-6">
              <li><strong>Privacy First:</strong> Your data stays on your device, encrypted and inaccessible to anyone else.</li>
              <li><strong>Simplicity:</strong> Easy-to-use interface for creating, accessing, and managing your secure container.</li>
              <li><strong>Lightweight:</strong> Minimal resource usage, ensuring your system runs smoothly while keeping your data safe.</li>
              <li><strong>Flexible & Scalable:</strong> Designed to handle all types of file safely.</li>
              <li><strong>Portable:</strong> Easily move your container between devices with security(Device-Lock) & without losing access.</li>
            </ul>
            <p className="max-w-xl mx-auto mb-4 text-left">Developer: Divya Kunj Bariyait</p>
            <p className="max-w-xl mx-auto mb-4 text-left">Email: intdevker@gmail.com</p>
            <p className="max-w-xl mx-auto mb-4 text-left">Feedback and suggestions are welcome to help improve JNUK!</p>
            <p className="max-w-xl mx-auto mb-4 text-left italic">
              <strong>[NOTE]:</strong> This is an early release. Only 20 selected test users will have access to the application download link. 
              Please reach out via the email above for accessing link.
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="font-sans min-h-screen text-gray-900">
      {/* Navbar Tabs */}
      <nav className="bg-gray-800 text-white sticky top-0 z-50 shadow">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center py-3">
            <h1 className="text-xl font-bold">JNUK</h1>
            <div className="flex space-x-4">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  className={`px-3 py-2 rounded font-medium transition-all ${
                    activeTab === tab
                      ? "bg-yellow-400 text-gray-900 shadow-lg"
                      : "hover:bg-yellow-300 hover:text-gray-900"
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



