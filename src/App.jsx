import React, { useState } from "react";
import "./App.css";

// 🔹 Sample Email Data
const emailsData = [
  { id: 1, subject: "Welcome to React!", sender: "team@reactjs.org", isRead: false, mailbox: "inbox" },
  { id: 2, subject: "Your invoice for September", sender: "billing@service.com", isRead: true, mailbox: "inbox" },
  { id: 3, subject: "Win a free vacation!", sender: "promo@spam.com", isRead: true, mailbox: "spam" },
  { id: 4, subject: "Project draft attached", sender: "colleague@company.com", isRead: false, mailbox: "drafts" },
  { id: 5, subject: "Reminder: Meeting tomorrow", sender: "manager@company.com", isRead: false, mailbox: "inbox" },
  { id: 6, subject: "Out of office reply", sender: "noreply@service.com", isRead: true, mailbox: "spam" },
];

// 🔹 Email Item Component
const EmailItem = ({ email }) => {
  if (!email) return null;

  return (
    <div className={`email-item ${email.isRead ? "read" : "unread"}`}>
      <h3>{email.subject}</h3>
      <p className="sender">From: {email.sender}</p>
    </div>
  );
};

// 🔹 Email List Component
const EmailList = ({ emails, currentMailbox }) => {
  const filteredEmails = emails.filter((email) => email.mailbox === currentMailbox);

  return (
    <div className="email-list">
      {filteredEmails.length === 0 ? (
        <p className="empty-msg">Your {currentMailbox} is empty!</p>
      ) : (
        filteredEmails.map((email) => <EmailItem key={email.id} email={email} />)
      )}
    </div>
  );
};

// 🔹 Main App Component
const App = () => {
  const [currentMailbox, setCurrentMailbox] = useState("inbox");

  return (
    <div className="app-container">
      <h1>📧 Email Inbox Viewer</h1>

      <div className="mailbox-buttons">
        <button
          className={currentMailbox === "inbox" ? "active" : ""}
          onClick={() => setCurrentMailbox("inbox")}
        >
          Inbox
        </button>
        <button
          className={currentMailbox === "spam" ? "active" : ""}
          onClick={() => setCurrentMailbox("spam")}
        >
          Spam
        </button>
        <button
          className={currentMailbox === "drafts" ? "active" : ""}
          onClick={() => setCurrentMailbox("drafts")}
        >
          Drafts
        </button>
      </div>

      <EmailList emails={emailsData} currentMailbox={currentMailbox} />
    </div>
  );
};

export default App;
